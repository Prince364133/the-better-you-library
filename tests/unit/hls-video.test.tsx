import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HlsAutoplayVideo } from "@/components/media/HlsAutoplayVideo";
import { libraryHlsReels } from "@/data/videos";

const { loadSourceMock, attachMediaMock, startLoadMock, stopLoadMock, destroyMock, onMock, isSupportedMock } =
  vi.hoisted(() => ({
    loadSourceMock: vi.fn(),
    attachMediaMock: vi.fn(),
    startLoadMock: vi.fn(),
    stopLoadMock: vi.fn(),
    destroyMock: vi.fn(),
    onMock: vi.fn(),
    isSupportedMock: vi.fn(() => true),
  }));

vi.mock("hls.js", () => {
  class MockHls {
    static isSupported = isSupportedMock;
    static Events = {
      MANIFEST_PARSED: "hlsManifestParsed",
      ERROR: "hlsError",
    };
    static ErrorTypes = {
      NETWORK_ERROR: "networkError",
      MEDIA_ERROR: "mediaError",
    };
    loadSource = loadSourceMock;
    attachMedia = attachMediaMock;
    startLoad = startLoadMock;
    stopLoad = stopLoadMock;
    recoverMediaError = vi.fn();
    destroy = destroyMock;
    on = onMock;
  }
  return { default: MockHls };
});

describe("HlsAutoplayVideo", () => {
  let ioCallback: ((entries: IntersectionObserverEntry[]) => void) | null = null;
  const disconnectMock = vi.fn();

  beforeEach(() => {
    ioCallback = null;
    loadSourceMock.mockClear();
    attachMediaMock.mockClear();
    startLoadMock.mockClear();
    stopLoadMock.mockClear();
    destroyMock.mockClear();
    onMock.mockClear();
    disconnectMock.mockClear();
    isSupportedMock.mockReturnValue(true);

    Object.defineProperty(window, "IntersectionObserver", {
      writable: true,
      configurable: true,
      value: class {
        constructor(cb: (entries: IntersectionObserverEntry[]) => void) {
          ioCallback = cb;
        }
        observe = vi.fn();
        disconnect = disconnectMock;
        unobserve = vi.fn();
      },
    });

    HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue(undefined);
    HTMLMediaElement.prototype.pause = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders fixed-aspect poster video and lazy-attaches Hls.js only when entering viewport", async () => {
    const { container, unmount } = render(
      <HlsAutoplayVideo video={libraryHlsReels.mindsetShift} />,
    );

    const videoEl = container.querySelector("video") as HTMLVideoElement;
    expect(videoEl).toBeTruthy();
    expect(videoEl.getAttribute("poster")).toBe(libraryHlsReels.mindsetShift.posterUrl);
    expect(videoEl.getAttribute("preload")).toBe("none");
    expect(videoEl.playsInline).toBe(true);
    expect(videoEl.loop).toBe(true);
    expect(videoEl.muted).toBe(true);

    // Not in viewport yet -> zero network stream initialization
    expect(loadSourceMock).not.toHaveBeenCalled();

    // Enters viewport -> loads master.m3u8 via hls.js
    ioCallback?.([
      { isIntersecting: true, intersectionRatio: 0.5 } as IntersectionObserverEntry,
    ]);

    await waitFor(() => {
      expect(loadSourceMock).toHaveBeenCalledWith(
        libraryHlsReels.mindsetShift.hlsMasterUrl,
      );
      expect(attachMediaMock).toHaveBeenCalledWith(videoEl);
    });

    // Leaves viewport -> pauses video & stops background loading
    ioCallback?.([
      { isIntersecting: false, intersectionRatio: 0 } as IntersectionObserverEntry,
    ]);
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
    expect(stopLoadMock).toHaveBeenCalled();

    unmount();
    expect(disconnectMock).toHaveBeenCalled();
    expect(destroyMock).toHaveBeenCalled();
  });

  it("supports accessible play/pause and mute/unmute controls", async () => {
    const user = userEvent.setup();
    render(<HlsAutoplayVideo video={libraryHlsReels.nextChapterDoors} />);

    const unmuteBtn = screen.getByRole("button", {
      name: /Unmute Stop Repeating 2026/i,
    });
    await user.click(unmuteBtn);
    expect(
      screen.getByRole("button", { name: /Mute Stop Repeating 2026/i }),
    ).toBeInTheDocument();

    const playBtn = screen.getByRole("button", {
      name: /Play Stop Repeating 2026/i,
    });
    await user.click(playBtn);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });
});
