"use client";

import { useState } from "react";
import { BookDetailSheet } from "@/components/library/BookDetailSheet";
import { BookSpecimenCard } from "@/components/library/BookSpecimenCard";
import type { BookRecord } from "@/types/library";

export function BundleBooksRoster({
  books,
}: {
  books: readonly BookRecord[];
}) {
  const [selectedBook, setSelectedBook] = useState<BookRecord | null>(null);

  return (
    <div className="space-y-4">
      <div className="grid gap-5 sm:grid-cols-2">
        {books.map((book) => (
          <BookSpecimenCard
            key={book.id}
            book={book}
            headingLevel="h3"
            onInspect={setSelectedBook}
          />
        ))}
      </div>

      <BookDetailSheet
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </div>
  );
}
