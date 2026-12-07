"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Globe, Layers, ShoppingBag, X } from "lucide-react";
import { getCategoryById } from "@/data/categories";
import { offerTiers } from "@/data/packages";
import { Badge } from "@/components/ui/Badge";
import { RightsBadge } from "./RightsBadge";
import type { BookLanguage, BookRecord } from "@/types/library";

export interface BookDetailSheetProps {
  book: BookRecord | null;
  onClose: () => void;
  /** Optional override when inspected inside a bundle sheet that already knows its bundle. */
  activeBundleSlug?: string;
  onBuyBundleDirect?: (language: BookLanguage) => void;
}

/**
 * Accessible top-layer <dialog> sliding smoothly as a bottom sheet when any book
 * is clicked, with a secondary Bundle Selector bottom sheet when clicking Buy Now.
 */
export function BookDetailSheet({
  book,
  onClose,
  activeBundleSlug,
  onBuyBundleDirect,
}: BookDetailSheetProps) {
  const detailDialogRef = useRef<HTMLDialogElement>(null);
  const bundlePickerDialogRef = useRef<HTMLDialogElement>(null);

  const [selectedLanguage, setSelectedLanguage] =
    useState<BookLanguage>("English");
  const [bundleSheetBook, setBundleSheetBook] = useState<BookRecord | null>(
    null,
  );

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (!dialog) return;

    if (book && !dialog.open) {
      dialog.showModal();
    } else if (!book && dialog.open) {
      dialog.close();
    }
  }, [book]);

  useEffect(() => {
    const picker = bundlePickerDialogRef.current;
    if (!picker) return;

    if (bundleSheetBook && !picker.open) {
      picker.showModal();
    } else if (!bundleSheetBook && picker.open) {
      picker.close();
    }
  }, [bundleSheetBook]);

  const category = book ? getCategoryById(book.categoryId) : undefined;

  function handleOpenBuyFlow() {
    if (!book) return;
    if (onBuyBundleDirect && activeBundleSlug) {
      const lang = selectedLanguage;
      onClose();
      onBuyBundleDirect(lang);
      return;
    }
    const current = book;
    onClose();
    setBundleSheetBook(current);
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
            {/* Sticky Header Bar */}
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

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain p-5 sm:p-6">
              <div className="grid gap-5 sm:grid-cols-12 sm:items-start">
                <div className="flex items-center justify-center sm:col-span-5">
                  <Image
                    src={
                      book.coverImageSrc ?? "/images/bundles/iconic-15-real.jpg"
                    }
                    alt={
                      book.coverImageAlt ??
                      `${book.title} by ${book.author} book cover`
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

            {/* Sticky Footer Action — triggers 3-Bundle Selector Bottom Sheet */}
            <div className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={handleOpenBuyFlow}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] shadow-[var(--shadow-card)] transition-[background-color] duration-150 hover:bg-[var(--color-brand-primary-hover)]"
              >
                <ShoppingBag aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span>
                  {onBuyBundleDirect && activeBundleSlug
                    ? `Buy Bundle (${selectedLanguage})`
                    : `Buy Now — Choose Bundle (${selectedLanguage})`}
                </span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>
        ) : null}
      </dialog>

      {/* Secondary Bottom Sheet: Choose any of the 3 Bundles -> Redirects to Bundle Page */}
      <dialog
        ref={bundlePickerDialogRef}
        aria-label="Choose a library bundle to buy"
        onCancel={(e) => {
          e.preventDefault();
          setBundleSheetBook(null);
        }}
        onClick={(e) => {
          if (e.target === bundlePickerDialogRef.current) {
            setBundleSheetBook(null);
          }
        }}
        className="sheet-dialog fixed inset-0 m-0 mt-auto max-h-[88dvh] w-full max-w-none overflow-hidden rounded-t-[var(--radius-xl)] border border-[var(--color-border-control)]/40 bg-[var(--color-bg-canvas)] p-0 text-[var(--color-ink-primary)] shadow-[var(--shadow-drawer)] backdrop:bg-[#1b1618]/55 sm:m-auto sm:max-h-[84dvh] sm:max-w-xl sm:rounded-[var(--radius-xl)]"
      >
        {bundleSheetBook ? (
          <div className="flex max-h-[88dvh] flex-col sm:max-h-[84dvh]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] px-5 py-3.5 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
                  Select Bundle Package ({selectedLanguage})
                </p>
                <h2 className="truncate font-serif text-lg font-semibold text-[var(--color-ink-primary)] sm:text-xl">
                  Get {bundleSheetBook.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setBundleSheetBook(null)}
                aria-label="Close bundle selector"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-control)]/50 bg-[var(--color-bg-canvas)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-3.5 overflow-y-auto overscroll-contain p-4 sm:p-6">
              {offerTiers.map((tier) => {
                const includesBook =
                  bundleSheetBook.collection === "pd-candidate"
                    ? tier.collectionScope === "pd-candidate"
                    : tier.collectionScope === "shortlist-29" ||
                      tier.collectionScope === bundleSheetBook.collection;

                return (
                  <Link
                    key={tier.id}
                    href={`/bundle/${tier.slug}?lang=${encodeURIComponent(selectedLanguage)}`}
                    onClick={() => setBundleSheetBook(null)}
                    className="group flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-4 text-left shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-brand-primary)] hover:shadow-[var(--shadow-card-hover)] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-3.5 sm:items-center">
                      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]">
                        <Image
                          src={tier.imageSrc}
                          alt={tier.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge tone="brand">{tier.discountLabel}</Badge>
                          <Badge tone={tier.recommended ? "gold" : "neutral"}>
                            {tier.bookCount} Ebooks
                          </Badge>
                          {includesBook ? (
                            <Badge tone="neutral">Includes Ebook</Badge>
                          ) : null}
                        </div>
                        <p className="font-serif text-base font-semibold leading-snug text-[var(--color-ink-primary)] sm:text-lg">
                          {tier.name}
                        </p>
                        <p className="line-clamp-2 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                          {tier.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-3 sm:shrink-0 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                      <span className="font-serif text-xl font-bold tabular-nums text-[var(--color-brand-primary)]">
                        ₹{tier.priceInr.toLocaleString("en-IN")}
                      </span>
                      <span className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-3.5 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-[var(--color-brand-primary-hover)]">
                        <span>Buy {tier.shortTitle}</span>
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
