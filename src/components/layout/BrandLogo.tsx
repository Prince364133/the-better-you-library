import { cn } from "@/lib/cn";

export interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Pure text-based typographic editorial brand wordmark:
 * - Architectural Crimson vertical rule accent (no boxy monogram icon)
 * - Two-tier Newsreader display serif + wide-tracked Crimson "LIBRARY" signature
 */
export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <span
      translate="no"
      className={cn(
        "inline-flex flex-col justify-center border-l-[3px] border-[var(--color-brand-primary)] pl-2.5 leading-none select-none sm:pl-3",
        className,
      )}
    >
      <span
        className={cn(
          "font-serif font-bold tracking-[-0.025em] leading-[1.06] text-[var(--color-ink-primary)]",
          compact
            ? "text-[1.12rem] sm:text-[1.28rem]"
            : "text-[1.24rem] sm:text-[1.42rem]",
        )}
      >
        The Better{" "}
        <span className="font-semibold italic text-[var(--color-brand-primary)]">
          You
        </span>
      </span>

      <span className="mt-1 flex items-center gap-1.5 leading-none">
        <span
          aria-hidden="true"
          className="h-[2px] w-3.5 rounded-full bg-[var(--color-brand-primary)]"
        />
        <span
          aria-hidden="true"
          className="h-[2px] w-1.5 rounded-full bg-[var(--color-accent-gold)]"
        />
        <span className="font-sans text-[9px] font-bold uppercase tracking-[0.22em] text-[var(--color-brand-primary)] sm:text-[10px]">
          Ebook Library
        </span>
      </span>
    </span>
  );
}
