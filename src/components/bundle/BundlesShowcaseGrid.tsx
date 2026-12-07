"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Globe } from "lucide-react";
import { offerTiers } from "@/data/packages";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { OfferTier } from "@/types/library";

function BundleCardBody({
  bundle,
  isHome = false,
}: {
  bundle: OfferTier;
  isHome?: boolean;
}) {
  return (
    <Card
      interactive
      tone={bundle.recommended ? "subtle" : "default"}
      className="flex h-full flex-col justify-between p-4 sm:p-6"
    >
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]">
          <Link href={`/bundle/${bundle.slug}`} className="block">
            <Image
              src={bundle.imageSrc}
              alt={bundle.imageAlt}
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
            />
          </Link>
          <span className="absolute top-2.5 right-2.5 rounded-full bg-[var(--color-brand-primary)] px-3 py-1 font-mono text-[11px] font-extrabold tracking-wide text-white shadow-md">
            {bundle.discountLabel}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <Badge tone={bundle.recommended ? "brand" : "neutral"}>
              {bundle.bookCount} Ebooks
            </Badge>
            <Badge tone="gold" icon={<Globe className="h-3 w-3" />}>
              {isHome ? "EN + हिंदी" : "English & Hindi"}
            </Badge>
          </div>
          <span className="font-serif text-2xl font-bold tabular-nums text-[var(--color-brand-primary)]">
            ₹{bundle.priceInr.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="space-y-1.5">
          <h3 className="font-serif text-lg font-semibold leading-snug text-[var(--color-ink-primary)] sm:text-xl">
            <Link
              href={`/bundle/${bundle.slug}`}
              className="underline-offset-4 hover:text-[var(--color-brand-primary)] hover:underline"
            >
              {bundle.name}
            </Link>
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            {bundle.tagline}
          </p>
        </div>
      </div>

      <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-4">
        <Link
          href={`/bundle/${bundle.slug}`}
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--color-ink-inverse)] transition-[background-color] duration-150 hover:bg-[var(--color-brand-primary-hover)]"
        >
          <span>Buy {bundle.shortTitle}</span>
          <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
        </Link>
      </div>
    </Card>
  );
}

/**
 * Renders the 3 INR bundle packages:
 * - On Home (`isHome=true`): user-controllable + auto-scrolling horizontal row with Prev/Next controls and swipe support.
 * - On `/bundle` (`isHome=false`): lively 3-column grid linking straight to `/bundle/[slug]`.
 */
export function BundlesShowcaseGrid({
  isHome = false,
}: {
  isHome?: boolean;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pauseUntilRef = useRef<number>(0);

  function pauseAutoScroll(durationMs = 5500) {
    pauseUntilRef.current = Date.now() + durationMs;
  }

  function handleStepScroll(direction: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;

    pauseAutoScroll(6500);

    const firstCard = el.firstElementChild as HTMLElement | null;
    const stepPx = firstCard
      ? firstCard.offsetWidth + 20
      : Math.max(280, Math.round(el.clientWidth * 0.72));

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 8) return;

    if (direction === 1 && el.scrollLeft >= maxScroll - 16) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }

    if (direction === -1 && el.scrollLeft <= 16) {
      el.scrollTo({ left: maxScroll, behavior: "smooth" });
      return;
    }

    el.scrollBy({ left: direction * stepPx, behavior: "smooth" });
  }

  useEffect(() => {
    if (!isHome || typeof window === "undefined") return;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      if (Date.now() < pauseUntilRef.current) return;
      const el = scrollerRef.current;
      if (!el) return;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 8) return;

      if (el.scrollLeft >= maxScroll - 16) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const firstCard = el.firstElementChild as HTMLElement | null;
        const stepPx = firstCard ? firstCard.offsetWidth + 20 : 320;
        el.scrollBy({ left: stepPx, behavior: "smooth" });
      }
    }, 3400);

    return () => window.clearInterval(timer);
  }, [isHome]);

  if (isHome) {
    return (
      <div
        className="space-y-4"
        onMouseEnter={() => pauseAutoScroll(8000)}
        onMouseLeave={() => {
          pauseUntilRef.current = Date.now() + 1200;
        }}
        onTouchStart={() => pauseAutoScroll(7000)}
        onFocusCapture={() => pauseAutoScroll(8000)}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-medium text-[var(--color-ink-secondary)]">
            Auto-scrolling editions • Swipe or use arrows to browse
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStepScroll(-1)}
              aria-label="Scroll bundles left"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-control)]/45 bg-[var(--color-surface-card)] text-[var(--color-ink-primary)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--color-brand-primary)] hover:text-[var(--color-brand-primary)]"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => handleStepScroll(1)}
              aria-label="Scroll bundles right"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-control)]/45 bg-[var(--color-surface-card)] text-[var(--color-ink-primary)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--color-brand-primary)] hover:text-[var(--color-brand-primary)]"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          role="region"
          aria-label="Featured 3 library bundles carousel"
          onWheel={() => pauseAutoScroll(6000)}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 scroll-smooth [scrollbar-width:thin]"
        >
          {offerTiers.map((bundle) => (
            <div
              key={bundle.id}
              className="w-[84%] shrink-0 snap-start sm:w-[54%] lg:w-[39%]"
            >
              <BundleCardBody bundle={bundle} isHome />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {offerTiers.map((bundle) => (
        <BundleCardBody key={bundle.id} bundle={bundle} />
      ))}
    </div>
  );
}
