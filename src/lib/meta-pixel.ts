export const META_PIXEL_ID = "1171585855738015";

export type MetaPixelEvent =
  | "PageView"
  | "ViewContent"
  | "InitiateCheckout"
  | "Lead"
  | "AddPaymentInfo"
  | "Purchase";

type FbqFunction = {
  (
    command: "track" | "trackCustom",
    eventName: string,
    params?: Record<string, unknown>,
  ): void;
  (command: "init", pixelId: string): void;
};

declare global {
  interface Window {
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
  }
}

/**
 * Safely dispatches a Meta Pixel conversion or funnel event.
 * Never throws when the script is blocked by adblockers or SSR.
 */
export function trackMetaEvent(
  eventName: MetaPixelEvent,
  params?: Record<string, unknown>,
): void {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.fbq === "function") {
      if (params) {
        window.fbq("track", eventName, params);
      } else {
        window.fbq("track", eventName);
      }
    }
  } catch {
    // Non-fatal analytics guard
  }
}
