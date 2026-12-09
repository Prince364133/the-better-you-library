"use client";

import { useState } from "react";
import Image from "next/image";
import { BookDetailSheet } from "@/components/library/BookDetailSheet";
import type { BookRecord } from "@/types/library";

/**
 * Clean unframed ebook strip on Home showing cover image, ebook title,
 * and author name. Tapping any card opens BookDetailSheet.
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
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {books.map((book) => {
          const coverSrc =
            book.coverImageSrc ?? "/images/showcase/hero-better-you-library-199.jpg";
          const coverAlt =
            book.coverImageAlt ?? `${book.title} by ${book.author} ebook cover`;

          return (
            <button
              key={book.id}
              type="button"
              onClick={() => setSelectedBook(book)}
              className={
                isForest
                  ? "group flex min-w-0 cursor-pointer flex-col rounded-[var(--radius-lg)] border border-[var(--color-accent-gold)]/45 bg-[var(--color-brand-primary-hover)]/65 p-3 text-left transition-[transform,border-color] duration-150 sm:p-4 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--color-accent-gold-light)]"
                  : "group flex min-w-0 cursor-pointer flex-col rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-3 text-left shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-150 sm:p-4 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--color-brand-primary)]/45 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]"
              }
            >
              <div className="min-w-0 w-full space-y-2">
                <div className="flex h-[180px] w-full items-center justify-center sm:h-[205px]">
                  <Image
                    src={coverSrc}
                    alt={coverAlt}
                    width={400}
                    height={600}
                    className="h-full w-full rounded-[var(--radius-sm)] object-contain drop-shadow-[0_10px_20px_rgba(27,22,24,0.24)] transition-transform duration-200 [@media(hover:hover)]:group-hover:scale-[1.03]"
                  />
                </div>

                <div className="space-y-0.5 pt-0.5">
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
