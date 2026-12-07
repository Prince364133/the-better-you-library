"use client";

import Image from "next/image";
import { useDirectCheckoutOptional } from "@/components/checkout/DirectCheckoutProvider";

/**
 * Responsive Hero visual showcasing The Better You Library mosaic.
 * Full-bleed edge-to-edge on mobile, cleanly proportioned panel on tablet/desktop.
 * Tapping anywhere on the artwork opens the ₹799 All-33 Checkout Bottom Sheet.
 */
export function HeroDeviceShowcase() {
  const directCheckout = useDirectCheckoutOptional();

  const imageNode = (
    <Image
      src="/images/showcase/hero-better-you-library.png"
      alt="The Better You Library — 33+ Ebooks for Personal Growth and Success featuring The Psychology of Money, Think and Grow Rich, Atomic Habits, Deep Work, and Mindset — Only ₹799 instead of ₹1,999"
      width={1254}
      height={1254}
      priority
      sizes="(max-width: 767px) 100vw, 560px"
      className="block aspect-square h-auto w-full object-cover"
    />
  );

  const frameClass =
    "-mx-4 overflow-hidden bg-[#140A0D] md:mx-0 md:rounded-[var(--radius-xl)] md:border md:border-[#FDE2B8]/35 md:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.65)]";

  if (directCheckout) {
    return (
      <button
        type="button"
        onClick={() => directCheckout.openCheckout("English")}
        aria-label="Get Instant Access — Buy All 33 Ebooks for ₹799 (Regular ₹1,999)"
        className={`block w-[calc(100%+2rem)] cursor-pointer p-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FDE2B8] md:w-full ${frameClass}`}
      >
        {imageNode}
      </button>
    );
  }

  return (
    <div
      aria-label="The Better You Library 33+ ebooks showcase"
      className={`block w-[calc(100%+2rem)] md:w-full ${frameClass}`}
    >
      {imageNode}
    </div>
  );
}
