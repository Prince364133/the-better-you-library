"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { getCategoryById } from "@/data/categories";
import { BookDetailSheet } from "@/components/library/BookDetailSheet";
import { RightsBadge } from "@/components/library/RightsBadge";
import { CuratedBookSpecimen } from "@/components/visuals/CuratedBookSpecimen";
import type { BookRecord } from "@/types/library";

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
        {books.map((book) => (
          <button
            key={book.id}
            type="button"
            onClick={() => setSelectedBook(book)}
            className={
              isForest
                ? "flex min-w-0 cursor-pointer flex-col justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-accent-gold)]/45 bg-[var(--color-brand-primary-hover)]/60 p-2.5 text-left transition-[transform,border-color] duration-150 sm:gap-4 sm:p-4 [@media(hover:hover)]:hover:-translate-y-0.5"
                : "flex min-w-0 cursor-pointer flex-col justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/70 p-2.5 text-left transition-[transform,border-color] duration-150 sm:gap-4 sm:p-4 [@media(hover:hover)]:hover:-translate-y-0.5"
            }
          >
            <div className="min-w-0 w-full space-y-2.5 sm:space-y-4">
              <CuratedBookSpecimen
                order={book.order}
                title={book.title}
                author={book.author}
                collection={book.collection}
                categoryLabel={
                  getCategoryById(book.categoryId)?.shortName ?? book.categoryId
                }
                year={book.publicationYear}
                coverImageSrc={book.coverImageSrc}
                coverImageAlt={book.coverImageAlt}
                compact
              />
              <div className="hidden space-y-2 sm:block">
                <RightsBadge book={book} />
                <p
                  className={
                    isForest
                      ? "line-clamp-3 text-xs leading-relaxed text-[var(--color-ink-inverse-warm)]/85"
                      : "line-clamp-3 text-xs leading-relaxed text-[var(--color-ink-secondary)]"
                  }
                >
                  {book.editorialSummary}
                </p>
              </div>
            </div>

            <span
              className={
                isForest
                  ? "inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-accent-gold-light)]/50 bg-transparent px-2.5 py-2 text-[11px] font-semibold text-[var(--color-accent-gold-light)] hover:bg-[var(--color-brand-primary)] sm:min-h-[44px] sm:text-xs"
                  : "inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-brand-primary)]/35 bg-[var(--color-surface-brand-tint)]/70 px-2.5 py-2 text-[11px] font-semibold text-[var(--color-brand-primary)] hover:bg-[var(--color-surface-brand-tint)] sm:min-h-[44px] sm:text-xs"
              }
            >
              <BookOpen aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>Book Details</span>
            </span>
          </button>
        ))}
      </div>

      <BookDetailSheet
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </>
  );
}
