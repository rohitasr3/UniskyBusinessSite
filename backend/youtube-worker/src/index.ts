export interface Env {
  YOUTUBE_CACHE: KVNamespace;
  YOUTUBE_API_KEY: string;
  ADMIN_SECRET: string;
  ALLOWED_ORIGINS?: string;
}

interface StoredConfig {
  channelUrl: string;
  channelId: string;
  uploadsPlaylistId: string;
  updatedAt: string;
}

interface ChannelSummary {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  channelUrl: string;
}

export interface YouTubeVideoItem {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  publishedAt: string;
  durationSeconds: number;
  durationFormatted: string;
  type: "long" | "short";
  classificationSource: "shorts-probe" | "metadata-duration";
  watchUrl: string;
  embedUrl: string;
}

export interface YouTubeFeedPayload {
  configured: boolean;
  channel: ChannelSummary | null;
  longVideos: YouTubeVideoItem[];
  shorts: YouTubeVideoItem[];
  lastSyncedAt: string | null;
  nextSyncAt: string | null;
}

const KV_CONFIG_KEY = "youtube:config";
const KV_FEED_KEY = "youtube:feed";
const SIX_HOURS_MS = 6 * 60 * 60 * 1000;
const MAX_RESULTS = 50;

function getCorsHeaders(request: Request, env: Env): HeadersInit {
  const origin = request.headers.get("Origin") || "";
  const allowedList = (env.ALLOWED_ORIGINS || "https://rohitasr3.github.io,http://localhost:3000")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const allowOrigin = allowedList.includes(origin) ? origin : allowedList[0] || "*";

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    Vary: "Origin",
  };
}

function jsonResponse(
  data: unknown,
  status: number,
  corsHeaders: HeadersInit,
  extraHeaders: HeadersInit = {}
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders,
      ...extraHeaders,
    },
  });
}

function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const aBytes = enc.encode(a);
  const bBytes = enc.encode(b);
  if (aBytes.length !== bBytes.length) return false;
  let diff = 0;
  for (let i = 0; i < aBytes.length; i++) {
    diff |= aBytes[i] ^ bBytes[i];
  }
  return diff === 0;
}

function isAuthorized(request: Request, env: Env): boolean {
  if (!env.ADMIN_SECRET) return false;
  const auth = request.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return false;
  const token = auth.slice(7).trim();
  return timingSafeEqual(token, env.ADMIN_SECRET);
}

/**
 * Parses ISO-8601 duration strings (e.g. PT1H4M22S, PT58S) into seconds.
 */
function parseIsoDuration(iso: string): number {
  const match = iso.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return 0;
  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);
  return hours * 3600 + minutes * 60 + seconds;
}

function formatDuration(totalSeconds: number): string {
  if (totalSeconds <= 0) return "0:00";
  const hours = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const secStr = secs.toString().padStart(2, "0");
  if (hours > 0) {
    return `${hours}:${mins.toString().padStart(2, "0")}:${secStr}`;
  }
  return `${mins}:${secStr}`;
}

type ParsedChannelInput =
  | { kind: "id"; value: string }
  | { kind: "handle"; value: string }
  | { kind: "username"; value: string }
  | { kind: "search"; value: string };

function parseChannelInput(rawInput: string): ParsedChannelInput {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error("Please enter a YouTube channel URL.");
  }

  if (/^UC[a-zA-Z0-9_-]{20,}$/.test(trimmed)) {
    return { kind: "id", value: trimmed };
  }
  if (trimmed.startsWith("@")) {
    return { kind: "handle", value: trimmed };
  }

  let url: URL;
  try {
    const normalized = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    url = new URL(normalized);
  } catch {
    throw new Error("Invalid YouTube channel URL format.");
  }

  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  if (!["youtube.com", "m.youtube.com", "youtu.be"].includes(host)) {
    throw new Error("URL must belong to youtube.com.");
  }

  const segments = url.pathname.split("/").filter(Boolean);
  if (segments.length === 0) {
    throw new Error("Channel path is missing from the YouTube URL.");
  }

  if (segments[0].startsWith("@")) {
    return { kind: "handle", value: segments[0] };
  }
  if (segments[0] === "channel" && segments[1]) {
    return { kind: "id", value: segments[1] };
  }
  if (segments[0] === "user" && segments[1]) {
    return { kind: "username", value: segments[1] };
  }
  if (segments[0] === "c" && segments[1]) {
    return { kind: "search", value: segments[1] };
  }

  return { kind: "search", value: segments[0] };
}

