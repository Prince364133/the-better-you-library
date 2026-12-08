export const META_PIXEL_IDS = [
  "1171585855738015",
  "1134798476127191",
] as const;

export const META_PIXEL_ID = META_PIXEL_IDS[0];

const META_PIXEL_INIT_CALLS = META_PIXEL_IDS.map(
  (id) => `fbq('init', '${id}');`,
).join("\n");

export const META_PIXEL_INIT_SNIPPET = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
${META_PIXEL_INIT_CALLS}
fbq('track', 'PageView');`;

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
