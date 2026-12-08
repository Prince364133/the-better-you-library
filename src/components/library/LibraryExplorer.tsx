"use client";

import { useState } from "react";
import { libraryCatalog } from "@/data/books";
import { BookSpecimenCard } from "./BookSpecimenCard";
import { BookDetailSheet } from "./BookDetailSheet";
import type { BookRecord } from "@/types/library";

/**
 * Clean 2-column (mobile), 3-column (tablet), 6-column (desktop) ebook catalog grid.
 * Tapping any ebook opens BookDetailSheet -> clicking Buy directly opens ₹199 Checkout Bottom Sheet.
 */
export function LibraryExplorer() {
  const [activeBook, setActiveBook] = useState<BookRecord | null>(null);

  return (
    <div>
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
  );
}
