export const META_PIXEL_ID = "1134798476127191";

export const META_PIXEL_IDS = [META_PIXEL_ID] as const;

export const META_PIXEL_INIT_SNIPPET = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`;

export const META_PIXEL_NOSCRIPT_HTML = `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1" />`;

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
