export type VideoFilter = "All Videos" | "Long Videos" | "Shorts";

export interface YouTubeChannelInfo {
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

export interface YouTubeFeedResponse {
  configured: boolean;
  channel: YouTubeChannelInfo | null;
  longVideos: YouTubeVideoItem[];
  shorts: YouTubeVideoItem[];
  lastSyncedAt: string | null;
  nextSyncAt: string | null;
}
