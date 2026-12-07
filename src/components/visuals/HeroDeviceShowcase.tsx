import Image from "next/image";
import { BookOpen } from "lucide-react";

/**
 * Alive dark-crimson framed Hero showcase inspired by editorial landing craft.
 * Uses crisp intrinsic image dimensions (460:282) for instant LCP and CLS = 0.
 */
export function HeroDeviceShowcase() {
  return (
    <div
      aria-label="Curated personal-growth books shelf showcase"
      className="relative mx-auto w-full max-w-[540px] pb-3"
    >
      <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[#FDE2B8]/35 bg-[#1B1618]/85 p-2 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.65)] sm:p-2.5">
        <div className="overflow-hidden rounded-[var(--radius-lg)] bg-[#2B0609]">
          <Image
            src="/images/hero-library-showcase.png"
            alt="Curated hardcover shelf featuring Mindset, Meditations, Four Thousand Weeks, As a Man Thinketh, The Master Key System, The Power of Concentration, and The Game of Life"
            width={460}
            height={282}
            priority
            className="aspect-[460/282] h-auto w-full object-cover"
          />
        </div>
      </div>

      {/* Overlapping Floating Factual Anchor Pill */}
      <div className="relative z-10 mx-auto -mt-4 flex w-fit items-center gap-2 rounded-full border border-[#FDE2B8]/65 bg-[#FAF6F5] px-4 py-1.5 text-xs font-bold text-[#1B1618] shadow-[0_10px_24px_rgba(0,0,0,0.35)]">
        <BookOpen aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-brand-primary)]" />
        <span>29 Curated Ebooks • Instant Email Delivery</span>
      </div>
    </div>
  );
}
