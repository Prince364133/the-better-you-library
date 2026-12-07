"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { META_PIXEL_ID, trackMetaEvent } from "@/lib/meta-pixel";

const META_PIXEL_INIT_SNIPPET = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`;

/**
 * Global Meta Pixel loader and App Router route-change PageView tracker.
 * Fires initial PageView via the base script and deduplicates subsequent route transitions.
 */
export function MetaPixel() {
  const pathname = usePathname();
  const isFirstRouteRef = useRef(true);

  useEffect(() => {
    if (isFirstRouteRef.current) {
      isFirstRouteRef.current = false;
      return;
    }
    trackMetaEvent("PageView");
  }, [pathname]);

  return (
    <Script id="meta-pixel-code" strategy="afterInteractive">
      {META_PIXEL_INIT_SNIPPET}
    </Script>
  );
}
