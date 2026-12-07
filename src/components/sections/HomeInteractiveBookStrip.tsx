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
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {books.map((book) => (
          <div
            key={book.id}
            className={
              isForest
                ? "flex flex-col justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--color-accent-gold)]/45 bg-[var(--color-brand-primary-hover)]/60 p-4"
                : "flex flex-col justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/70 p-4"
            }
          >
            <div className="space-y-4">
              <CuratedBookSpecimen
                order={book.order}
                title={book.title}
                author={book.author}
                collection={book.collection}
                categoryLabel={
                  getCategoryById(book.categoryId)?.shortName ?? book.categoryId
                }
                year={book.publicationYear}
                compact
              />
              <div className="space-y-2">
                <RightsBadge book={book} />
                <p
                  className={
                    isForest
                      ? "text-xs leading-relaxed text-[var(--color-ink-inverse-warm)]/85"
                      : "text-xs leading-relaxed text-[var(--color-ink-secondary)]"
                  }
                >
                  {book.editorialSummary}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedBook(book)}
              className={
                isForest
                  ? "inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-accent-gold-light)]/50 bg-transparent px-3 py-2 text-xs font-semibold text-[var(--color-accent-gold-light)] hover:bg-[var(--color-brand-primary)]"
                  : "inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-brand-primary)]/35 bg-[var(--color-surface-brand-tint)]/70 px-3 py-2 text-xs font-semibold text-[var(--color-brand-primary)] hover:bg-[var(--color-surface-brand-tint)]"
              }
            >
              <BookOpen aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>Book Details • EN / हिंदी</span>
            </button>
          </div>
        ))}
      </div>

      <BookDetailSheet
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </>
  );
}
