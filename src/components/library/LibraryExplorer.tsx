"use client";

import { useState } from "react";
import { libraryCatalog } from "@/data/books";
import { BookSpecimenCard } from "./BookSpecimenCard";
import { BookDetailSheet } from "./BookDetailSheet";
import { BuyAllCheckoutButton } from "@/components/checkout/DirectCheckoutProvider";
import type { BookRecord } from "@/types/library";

/**
 * Clean 2-column (mobile), 3-column (tablet), 6-column (desktop) ebook catalog grid.
 * Tapping any ebook opens BookDetailSheet -> clicking Buy directly opens ₹799 Checkout Bottom Sheet.
 */
export function LibraryExplorer() {
  const [activeBook, setActiveBook] = useState<BookRecord | null>(null);

  return (
    <>
      <div className="pb-24">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {libraryCatalog.map((book) => (
            <BookSpecimenCard
              key={book.id}
              book={book}
              headingLevel="h2"
              onInspect={setActiveBook}
            />
          ))}
        </div>

        <BookDetailSheet
          book={activeBook}
          onClose={() => setActiveBook(null)}
        />
      </div>

      {/* Flush Fixed Bottom Buy All 33 Bar */}
      <div
        role="region"
        data-sticky-buy-bar
        aria-label="Buy all 33 ebooks bar"
        className="fixed inset-x-0 bottom-0 z-30 m-0 border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] px-4 py-3 shadow-[0_-8px_24px_rgba(27,22,24,0.12)]"
      >
        <div className="mx-auto flex max-w-[var(--container-max)] items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[var(--color-ink-secondary)]">
              All {libraryCatalog.length} Ebooks • English &amp; Hindi • PDF + EPUB
            </p>
            <p className="font-serif text-xl font-bold leading-tight text-[var(--color-brand-primary)] sm:text-2xl">
              ₹799
            </p>
          </div>

          <BuyAllCheckoutButton size="md">
            Buy All 33 — ₹799
          </BuyAllCheckoutButton>
        </div>
      </div>
    </>
  );
}
