import Image from "next/image";
import type { BookRecord } from "@/types/library";

export interface BookSpecimenCardProps {
  book: BookRecord;
  headingLevel?: "h2" | "h3";
  onInspect?: (book: BookRecord) => void;
}

/**
 * Minimal unframed ebook card displaying the clean cover photo as-is,
 * followed by title and author name. Tapping anywhere opens the ebook details sheet.
 */
export function BookSpecimenCard({
  book,
  headingLevel = "h3",
  onInspect,
}: BookSpecimenCardProps) {
  const HeadingTag = headingLevel;
  const coverSrc =
    book.coverImageSrc ?? "/images/showcase/hero-better-you-library-199.jpg";
  const coverAlt =
    book.coverImageAlt ?? `${book.title} by ${book.author} ebook cover`;

  const cardInner = (
    <div className="min-w-0 w-full space-y-2">
      <div className="flex h-[180px] w-full items-center justify-center sm:h-[205px]">
        <Image
          src={coverSrc}
          alt={coverAlt}
          width={400}
          height={600}
          className="h-full w-full rounded-[var(--radius-sm)] object-contain drop-shadow-[0_10px_18px_rgba(27,22,24,0.2)] transition-transform duration-200 [@media(hover:hover)]:group-hover:scale-[1.03]"
        />
      </div>

      <div className="space-y-0.5 pt-0.5">
        <HeadingTag className="line-clamp-2 font-serif text-sm font-semibold leading-snug text-[var(--color-ink-primary)] sm:text-base">
          {book.title}
        </HeadingTag>
        <p className="truncate text-xs font-medium text-[var(--color-accent-gold-ink)]">
          {book.author}
        </p>
      </div>
    </div>
  );

  return (
    <article className="group flex h-full min-w-0 flex-col rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-2.5 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-200 ease-out sm:p-3 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--color-brand-primary)]/45 [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]">
      {onInspect ? (
        <button
          type="button"
          onClick={() => onInspect(book)}
          className="flex h-full min-w-0 w-full cursor-pointer flex-col text-left"
        >
          {cardInner}
        </button>
      ) : (
        <div className="flex h-full min-w-0 flex-col">{cardInner}</div>
      )}
    </article>
  );
}
