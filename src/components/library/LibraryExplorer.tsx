"use client";

import { useState } from "react";
import { libraryCatalog } from "@/data/books";
import { BookSpecimenCard } from "./BookSpecimenCard";
import { BookDetailSheet } from "./BookDetailSheet";
import type { BookRecord } from "@/types/library";

/**
 * Clean 2-column (mobile) to 4-column (desktop) visual catalog grid.
 * Tapping any book opens BookDetailSheet with language switching and a 3-bundle picker linking to /bundle/[slug].
 */
export function LibraryExplorer() {
  const [activeBook, setActiveBook] = useState<BookRecord | null>(null);

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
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
