"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { BookDetailSheet } from "@/components/library/BookDetailSheet";
import type { BookRecord } from "@/types/library";

/**
 * Home book showcase strip displaying clean raw book cover images,
 * title, author name, and Details action opening BookDetailSheet.
 */
export function HomeInteractiveBookStrip({
  books,
  variant = "light",
}: {
  books: readonly BookRecord[];
  variant?: "light" | "forest";
}) {
  const [selectedBook, setSelectedBook] = useState<BookRecord | null>(null);
  const isForest = variant === "forest";

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {books.map((book) => {
          const coverSrc =
            book.coverImageSrc ?? "/images/bundles/iconic-15-real.jpg";
          const coverAlt =
            book.coverImageAlt ?? `${book.title} by ${book.author} book cover`;

          return (
            <button
              key={book.id}
              type="button"
              onClick={() => setSelectedBook(book)}
              className={
                isForest
                  ? "group flex min-w-0 cursor-pointer flex-col justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-accent-gold)]/45 bg-[var(--color-brand-primary-hover)]/65 p-3 text-left transition-[transform,border-color] duration-150 sm:gap-4 sm:p-4 [@media(hover:hover)]:hover:-translate-y-0.5"
                  : "group flex min-w-0 cursor-pointer flex-col justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-3 text-left shadow-[var(--shadow-card)] transition-[transform,border-color] duration-150 sm:gap-4 sm:p-4 [@media(hover:hover)]:hover:-translate-y-0.5"
              }
            >
              <div className="min-w-0 w-full space-y-2.5 sm:space-y-3">
                <div className="flex h-[195px] w-full items-center justify-center sm:h-[260px]">
                  <Image
                    src={coverSrc}
                    alt={coverAlt}
                    width={400}
                    height={600}
                    className="h-full w-full rounded-[var(--radius-sm)] object-contain drop-shadow-[0_10px_20px_rgba(27,22,24,0.24)] transition-transform duration-200 [@media(hover:hover)]:group-hover:scale-[1.02]"
                  />
                </div>

                <div className="space-y-0.5">
                  <p
                    className={
                      isForest
                        ? "line-clamp-2 font-serif text-sm font-semibold leading-snug text-[var(--color-ink-inverse)] sm:text-base"
                        : "line-clamp-2 font-serif text-sm font-semibold leading-snug text-[var(--color-ink-primary)] sm:text-base"
                    }
                  >
                    {book.title}
                  </p>
                  <p
                    className={
                      isForest
                        ? "truncate text-xs font-medium text-[var(--color-accent-gold-light)]"
                        : "truncate text-xs font-medium text-[var(--color-accent-gold-ink)]"
                    }
                  >
                    {book.author}
                  </p>
                </div>
              </div>

              <span
                className={
                  isForest
                    ? "inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-accent-gold-light)]/50 bg-transparent px-3 py-2 text-xs font-semibold text-[var(--color-accent-gold-light)] transition-colors duration-150 group-hover:bg-[var(--color-brand-primary)] sm:min-h-[44px]"
                    : "inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-brand-primary)]/35 bg-[var(--color-surface-brand-tint)]/80 px-3 py-2 text-xs font-semibold text-[var(--color-brand-primary)] transition-colors duration-150 group-hover:bg-[var(--color-brand-primary)] group-hover:text-[var(--color-ink-inverse)] sm:min-h-[44px]"
                }
              >
                <BookOpen aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>Details</span>
              </span>
            </button>
          );
        })}
      </div>

      <BookDetailSheet
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </>
  );
}
