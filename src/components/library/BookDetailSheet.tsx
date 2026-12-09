"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BookOpen, Globe, Layers, ShoppingBag, X } from "lucide-react";
import { getCategoryById } from "@/data/categories";
import { completeLibraryOffer } from "@/data/packages";
import { siteConfig } from "@/config/site";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { BundleCheckoutIntake } from "@/components/checkout/BundleCheckoutIntake";
import { useDirectCheckoutOptional } from "@/components/checkout/DirectCheckoutProvider";
import { RightsBadge } from "./RightsBadge";
import type { BookLanguage, BookRecord } from "@/types/library";

export interface BookDetailSheetProps {
  book: BookRecord | null;
  onClose: () => void;
}

/**
 * Accessible top-layer <dialog> sliding smoothly as a bottom sheet when any book
 * card is tapped. Clicking Buy immediately opens the Order Details Checkout form -> 180 Pay.
 */
export function BookDetailSheet({ book, onClose }: BookDetailSheetProps) {
  const detailDialogRef = useRef<HTMLDialogElement>(null);
  const fallbackCheckoutRef = useRef<HTMLDialogElement>(null);
  const directCheckout = useDirectCheckoutOptional();

  const [selectedLanguage, setSelectedLanguage] =
    useState<BookLanguage>("English");
  const [fallbackCheckoutLang, setFallbackCheckoutLang] =
    useState<BookLanguage | null>(null);

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (!dialog) return;

    if (book && !dialog.open) {
      dialog.showModal();
      trackMetaEvent("ViewContent", {
        content_name: book.title,
        content_ids: [book.id],
        content_type: "product",
        value: completeLibraryOffer.priceInr,
        currency: completeLibraryOffer.currency,
      });
    } else if (!book && dialog.open) {
      dialog.close();
    }
  }, [book]);

  useEffect(() => {
    const checkoutDialog = fallbackCheckoutRef.current;
    if (!checkoutDialog) return;

    if (fallbackCheckoutLang && !checkoutDialog.open) {
      checkoutDialog.showModal();
    } else if (!fallbackCheckoutLang && checkoutDialog.open) {
      checkoutDialog.close();
    }
  }, [fallbackCheckoutLang]);

  const category = book ? getCategoryById(book.categoryId) : undefined;

  function handleBuyNowDirect() {
    if (!book) return;
    const lang = selectedLanguage;
    onClose();
    if (directCheckout) {
      directCheckout.openCheckout(lang);
    } else {
      setFallbackCheckoutLang(lang);
    }
  }

  return (
    <>
      <dialog
        ref={detailDialogRef}
        aria-label={book ? `${book.title} details` : "Book details"}
        onCancel={(e) => {
          e.preventDefault();
          onClose();
        }}
        onClick={(e) => {
          if (e.target === detailDialogRef.current) {
            onClose();
          }
        }}
        className="sheet-dialog fixed inset-0 m-0 mt-auto max-h-[90dvh] w-full max-w-none overflow-hidden rounded-t-[var(--radius-xl)] border border-[var(--color-border-control)]/40 bg-[var(--color-bg-canvas)] p-0 text-[var(--color-ink-primary)] shadow-[var(--shadow-drawer)] backdrop:bg-[#1b1618]/55 sm:m-auto sm:max-h-[86dvh] sm:max-w-2xl sm:rounded-[var(--radius-xl)]"
      >
        {book ? (
          <div className="flex max-h-[90dvh] flex-col sm:max-h-[86dvh]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] px-5 py-3.5 sm:px-6">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <RightsBadge book={book} />
                <span className="truncate text-xs font-medium text-[var(--color-ink-secondary)]">
                  {category?.name ?? book.categoryId}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close book details"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-control)]/50 bg-[var(--color-bg-canvas)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain p-5 sm:p-6">
              <div className="grid gap-5 sm:grid-cols-12 sm:items-start">
                <div className="flex items-center justify-center sm:col-span-5">
                  <Image
                    src={
                      book.coverImageSrc ?? "/images/showcase/hero-better-you-library-199.jpg"
                    }
                    alt={
                      book.coverImageAlt ??
                      `${book.title} by ${book.author} ebook cover`
                    }
                    width={420}
                    height={620}
                    className="h-[260px] w-full rounded-[var(--radius-md)] object-contain drop-shadow-[0_14px_24px_rgba(27,22,24,0.24)] sm:h-[320px]"
                  />
                </div>

                <div className="space-y-4 sm:col-span-7">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold leading-snug text-[var(--color-ink-primary)]">
                      {book.title}
                    </h2>
                    <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
                      By{" "}
                      <strong className="text-[var(--color-ink-primary)]">
                        {book.author}
                      </strong>
                      {book.publicationYear ? ` (${book.publicationYear})` : ""}
                    </p>
                  </div>

                  {/* Language Selector Toggle (English / Hindi) */}
                  <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-3.5">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
                      <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Select Ebook Language</span>
                    </div>
                    <div
                      role="group"
                      aria-label="Select preferred book language"
                      className="grid grid-cols-2 gap-2"
                    >
                      {book.supportedLanguages.map((lang) => {
                        const active = selectedLanguage === lang;
                        return (
                          <button
                            key={lang}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedLanguage(lang)}
                            className={
                              active
                                ? "min-h-[44px] cursor-pointer rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-3 py-2 text-sm font-semibold text-[var(--color-ink-inverse)] shadow-[var(--shadow-card)]"
                                : "min-h-[44px] cursor-pointer rounded-[var(--radius-md)] border border-[var(--color-border-control)]/50 bg-[var(--color-bg-canvas)] px-3 py-2 text-sm font-medium text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]"
                            }
                          >
                            {lang === "Hindi" ? "Hindi (हिंदी)" : "English"}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                      Selected preference:{" "}
                      <strong className="text-[var(--color-ink-primary)]">
                        {selectedLanguage} Edition
                      </strong>{" "}
                      (PDF + EPUB ebook formats).
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-3 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/70 p-3 text-xs">
                    <div>
                      <dt className="flex items-center gap-1 font-semibold text-[var(--color-ink-primary)]">
                        <Layers aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-brand-primary)]" />
                        Page Count
                      </dt>
                      <dd className="mt-0.5 text-[var(--color-ink-secondary)]">
                        {book.pagesVerified
                          ? `${book.pagesVerified} pages`
                          : book.pageCountLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1 font-semibold text-[var(--color-ink-primary)]">
                        <BookOpen aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-brand-primary)]" />
                        Languages
                      </dt>
                      <dd className="mt-0.5 text-[var(--color-ink-secondary)]">
                        English &amp; Hindi
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-lg font-semibold text-[var(--color-ink-primary)]">
                  What This Ebook Covers
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {book.editorialSummary}
                </p>

                <ul className="space-y-2 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-4 text-sm text-[var(--color-ink-primary)]">
                  {book.fiveKeyThemes.map((theme, idx) => (
                    <li key={theme} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-brand-tint)] font-mono text-[11px] font-bold text-[var(--color-brand-primary)]">
                        {idx + 1}
                      </span>
                      <span>{theme}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <details className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/60 p-3.5 text-xs text-[var(--color-ink-secondary)]">
                <summary className="cursor-pointer font-semibold text-[var(--color-ink-primary)]">
                  Rights &amp; Edition Transparency Note
                </summary>
                <div className="mt-2 space-y-1">
                  <p>
                    <strong>Edition:</strong> {book.edition}
                  </p>
                  <p>
                    <strong>India Note:</strong> {book.indiaStatusNote}
                  </p>
                  <p>
                    <strong>US Note:</strong> {book.usStatusNote}
                  </p>
                </div>
              </details>
            </div>

            {/* Direct Buy Action -> Instantly Opens Order Details Checkout Form */}
            <div className="space-y-1.5 border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={handleBuyNowDirect}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] shadow-[var(--shadow-card)] transition-[background-color] duration-150 hover:bg-[var(--color-brand-primary-hover)]"
              >
                <ShoppingBag aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span>
                  Buy All 33 Ebooks — ₹{completeLibraryOffer.priceInr} ({selectedLanguage})
                </span>
              </button>
              <p className="text-center text-[11px] font-medium text-[var(--color-ink-secondary)]">
                Limited offer: today ₹{completeLibraryOffer.priceInr} instead of{" "}
                <span className="line-through">₹1,999</span> (90% OFF)
              </p>
            </div>
          </div>
        ) : null}
      </dialog>

      {/* Isolated Fallback Checkout Dialog (for standalone component tests without DirectCheckoutProvider) */}
      <dialog
        ref={fallbackCheckoutRef}
        aria-label="Enter details for 180 Pay checkout"
        onCancel={(e) => {
          e.preventDefault();
          setFallbackCheckoutLang(null);
        }}
        onClick={(e) => {
          if (e.target === fallbackCheckoutRef.current) {
            setFallbackCheckoutLang(null);
          }
        }}
        className="sheet-dialog fixed inset-0 m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-[var(--radius-xl)] border border-[var(--color-border-control)]/40 bg-[var(--color-surface-card)] p-0 text-[var(--color-ink-primary)] shadow-[var(--shadow-drawer)] backdrop:bg-[#1b1618]/60 sm:m-auto sm:max-h-[88dvh] sm:max-w-lg sm:rounded-[var(--radius-xl)]"
      >
        {fallbackCheckoutLang ? (
          <div className="flex max-h-[92dvh] flex-col sm:max-h-[88dvh]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
                  180 Pay Checkout • ₹{completeLibraryOffer.priceInr}
                </p>
                <h2 className="truncate font-serif text-lg font-semibold text-[var(--color-ink-primary)]">
                  {completeLibraryOffer.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setFallbackCheckoutLang(null)}
                aria-label="Close checkout form"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-control)]/50 bg-[var(--color-surface-card)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
              <BundleCheckoutIntake
                key={`standalone-${fallbackCheckoutLang}`}
                bundle={completeLibraryOffer}
                initialLanguage={fallbackCheckoutLang}
                liveCheckoutEnabled={siteConfig.checkoutEnvFlagEnabled}
                compact
                submitLabel={`Pay ₹${completeLibraryOffer.priceInr} with 180 Pay`}
                onBeforeLaunchPayment={() => setFallbackCheckoutLang(null)}
              />
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
