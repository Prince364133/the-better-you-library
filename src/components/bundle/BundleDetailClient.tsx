"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Globe,
  MailCheck,
  ShoppingBag,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { BookDetailSheet } from "@/components/library/BookDetailSheet";
import { BundleCheckoutIntake } from "@/components/checkout/BundleCheckoutIntake";
import type { BookLanguage, BookRecord, OfferTier } from "@/types/library";

export interface BundleDetailClientProps {
  bundle: OfferTier;
  books: BookRecord[];
  initialLanguage?: BookLanguage;
}

/**
 * Interactive bundle detail experience:
 * 1. Alive dark-crimson editorial banner + concise description at the top.
 * 2. Horizontal scrollable 4-up row of unframed book covers (Title, Author, Details button -> BookDetailSheet).
 * 3. Flush fixed bottom Buy Now bar rendered outside space-y layout flow -> Checkout bottom sheet -> 180 Pay.
 */
export function BundleDetailClient({
  bundle,
  books,
  initialLanguage = "English",
}: BundleDetailClientProps) {
  const checkoutDialogRef = useRef<HTMLDialogElement>(null);

  const [activeBook, setActiveBook] = useState<BookRecord | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [languageOverride, setLanguageOverride] =
    useState<BookLanguage | null>(null);

  const checkoutLanguage = languageOverride ?? initialLanguage;

  useEffect(() => {
    const dialog = checkoutDialogRef.current;
    if (!dialog) return;

    if (checkoutOpen && !dialog.open) {
      dialog.showModal();
    } else if (!checkoutOpen && dialog.open) {
      dialog.close();
    }
  }, [checkoutOpen]);

  function openCheckoutDrawer(explicitLanguage?: BookLanguage) {
    if (explicitLanguage) {
      setLanguageOverride(explicitLanguage);
    } else if (!languageOverride && typeof window !== "undefined") {
      const langParam = new URLSearchParams(window.location.search).get("lang");
      if (langParam === "Hindi" || langParam === "English") {
        setLanguageOverride(langParam);
      }
    }
    setActiveBook(null);
    setCheckoutOpen(true);
  }

  return (
    <>
      <div className="space-y-8 pb-24">
        {/* Top Alive Crimson Bundle Banner + Concise Description */}
        <section
          aria-labelledby="bundle-banner-heading"
          className="relative overflow-hidden rounded-[var(--radius-xl)] bg-[radial-gradient(circle_at_top_left,#5D0B10_0%,#2C0508_62%,#190507_100%)] p-5 text-[var(--color-ink-inverse)] shadow-[0_24px_48px_-14px_rgba(42,4,7,0.48)] sm:p-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[280px] w-[420px] rounded-full bg-[#B58A4A]/20 blur-3xl"
          />

          <div className="relative z-10 grid gap-6 lg:grid-cols-[360px_1fr] lg:items-center xl:grid-cols-[420px_1fr]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] border border-[#FDE2B8]/30 bg-[#1B1618]">
              <Image
                src={bundle.imageSrc}
                alt={bundle.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
              <span className="absolute right-3 top-3 rounded-full bg-[var(--color-brand-primary)] px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-white shadow-md">
                {bundle.discountLabel}
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-[#FDE2B8] px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-[#2C0508]">
                  {bundle.discountLabel}
                </span>
                <span className="inline-flex items-center rounded-full border border-[#FDE2B8]/35 bg-black/30 px-3 py-1 text-xs font-semibold text-[#FAF6F5]">
                  {books.length} Books
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE2B8]/35 bg-black/30 px-3 py-1 text-xs font-semibold text-[#FDE2B8]">
                  <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                  English &amp; Hindi • PDF + EPUB
                </span>
              </div>

              <h1
                id="bundle-banner-heading"
                className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)] text-[var(--color-ink-inverse)]"
              >
                {bundle.name}
              </h1>

              <p className="max-w-[58ch] text-[length:var(--text-lead)] leading-relaxed text-[#FAF6F5]/90">
                {bundle.tagline}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FDE2B8]/20 pt-3">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-serif text-3xl font-bold text-[#FDE2B8] sm:text-4xl">
                    ₹{bundle.priceInr.toLocaleString("en-IN")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF6F5]/85">
                    <MailCheck aria-hidden="true" className="h-3.5 w-3.5 text-[#FDE2B8]" />
                    Instant email delivery • Mobile, Kindle &amp; PC ready
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openCheckoutDrawer()}
                  className="hidden min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[#FDE2B8] px-5 py-2.5 text-sm font-bold text-[#2C0508] shadow-md transition-colors hover:bg-[#FAF6F5] sm:inline-flex"
                >
                  <ShoppingBag aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <span>Buy {bundle.name}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Scrollable Horizontal Books Row (Clean Unframed Covers + Title + Author + Details) */}
        <section
          aria-labelledby="bundle-books-row-heading"
          className="space-y-4"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="bundle-books-row-heading"
              className="font-serif text-xl font-semibold text-[var(--color-ink-primary)] sm:text-2xl"
            >
              Included Books ({books.length})
            </h2>
            <p className="text-xs font-medium text-[var(--color-ink-secondary)] sm:text-sm">
              Scroll sideways • Tap Details on any book
            </p>
          </div>

          <div
            role="region"
            aria-label={`Scrollable row of ${books.length} books`}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 [scrollbar-width:thin]"
          >
            {books.map((book) => (
              <button
                key={book.id}
                type="button"
                onClick={() => setActiveBook(book)}
                className="group flex w-[45%] shrink-0 snap-start cursor-pointer flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-2.5 text-left shadow-[var(--shadow-card)] transition-[border-color,transform] duration-150 hover:border-[var(--color-brand-primary)] sm:w-[23.5%] sm:p-3.5"
              >
                <div className="space-y-2.5">
                  <div className="flex h-[180px] w-full items-center justify-center sm:h-[235px]">
                    <Image
                      src={book.coverImageSrc ?? bundle.imageSrc}
                      alt={
                        book.coverImageAlt ??
                        `${book.title} by ${book.author} book cover`
                      }
                      width={260}
                      height={390}
                      className="h-full w-full rounded-[var(--radius-sm)] object-contain drop-shadow-[0_8px_16px_rgba(27,22,24,0.22)] transition-transform duration-200 [@media(hover:hover)]:group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <p className="line-clamp-2 font-serif text-xs font-semibold leading-snug text-[var(--color-ink-primary)] sm:text-sm">
                      {book.title}
                    </p>
                    <p className="truncate text-[11px] font-medium text-[var(--color-accent-gold-ink)]">
                      {book.author}
                    </p>
                  </div>
                </div>

                <span className="mt-3 inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-brand-primary)]/35 bg-[var(--color-surface-brand-tint)]/80 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--color-brand-primary)] transition-colors group-hover:bg-[var(--color-brand-primary)] group-hover:text-[var(--color-ink-inverse)] sm:min-h-[40px] sm:text-xs">
                  <BookOpen aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  <span>Details</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Flush Fixed Bottom Sticky Buy Now Bar (Outside space-y-* so bottom-0 stays pinned to edge) */}
      <div
        role="region"
        data-sticky-buy-bar
        aria-label="Quick bundle purchase bar"
        className="fixed inset-x-0 bottom-0 z-30 m-0 border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] px-4 py-3 shadow-[0_-8px_24px_rgba(27,22,24,0.12)]"
      >
        <div className="mx-auto flex max-w-[var(--container-max)] items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-block rounded-full bg-[var(--color-brand-primary)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                {bundle.discountLabel}
              </span>
              <span className="truncate text-xs font-medium text-[var(--color-ink-secondary)]">
                {books.length} Books • EN / हिंदी
              </span>
            </div>
            <p className="font-serif text-xl font-bold leading-tight text-[var(--color-brand-primary)] sm:text-2xl">
              ₹{bundle.priceInr.toLocaleString("en-IN")}
            </p>
          </div>

          <button
            type="button"
            onClick={() => openCheckoutDrawer()}
            className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] shadow-[var(--shadow-card)] transition-[background-color] duration-150 hover:bg-[var(--color-brand-primary-hover)] sm:px-7"
          >
            <ShoppingBag aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>Buy Now</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>

      {/* Book Inspection Bottom Sheet when tapping any book cover */}
      <BookDetailSheet
        book={activeBook}
        onClose={() => setActiveBook(null)}
        activeBundleSlug={bundle.slug}
        onBuyBundleDirect={(lang) => openCheckoutDrawer(lang)}
      />

      {/* Order Details Intake Bottom Sheet -> 180 Pay */}
      <dialog
        ref={checkoutDialogRef}
        aria-label="Enter details for 180 Pay checkout"
        onCancel={(e) => {
          e.preventDefault();
          setCheckoutOpen(false);
        }}
        onClick={(e) => {
          if (e.target === checkoutDialogRef.current) {
            setCheckoutOpen(false);
          }
        }}
        className="sheet-dialog fixed inset-0 m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-[var(--radius-xl)] border border-[var(--color-border-control)]/40 bg-[var(--color-surface-card)] p-0 text-[var(--color-ink-primary)] shadow-[var(--shadow-drawer)] backdrop:bg-[#1b1618]/60 sm:m-auto sm:max-h-[88dvh] sm:max-w-lg sm:rounded-[var(--radius-xl)]"
      >
        {checkoutOpen ? (
          <div className="flex max-h-[92dvh] flex-col sm:max-h-[88dvh]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-5 py-3.5 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
                  180 Pay Checkout • ₹{bundle.priceInr.toLocaleString("en-IN")}
                </p>
                <h2 className="truncate font-serif text-lg font-semibold text-[var(--color-ink-primary)]">
                  {bundle.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close checkout form"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-control)]/50 bg-[var(--color-surface-card)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6">
              <BundleCheckoutIntake
                key={`${bundle.id}-${checkoutLanguage}`}
                bundle={bundle}
                initialLanguage={checkoutLanguage}
                liveCheckoutEnabled={siteConfig.checkoutEnvFlagEnabled}
                compact
                submitLabel={`Pay ₹${bundle.priceInr.toLocaleString("en-IN")} with 180 Pay`}
                onBeforeLaunchPayment={() => setCheckoutOpen(false)}
              />
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
