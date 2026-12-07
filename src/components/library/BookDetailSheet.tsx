"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BookOpen, Globe, Layers, X } from "lucide-react";
import { getCategoryById } from "@/data/categories";
import { offerTiers } from "@/data/packages";
import { CuratedBookSpecimen } from "@/components/visuals/CuratedBookSpecimen";
import { RightsBadge } from "./RightsBadge";
import type { BookLanguage, BookRecord } from "@/types/library";

export interface BookDetailSheetProps {
  book: BookRecord | null;
  onClose: () => void;
}

/**
 * Accessible top-layer <dialog> sliding as a mobile bottom sheet (<640px)
 * and crisp centered modal (>=640px) when any book card is clicked.
 */
export function BookDetailSheet({ book, onClose }: BookDetailSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedLanguage, setSelectedLanguage] =
    useState<BookLanguage>("English");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (book && !dialog.open) {
      dialog.showModal();
    } else if (!book && dialog.open) {
      dialog.close();
    }
  }, [book]);

  const category = book ? getCategoryById(book.categoryId) : undefined;
  const primaryBundle = book
    ? book.collection === "hidden-shelf"
      ? offerTiers[1]
      : offerTiers[0]
    : offerTiers[0];
  const completeBundle = offerTiers[2];

  return (
    <dialog
      ref={dialogRef}
      aria-label={book ? `${book.title} details` : "Book details"}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="fixed inset-0 m-0 mt-auto max-h-[90dvh] w-full max-w-none overflow-hidden rounded-t-[var(--radius-xl)] border border-[var(--color-border-control)]/40 bg-[var(--color-bg-canvas)] p-0 text-[var(--color-ink-primary)] shadow-[var(--shadow-drawer)] backdrop:bg-[#1b1618]/55 sm:m-auto sm:max-h-[86dvh] sm:max-w-2xl sm:rounded-[var(--radius-xl)]"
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
              <div className="sm:col-span-5">
                <CuratedBookSpecimen
                  order={book.order}
                  title={book.title}
                  author={book.author}
                  collection={book.collection}
                  categoryLabel={category?.shortName ?? book.categoryId}
                  year={book.publicationYear}
                  compact
                />
              </div>

              <div className="space-y-4 sm:col-span-7">
                <div>
                  <h2 className="font-serif text-2xl font-semibold leading-snug text-[var(--color-ink-primary)]">
                    {book.title}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
                    By <strong className="text-[var(--color-ink-primary)]">{book.author}</strong>
                    {book.publicationYear ? ` (${book.publicationYear})` : ""}
                  </p>
                </div>

                {/* Language Selector Toggle (English / Hindi) */}
                <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-3.5">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
                    <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Select Book Language</span>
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
                    (PDF + EPUB formats).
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
                What This Book Covers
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

          {/* Sticky Footer Actions */}
          <div className="flex flex-col gap-2 border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] px-5 py-4 sm:flex-row sm:px-6">
            {book.collection !== "pd-candidate" ? (
              <Link
                href={`/bundle/${primaryBundle.slug}?lang=${selectedLanguage}`}
                onClick={onClose}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-brand-primary-hover)]"
              >
                Buy in {book.collection === "iconic-15" ? "15-Book" : "14-Book"} Bundle (₹{primaryBundle.priceInr}) — {selectedLanguage}
              </Link>
            ) : null}
            <Link
              href={`/bundle/${completeBundle.slug}?lang=${selectedLanguage}`}
              onClick={onClose}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-control)] bg-[var(--color-bg-canvas)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]"
            >
              Get All 29 Books (₹{completeBundle.priceInr}) — {selectedLanguage}
            </Link>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
