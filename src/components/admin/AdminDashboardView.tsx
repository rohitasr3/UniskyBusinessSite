"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  RefreshCw,
  ShieldCheck,
  Video,
} from "lucide-react";
import { BRAND_IDENTITY } from "@/data/company";
import {
  getYouTubeBackendUrl,
  refreshYouTubeAdmin,
  saveYouTubeChannelAdmin,
  setYouTubeBackendUrlOverride,
  verifyAdminSession,
} from "@/lib/youtube";
import type { YouTubeFeedResponse } from "@/types/youtube";
import { HairlineRule } from "@/components/ui/HairlineRule";

function formatTimestamp(iso: string | null): string {
  if (!iso) return "Not synced yet";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function AdminDashboardView() {
  const [backendUrl, setBackendUrl] = useState<string>("");
  const [adminSecret, setAdminSecret] = useState<string>("");
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const [channelUrl, setChannelUrl] = useState<string>(
    BRAND_IDENTITY.defaultYoutubeChannelUrl
  );
  const [feed, setFeed] = useState<YouTubeFeedResponse | null>(null);
  const [busy, setBusy] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    setBackendUrl(getYouTubeBackendUrl());
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErrorMessage("");
    setStatusMessage("");

    try {
      setYouTubeBackendUrlOverride(backendUrl);
      const data = await verifyAdminSession({ backendUrl, adminSecret });
      setFeed(data);
      if (data.channel?.channelUrl) {
        setChannelUrl(data.channel.channelUrl);
      }
      setAuthenticated(true);
      setStatusMessage("Admin session verified.");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Authentication failed."
      );
    } finally {
      setBusy(false);
    }
  };

  const handleSaveAndSync = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErrorMessage("");
    setStatusMessage("");

    try {
      setYouTubeBackendUrlOverride(backendUrl);
      const data = await saveYouTubeChannelAdmin({
        backendUrl,
        adminSecret,
        channelUrl,
      });
      setFeed(data);
      if (data.channel?.channelUrl) {
        setChannelUrl(data.channel.channelUrl);
      }
      setStatusMessage(
        `Synced ${data.longVideos.length} long videos and ${data.shorts.length} Shorts.`
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to sync YouTube channel."
      );
    } finally {
      setBusy(false);
    }
  };

  const handleManualRefresh = async () => {
    setBusy(true);
    setErrorMessage("");
    setStatusMessage("");

    try {
      const data = await refreshYouTubeAdmin({ backendUrl, adminSecret });
      setFeed(data);
      setStatusMessage(
        `Refreshed ${data.longVideos.length} long videos and ${data.shorts.length} Shorts.`
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to refresh feed."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="bg-surface-light text-ink-dark min-h-[82vh] py-16 md:py-24">
      <div className="unisky-container max-w-5xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-ink-muted-dark hover:text-ink-dark transition-colors mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Website</span>
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <span className="inline-block h-[2px] w-7 bg-brand-gold" />
          <span className="type-eyebrow text-ink-muted-dark">
            ADMIN DASHBOARD
          </span>
        </div>

        <h1 className="type-h1 text-ink-dark">YouTube Channel Settings</h1>
        <p className="mt-4 type-lead text-ink-muted-dark max-w-2xl">
          Connect your official Unisky YouTube channel URL once. The backend
          caches all metadata securely using YouTube Data API v3 and refreshes
          videos and Shorts automatically every 6 hours.
        </p>

        <div className="mt-8">
          <HairlineRule tone="light" immediate />
        </div>

        {/* Auth Gate */}
        {!authenticated ? (
          <form
            onSubmit={handleLogin}
            className="mt-10 bg-brand-white border border-black/12 p-7 md:p-10 max-w-2xl space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center bg-brand-black text-brand-gold">
                <KeyRound className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold text-ink-dark">
                  Admin Verification
                </h2>
                <p className="text-xs text-ink-muted-dark">
                  Verified directly against your backend `ADMIN_SECRET`.
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="backend-url"
                className="block font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted-dark mb-2"
              >
                Backend Worker URL
              </label>
              <input
                id="backend-url"
                type="url"
                required
                value={backendUrl}
                onChange={(e) => setBackendUrl(e.target.value)}
                placeholder="https://unisky-youtube-worker.<account>.workers.dev"
                className="w-full border border-black/15 bg-surface-light px-4 py-3 text-sm text-ink-dark focus:border-brand-black focus:bg-brand-white focus:outline-none"
              />
              <p className="mt-1.5 text-xs text-ink-muted-dark">
                Set `NEXT_PUBLIC_YOUTUBE_API_URL` in GitHub Repository Variables
                to pre-fill this automatically.
              </p>
            </div>

            <div>
              <label
                htmlFor="admin-secret"
                className="block font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted-dark mb-2"
              >
                Admin Passcode
              </label>
              <input
                id="admin-secret"
                type="password"
                required
                value={adminSecret}
                onChange={(e) => setAdminSecret(e.target.value)}
                placeholder="Enter backend ADMIN_SECRET"
                className="w-full border border-black/15 bg-surface-light px-4 py-3 text-sm text-ink-dark focus:border-brand-black focus:bg-brand-white focus:outline-none"
              />
            </div>

            {errorMessage && (
              <p className="text-sm text-red-700 font-medium" role="alert">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 bg-brand-black px-7 py-3.5 text-xs font-mono tracking-[0.14em] uppercase text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors disabled:opacity-50 cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{busy ? "Verifying..." : "Unlock YouTube Settings"}</span>
            </button>
          </form>
        ) : (
          <div className="mt-10 space-y-10">
            {/* YouTube Channel URL Form */}
            <form
              onSubmit={handleSaveAndSync}
              className="bg-brand-white border border-black/12 p-7 md:p-10 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-brand-gold text-brand-black">
                    <Video className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-semibold text-ink-dark">
                      YouTube Channel Configuration
                    </h2>
                    <p className="text-xs text-ink-muted-dark">
                      Paste any channel URL (`/@handle`, `/channel/UC...`,
                      `/c/...`, or `/user/...`) — no video IDs required.
                    </p>
                  </div>
                </div>

                {feed?.configured && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleManualRefresh}
                    className="inline-flex items-center gap-2 border border-black/20 px-4 py-2.5 text-xs font-mono tracking-[0.12em] uppercase text-ink-dark hover:border-brand-gold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${busy ? "animate-spin" : ""}`}
                    />
                    <span>Refresh Now</span>
                  </button>
                )}
              </div>

              <div>
                <label
                  htmlFor="youtube-channel-url"
                  className="block font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted-dark mb-2"
                >
                  YouTube Channel URL
                </label>
                <input
                  id="youtube-channel-url"
                  type="url"
                  required
                  value={channelUrl}
                  onChange={(e) => setChannelUrl(e.target.value)}
                  placeholder="https://www.youtube.com/@uniskybusiness.official"
                  className="w-full border border-black/15 bg-surface-light px-4 py-3.5 text-sm text-ink-dark focus:border-brand-black focus:bg-brand-white focus:outline-none"
                />
              </div>

              {statusMessage && (
                <p
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink-dark"
                  role="status"
                >
                  <CheckCircle2 className="h-4 w-4 text-brand-gold" />
                  <span>{statusMessage}</span>
                </p>
              )}

              {errorMessage && (
                <p className="text-sm font-medium text-red-700" role="alert">
                  {errorMessage}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-2 bg-brand-black px-7 py-3.5 text-xs font-mono tracking-[0.14em] uppercase text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <span>{busy ? "Syncing Channel..." : "Save & Sync Channel"}</span>
                </button>

                <Link
                  href="/#videos"
                  className="inline-flex items-center gap-2 border border-black/20 px-6 py-3.5 text-xs font-mono tracking-[0.14em] uppercase text-ink-dark hover:border-brand-gold transition-colors"
                >
                  <span>View Public Gallery</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </form>

            {/* Synced Channel Status Preview */}
            {feed?.configured && feed.channel && (
              <div className="bg-brand-white border border-black/12 p-7 md:p-10 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/10">
                  <div className="flex items-center gap-4">
                    {feed.channel.avatarUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={feed.channel.avatarUrl}
                        alt={feed.channel.name}
                        className="h-16 w-16 rounded-full object-cover border border-black/15"
                      />
                    )}
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-ink-dark">
                        {feed.channel.name}
                      </h3>
                      <p className="font-mono text-xs text-ink-muted-dark">
                        ID: {feed.channel.id}{" "}
                        {feed.channel.handle ? `· ${feed.channel.handle}` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="font-mono text-xs text-ink-muted-dark space-y-1 sm:text-right">
                    <p>Last Synced: {formatTimestamp(feed.lastSyncedAt)}</p>
                    <p>Next 6h Auto-Sync: {formatTimestamp(feed.nextSyncAt)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-surface-light border border-black/10 p-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted-dark">
                      Total Synced
                    </span>
                    <p className="mt-2 font-display text-3xl font-semibold text-ink-dark">
                      {feed.longVideos.length + feed.shorts.length}
                    </p>
                  </div>
                  <div className="bg-surface-light border border-black/10 p-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted-dark">
                      Long-Form Videos
                    </span>
                    <p className="mt-2 font-display text-3xl font-semibold text-ink-dark">
                      {feed.longVideos.length}
                    </p>
                  </div>
                  <div className="bg-surface-light border border-black/10 p-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted-dark">
                      YouTube Shorts
                    </span>
                    <p className="mt-2 font-display text-3xl font-semibold text-ink-dark">
                      {feed.shorts.length}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