async function ytFetch<T>(url: string): Promise<T> {
  const res = await fetch(url);
  const data = (await res.json()) as T & {
    error?: { message?: string; code?: number };
  };
  if (!res.ok || data.error) {
    throw new Error(
      data.error?.message || `YouTube API request failed with ${res.status}`
    );
  }
  return data;
}

interface YtChannelResponse {
  items?: Array<{
    id: string;
    snippet?: {
      title?: string;
      customUrl?: string;
      thumbnails?: {
        high?: { url: string };
        medium?: { url: string };
        default?: { url: string };
      };
    };
    contentDetails?: {
      relatedPlaylists?: {
        uploads?: string;
      };
    };
  }>;
}

async function resolveChannel(
  rawUrl: string,
  apiKey: string
): Promise<{ channel: ChannelSummary; uploadsPlaylistId: string }> {
  const parsed = parseChannelInput(rawUrl);
  const base = "https://www.googleapis.com/youtube/v3/channels";
  let lookupUrl = "";

  if (parsed.kind === "id") {
    lookupUrl = `${base}?part=snippet,contentDetails&id=${encodeURIComponent(parsed.value)}&key=${encodeURIComponent(apiKey)}`;
  } else if (parsed.kind === "handle") {
    const handle = parsed.value.startsWith("@")
      ? parsed.value
      : `@${parsed.value}`;
    lookupUrl = `${base}?part=snippet,contentDetails&forHandle=${encodeURIComponent(handle)}&key=${encodeURIComponent(apiKey)}`;
  } else if (parsed.kind === "username") {
    lookupUrl = `${base}?part=snippet,contentDetails&forUsername=${encodeURIComponent(parsed.value)}&key=${encodeURIComponent(apiKey)}`;
  } else {
    const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&maxResults=1&q=${encodeURIComponent(parsed.value)}&key=${encodeURIComponent(apiKey)}`;
    const searchData = await ytFetch<{
      items?: Array<{ id?: { channelId?: string } }>;
    }>(searchUrl);
    const foundId = searchData.items?.[0]?.id?.channelId;
    if (!foundId) {
      throw new Error("Could not locate a YouTube channel from that URL.");
    }
    lookupUrl = `${base}?part=snippet,contentDetails&id=${encodeURIComponent(foundId)}&key=${encodeURIComponent(apiKey)}`;
  }

  const data = await ytFetch<YtChannelResponse>(lookupUrl);
  const item = data.items?.[0];
  if (!item) {
    throw new Error("YouTube channel not found.");
  }

  const uploadsPlaylistId = item.contentDetails?.relatedPlaylists?.uploads;
  if (!uploadsPlaylistId) {
    throw new Error("Channel does not expose an uploads playlist.");
  }

  const thumbs = item.snippet?.thumbnails;
  const avatarUrl =
    thumbs?.high?.url || thumbs?.medium?.url || thumbs?.default?.url || "";
  const handle = item.snippet?.customUrl || "";
  const canonicalUrl = handle
    ? `https://www.youtube.com/${handle.startsWith("@") ? handle : `@${handle}`}`
    : `https://www.youtube.com/channel/${item.id}`;

  return {
    channel: {
      id: item.id,
      name: item.snippet?.title || "YouTube Channel",
      handle,
      avatarUrl,
      channelUrl: canonicalUrl,
    },
    uploadsPlaylistId,
  };
}

/**
 * Probes whether YouTube serves a video at `/shorts/{id}` (HTTP 200)
 * versus redirecting to `/watch?v={id}` (HTTP 303).
 * Accounts for YouTube Data API v3 lacking an official `isShort` flag.
 */
async function probeIsShort(videoId: string): Promise<boolean | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(`https://www.youtube.com/shorts/${videoId}`, {
      method: "HEAD",
      redirect: "manual",
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; UniskySync/1.0)",
      },
    });
    if (res.status === 200) return true;
    if (res.status >= 300 && res.status < 400) return false;
    return null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchChannelVideos(
  channel: ChannelSummary,
  uploadsPlaylistId: string,
  apiKey: string
): Promise<YouTubeFeedPayload> {
  const playlistUrl = `https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&playlistId=${encodeURIComponent(uploadsPlaylistId)}&maxResults=${MAX_RESULTS}&key=${encodeURIComponent(apiKey)}`;
  const playlistData = await ytFetch<{
    items?: Array<{ contentDetails?: { videoId?: string } }>;
  }>(playlistUrl);

  const videoIds = (playlistData.items || [])
    .map((item) => item.contentDetails?.videoId)
    .filter((id): id is string => Boolean(id));

  if (videoIds.length === 0) {
    const now = new Date();
    return {
      configured: true,
      channel,
      longVideos: [],
      shorts: [],
      lastSyncedAt: now.toISOString(),
      nextSyncAt: new Date(now.getTime() + SIX_HOURS_MS).toISOString(),
    };
  }

  const videosUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails&id=${encodeURIComponent(videoIds.join(","))}&key=${encodeURIComponent(apiKey)}`;
  const videosData = await ytFetch<{
    items?: Array<{
      id: string;
      snippet?: {
        title?: string;
        description?: string;
        publishedAt?: string;
        thumbnails?: {
          maxres?: { url: string };
          standard?: { url: string };
          high?: { url: string };
          medium?: { url: string };
        };
      };
      contentDetails?: {
        duration?: string;
      };
    }>;
  }>(videosUrl);

  const items = videosData.items || [];

  // Only probe videos <= 180s to verify Shorts vs short landscape uploads
  const candidateProbes = new Map<string, Promise<boolean | null>>();
  for (const v of items) {
    const secs = parseIsoDuration(v.contentDetails?.duration || "");
    if (secs > 0 && secs <= 180) {
      candidateProbes.set(v.id, probeIsShort(v.id));
    }
  }

  const longVideos: YouTubeVideoItem[] = [];
  const shorts: YouTubeVideoItem[] = [];

  for (const v of items) {
    const title = v.snippet?.title || "Untitled Video";
    const description = v.snippet?.description || "";
    const durationSeconds = parseIsoDuration(v.contentDetails?.duration || "");
    const thumbs = v.snippet?.thumbnails;
    const thumbnailUrl =
      thumbs?.maxres?.url ||
      thumbs?.standard?.url ||
      thumbs?.high?.url ||
      thumbs?.medium?.url ||
      `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;

    const hasShortsHashtag = /#shorts\b/i.test(`${title} ${description}`);
    let isShort = false;
    let classificationSource: "shorts-probe" | "metadata-duration" =
      "metadata-duration";

    if (durationSeconds > 0 && durationSeconds <= 180) {
      const probeResult = await candidateProbes.get(v.id);
      if (probeResult !== null && probeResult !== undefined) {
        isShort = probeResult;
        classificationSource = "shorts-probe";
      } else {
        isShort = durationSeconds <= 60 || hasShortsHashtag;
      }
    }

    const entry: YouTubeVideoItem = {
      id: v.id,
      title,
      description,
      thumbnailUrl,
      publishedAt: v.snippet?.publishedAt || "",
      durationSeconds,
      durationFormatted: formatDuration(durationSeconds),
      type: isShort ? "short" : "long",
      classificationSource,
      watchUrl: isShort
        ? `https://www.youtube.com/shorts/${v.id}`
        : `https://www.youtube.com/watch?v=${v.id}`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`,
    };

    if (isShort) {
      shorts.push(entry);
    } else {
      longVideos.push(entry);
    }
  }

  const now = new Date();
  return {
    configured: true,
    channel,
    longVideos,
    shorts,
    lastSyncedAt: now.toISOString(),
    nextSyncAt: new Date(now.getTime() + SIX_HOURS_MS).toISOString(),
  };
}

async function syncConfiguredChannel(
  env: Env,
  overrideUrl?: string
): Promise<YouTubeFeedPayload> {
  if (!env.YOUTUBE_API_KEY) {
    throw new Error("Server YOUTUBE_API_KEY secret is not configured.");
  }

  const existingConfig = await env.YOUTUBE_CACHE.get<StoredConfig>(
    KV_CONFIG_KEY,
    "json"
  );
  const channelUrl = overrideUrl || existingConfig?.channelUrl;
  if (!channelUrl) {
    return {
      configured: false,
      channel: null,
      longVideos: [],
      shorts: [],
      lastSyncedAt: null,
      nextSyncAt: null,
    };
  }

  const { channel, uploadsPlaylistId } = await resolveChannel(
    channelUrl,
    env.YOUTUBE_API_KEY
  );
  const feed = await fetchChannelVideos(
    channel,
    uploadsPlaylistId,
    env.YOUTUBE_API_KEY
  );

  const nextConfig: StoredConfig = {
    channelUrl: channel.channelUrl,
    channelId: channel.id,
    uploadsPlaylistId,
    updatedAt: feed.lastSyncedAt || new Date().toISOString(),
  };

  await Promise.all([
    env.YOUTUBE_CACHE.put(KV_CONFIG_KEY, JSON.stringify(nextConfig)),
    env.YOUTUBE_CACHE.put(KV_FEED_KEY, JSON.stringify(feed)),
  ]);

  return feed;
}

const workerHandler: ExportedHandler<Env> = {
  async fetch(request, env, ctx): Promise<Response> {
    const cors = getCorsHeaders(request, env);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);

    try {
      // Public cached feed endpoint
      if (url.pathname === "/api/youtube" && request.method === "GET") {
        const cached = await env.YOUTUBE_CACHE.get<YouTubeFeedPayload>(
          KV_FEED_KEY,
          "json"
        );

        if (!cached) {
          return jsonResponse(
            {
              configured: false,
              channel: null,
              longVideos: [],
              shorts: [],
              lastSyncedAt: null,
              nextSyncAt: null,
            } satisfies YouTubeFeedPayload,
            200,
            cors,
            { "Cache-Control": "public, max-age=60" }
          );
        }

        // Refresh in background if older than 6 hours
        if (cached.lastSyncedAt) {
          const age = Date.now() - new Date(cached.lastSyncedAt).getTime();
          if (age > SIX_HOURS_MS) {
            ctx.waitUntil(syncConfiguredChannel(env).catch(() => undefined));
          }
        }

        return jsonResponse(cached, 200, cors, {
          "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
        });
      }

      // Admin status check
      if (url.pathname === "/api/admin/youtube" && request.method === "GET") {
        if (!isAuthorized(request, env)) {
          return jsonResponse({ error: "Unauthorized" }, 401, cors);
        }
        const feed = await env.YOUTUBE_CACHE.get<YouTubeFeedPayload>(
          KV_FEED_KEY,
          "json"
        );
        return jsonResponse(
          feed || {
            configured: false,
            channel: null,
            longVideos: [],
            shorts: [],
            lastSyncedAt: null,
            nextSyncAt: null,
          },
          200,
          cors
        );
      }

      // Admin save & sync channel URL
      if (url.pathname === "/api/admin/youtube" && request.method === "POST") {
        if (!isAuthorized(request, env)) {
          return jsonResponse({ error: "Unauthorized" }, 401, cors);
        }

        const body = (await request.json().catch(() => ({}))) as {
          channelUrl?: string;
        };
        if (!body.channelUrl?.trim()) {
          return jsonResponse(
            { error: "channelUrl is required." },
            400,
            cors
          );
        }

        const feed = await syncConfiguredChannel(env, body.channelUrl);
        return jsonResponse(feed, 200, cors);
      }

      // Admin manual refresh
      if (
        url.pathname === "/api/admin/youtube/refresh" &&
        request.method === "POST"
      ) {
        if (!isAuthorized(request, env)) {
          return jsonResponse({ error: "Unauthorized" }, 401, cors);
        }
        const feed = await syncConfiguredChannel(env);
        return jsonResponse(feed, 200, cors);
      }

      return jsonResponse({ error: "Not Found" }, 404, cors);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unexpected backend error";
      return jsonResponse({ error: message }, 400, cors);
    }
  },

  async scheduled(_event, env, ctx): Promise<void> {
    ctx.waitUntil(syncConfiguredChannel(env));
  },
};

export default workerHandler;
