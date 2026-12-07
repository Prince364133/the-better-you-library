import Image from "next/image";
import { Sparkles } from "lucide-react";

/**
 * Editorial dark-crimson Hero showcase featuring The Better You Library cover mosaic.
 * Uses natural square intrinsic dimensions (1254x1254) for instant LCP and CLS = 0.
 */
export function HeroDeviceShowcase() {
  return (
    <div
      aria-label="The Better You Library 33+ ebooks offer showcase"
      className="relative mx-auto w-full max-w-[330px] pb-3 sm:max-w-[400px]"
    >
      <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[#FDE2B8]/40 bg-[#1B1618]/90 p-2 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.68)] sm:p-2.5">
        <div className="overflow-hidden rounded-[var(--radius-lg)] bg-[#140A0D]">
          <Image
            src="/images/showcase/hero-better-you-library.png"
            alt="The Better You Library — 33+ Ebooks for Personal Growth and Success featuring The Psychology of Money, Think and Grow Rich, Atomic Habits-style discipline, Deep Work, and Mindset — Only ₹799 (Regular ₹1,999)"
            width={1254}
            height={1254}
            priority
            sizes="(max-width: 640px) 330px, 400px"
            className="aspect-square h-auto w-full object-cover"
          />
        </div>
      </div>

      {/* Overlapping Floating Price Anchor Pill */}
      <div className="relative z-10 mx-auto -mt-4 flex w-fit items-center gap-2 rounded-full border border-[#FDE2B8]/70 bg-[#FAF6F5] px-4 py-1.5 text-xs font-bold text-[#1B1618] shadow-[0_10px_24px_rgba(0,0,0,0.38)]">
        <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-brand-primary)]" />
        <span>
          Offer:{" "}
          <span className="font-semibold text-[var(--color-ink-secondary)] line-through">
            ₹1,999
          </span>{" "}
          <span className="font-extrabold text-[var(--color-brand-primary)]">
            ₹799
          </span>{" "}
          (60% OFF) • All 33 Ebooks
        </span>
      </div>
    </div>
  );
}
