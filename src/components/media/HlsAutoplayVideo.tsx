"use client";

import { useEffect, useRef, useState } from "react";
import type Hls from "hls.js";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { HlsVideoAsset } from "@/data/videos";
import { cn } from "@/lib/cn";

export interface HlsAutoplayVideoProps {
  video: HlsVideoAsset;
  className?: string;
}

/**
 * Adaptive Bitrate (ABR) HLS Autoplay Video Player backed by Cloudflare R2.
 *
 * Architecture for smooth UX & zero LCP/CLS regression:
 * - Renders fixed 9:16 poster frame first (`CLS = 0`, `preload="none"`).
 * - Dynamically loads `hls.js` only when the player approaches the viewport
 *   via `IntersectionObserver`, keeping initial Hero JS lightweight.
 * - Starts on lightweight tier (`startLevel: 0`) with Web Worker decoding
 *   (`enableWorker: true`), `capLevelToPlayerSize`, and tight buffer bounds.
 * - Pauses & suspends network loading when scrolled off-screen or hidden.
 * - Falls back cleanly to native HLS on Safari / iOS WebKit.
 */
export function HlsAutoplayVideo({ video, className }: HlsAutoplayVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const isInViewRef = useRef(false);
  const userPausedRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = isMuted;
    el.defaultMuted = true;
  }, [isMuted]);

  useEffect(() => {
    const container = containerRef.current;
    const videoEl = videoRef.current;
    if (!container || !videoEl) return;

    reducedMotionRef.current =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cancelled = false;
    let initialized = false;
    let nativeHlsAttached = false;

    const attemptPlay = () => {
      if (cancelled || userPausedRef.current || reducedMotionRef.current) return;
      videoEl.muted = true;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        void playPromise.catch(() => {
          // Ignore browser autoplay policy rejections gracefully; poster remains visible.
        });
      }
    };

    const initializeHls = async () => {
      if (initialized || cancelled) return;
      initialized = true;

      try {
        const { default: HlsLib } = await import("hls.js");
        if (cancelled) return;

        if (HlsLib.isSupported()) {
          const hls = new HlsLib({
            enableWorker: true,
            startLevel: 0,
            capLevelToPlayerSize: true,
            maxBufferLength: 8,
            maxMaxBufferLength: 16,
            maxBufferHole: 0.5,
            backBufferLength: 4,
          });
          hlsRef.current = hls;
          hls.loadSource(video.hlsMasterUrl);
          hls.attachMedia(videoEl);

          hls.on(HlsLib.Events.MANIFEST_PARSED, () => {
            if (isInViewRef.current) {
              attemptPlay();
            }
          });

          hls.on(HlsLib.Events.ERROR, (_event, data) => {
            if (!data.fatal) return;
            if (data.type === HlsLib.ErrorTypes.NETWORK_ERROR) {
              hls.startLoad();
            } else if (data.type === HlsLib.ErrorTypes.MEDIA_ERROR) {
              hls.recoverMediaError();
            } else {
              hls.destroy();
              hlsRef.current = null;
            }
          });
          return;
        }
      } catch {
        // Fall through to native HLS check if dynamic chunk load fails.
      }

      if (
        !cancelled &&
        typeof videoEl.canPlayType === "function" &&
        videoEl.canPlayType("application/vnd.apple.mpegurl")
      ) {
        nativeHlsAttached = true;
        videoEl.src = video.hlsMasterUrl;
        if (isInViewRef.current) {
          attemptPlay();
        }
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        videoEl.pause();
      } else if (isInViewRef.current) {
        attemptPlay();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (typeof IntersectionObserver === "undefined") {
      isInViewRef.current = true;
      void initializeHls();
      return () => {
        cancelled = true;
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        hlsRef.current?.destroy();
        hlsRef.current = null;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            isInViewRef.current = true;
            if (!initialized) {
              void initializeHls();
            } else {
              hlsRef.current?.startLoad();
              if (entry.intersectionRatio >= 0.15) {
                attemptPlay();
              }
            }
          } else {
            isInViewRef.current = false;
            videoEl.pause();
            if (initialized && hlsRef.current) {
              hlsRef.current.stopLoad();
            }
          }
        }
      },
      {
        rootMargin: "250px 0px",
        threshold: [0, 0.2],
      },
    );

    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      if (nativeHlsAttached) {
        videoEl.removeAttribute("src");
        videoEl.load();
      }
    };
  }, [video.hlsMasterUrl]);

  const handleTogglePlay = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.paused) {
      userPausedRef.current = false;
      hlsRef.current?.startLoad();
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        void playPromise.catch(() => {});
      }
    } else {
      userPausedRef.current = true;
      videoEl.pause();
    }
  };

  const handleToggleMute = () => {
    const videoEl = videoRef.current;
    const nextMuted = !isMuted;
    if (videoEl) {
      videoEl.muted = nextMuted;
      if (!nextMuted && videoEl.paused) {
        userPausedRef.current = false;
        void videoEl.play().catch(() => {});
      }
    }
    setIsMuted(nextMuted);
  };

  return (
    <div
      ref={containerRef}
      data-hls-video={video.id}
      data-hls-src={video.hlsMasterUrl}
      className={cn(
        "relative w-full overflow-hidden bg-[#140A0D] aspect-[9/16]",
        className,
      )}
    >
      <video
        ref={videoRef}
        poster={video.posterUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-label={video.title}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="block h-full w-full object-cover"
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-[#140A0D]/90 via-[#140A0D]/55 to-transparent px-3.5 pb-6 pt-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE2B8]/40 bg-[#140A0D]/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#FDE2B8]">
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isPlaying ? "bg-emerald-400" : "bg-[#FDE2B8]",
            )}
          />
          {video.badge}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 border-t border-white/10 bg-[#140A0D]/92 px-3 py-2.5 backdrop-blur-xs">
        <p className="line-clamp-2 text-xs font-medium leading-snug text-white">
          {video.caption}
        </p>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={
              isPlaying ? `Pause ${video.title}` : `Play ${video.title}`
            }
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#140A0D]/85 text-white transition-colors hover:bg-[#8F1D22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE2B8]"
          >
            {isPlaying ? (
              <Pause aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Play aria-hidden="true" className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={
              isMuted ? `Unmute ${video.title}` : `Mute ${video.title}`
            }
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#140A0D]/85 text-white transition-colors hover:bg-[#8F1D22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE2B8]"
          >
            {isMuted ? (
              <VolumeX aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Volume2 aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
