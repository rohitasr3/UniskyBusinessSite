import type { YouTubeFeedResponse } from "@/types/youtube";

const ENDPOINT_STORAGE_KEY = "unisky_youtube_api_url";
export const SIX_HOURS_MS = 6 * 60 * 60 * 1000;

/**
 * Resolves the configured YouTube backend URL.
 * Prefers the build-time `NEXT_PUBLIC_YOUTUBE_API_URL` variable, with an optional
 * browser override configured from `/admin` for instant testing.
 */
export function getYouTubeBackendUrl(): string {
  const envUrl = (process.env.NEXT_PUBLIC_YOUTUBE_API_URL || "").trim();
  if (typeof window !== "undefined") {
    const localOverride = (
      window.localStorage.getItem(ENDPOINT_STORAGE_KEY) || ""
    ).trim();
    if (localOverride) return localOverride.replace(/\/+$/, "");
  }
  return envUrl.replace(/\/+$/, "");
}

export function setYouTubeBackendUrlOverride(url: string): void {
  if (typeof window === "undefined") return;
  const cleaned = url.trim().replace(/\/+$/, "");
  if (cleaned) {
    window.localStorage.setItem(ENDPOINT_STORAGE_KEY, cleaned);
  } else {
    window.localStorage.removeItem(ENDPOINT_STORAGE_KEY);
  }
}

export async function fetchYouTubeFeed(
  backendUrl = getYouTubeBackendUrl()
): Promise<YouTubeFeedResponse> {
  if (!backendUrl) {
    return {
      configured: false,
      channel: null,
      longVideos: [],
      shorts: [],
      lastSyncedAt: null,
      nextSyncAt: null,
    };
  }

  const res = await fetch(`${backendUrl}/api/youtube`, {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Unable to fetch YouTube feed (${res.status})`);
  }

  return (await res.json()) as YouTubeFeedResponse;
}

export async function saveYouTubeChannelAdmin(params: {
  backendUrl: string;
  adminSecret: string;
  channelUrl: string;
}): Promise<YouTubeFeedResponse> {
  const base = params.backendUrl.trim().replace(/\/+$/, "");
  if (!base) {
    throw new Error("Backend Worker URL is required.");
  }

  const res = await fetch(`${base}/api/admin/youtube`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${params.adminSecret}`,
    },
    body: JSON.stringify({ channelUrl: params.channelUrl }),
  });

  const data = (await res.json().catch(() => ({}))) as YouTubeFeedResponse & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }

  return data;
}

export async function refreshYouTubeAdmin(params: {
  backendUrl: string;
  adminSecret: string;
}): Promise<YouTubeFeedResponse> {
  const base = params.backendUrl.trim().replace(/\/+$/, "");
  if (!base) {
    throw new Error("Backend Worker URL is required.");
  }

  const res = await fetch(`${base}/api/admin/youtube/refresh`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.adminSecret}`,
    },
  });

  const data = (await res.json().catch(() => ({}))) as YouTubeFeedResponse & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || `Refresh failed (${res.status})`);
  }

  return data;
}

export async function verifyAdminSession(params: {
  backendUrl: string;
  adminSecret: string;
}): Promise<YouTubeFeedResponse> {
  const base = params.backendUrl.trim().replace(/\/+$/, "");
  if (!base) {
    throw new Error("Backend Worker URL is required.");
  }

  const res = await fetch(`${base}/api/admin/youtube`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${params.adminSecret}`,
    },
  });

  const data = (await res.json().catch(() => ({}))) as YouTubeFeedResponse & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || "Invalid admin passcode.");
  }

  return data;
}
