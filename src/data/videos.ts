export const MEDIA_CDN_BASE_URL = (
  process.env.NEXT_PUBLIC_MEDIA_CDN_URL ??
  "https://pub-d87f412ac4d244a5a4fcddbdd64d8e4e.r2.dev"
).replace(/\/+$/, "");

export interface HlsVideoAsset {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly badge: string;
  readonly durationLabel: string;
  readonly width: number;
  readonly height: number;
  readonly hlsMasterUrl: string;
  readonly posterUrl: string;
}

export const libraryHlsReels = {
  mindsetShift: {
    id: "mindset-shift",
    title: "2027 Mindset Shift — Comfort Is Easy, Growth Is a Choice",
    caption:
      "Read. Learn. Apply. Repeat. Explore all 33+ Personal Development Ebooks at ₹199.",
    badge: "Hindi Reel • 0:10",
    durationLabel: "0:10",
    width: 720,
    height: 1280,
    hlsMasterUrl: `${MEDIA_CDN_BASE_URL}/reels/mindset-shift/master.m3u8`,
    posterUrl: `${MEDIA_CDN_BASE_URL}/reels/mindset-shift/poster.jpg`,
  },
  mirrorTransformation: {
    id: "mirror-transformation",
    title: "Break the 2026 Excuse Loop — Build Daily Reading Habits",
    caption:
      "Stop postponing self-growth to tomorrow — unlock all 33+ ebooks with lifetime access for ₹199.",
    badge: "2D Hindi Story • 0:25",
    durationLabel: "0:25",
    width: 360,
    height: 640,
    hlsMasterUrl: `${MEDIA_CDN_BASE_URL}/reels/mirror-transformation/master.m3u8`,
    posterUrl: `${MEDIA_CDN_BASE_URL}/reels/mirror-transformation/poster.jpg`,
  },
  nextChapterDoors: {
    id: "next-chapter-doors",
    title: "Stop Repeating 2026 — Open The Better You Library",
    caption:
      "Same excuses create the same year. Start your 2027 chapter across 33+ ebooks for ₹199.",
    badge: "Hindi Story • 0:10",
    durationLabel: "0:10",
    width: 720,
    height: 1280,
    hlsMasterUrl: `${MEDIA_CDN_BASE_URL}/reels/next-chapter-doors/master.m3u8`,
    posterUrl: `${MEDIA_CDN_BASE_URL}/reels/next-chapter-doors/poster.jpg`,
  },
} as const satisfies Record<string, HlsVideoAsset>;
