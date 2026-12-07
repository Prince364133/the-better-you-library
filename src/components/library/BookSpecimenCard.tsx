import Image from "next/image";
import { BookOpen } from "lucide-react";
import type { BookRecord } from "@/types/library";

export interface BookSpecimenCardProps {
  book: BookRecord;
  headingLevel?: "h2" | "h3";
  onInspect?: (book: BookRecord) => void;
}

/**
 * Clean unframed book cover card showing the natural cover image as-is,
 * followed by book title, author name, and a Details button.
 */
export function BookSpecimenCard({
  book,
  headingLevel = "h3",
  onInspect,
}: BookSpecimenCardProps) {
  const HeadingTag = headingLevel;
  const coverSrc = book.coverImageSrc ?? "/images/bundles/iconic-15-real.jpg";
  const coverAlt =
    book.coverImageAlt ?? `${book.title} by ${book.author} book cover`;

  const cardInner = (
    <>
      <div className="min-w-0 w-full space-y-2.5 sm:space-y-3">
        <div className="flex h-[195px] w-full items-center justify-center sm:h-[260px]">
          <Image
            src={coverSrc}
            alt={coverAlt}
            width={400}
            height={600}
            className="h-full w-full rounded-[var(--radius-sm)] object-contain drop-shadow-[0_10px_18px_rgba(27,22,24,0.2)] transition-transform duration-200 [@media(hover:hover)]:group-hover:scale-[1.02]"
          />
        </div>

        <div className="space-y-0.5">
          <HeadingTag className="line-clamp-2 font-serif text-sm font-semibold leading-snug text-[var(--color-ink-primary)] sm:text-base">
            {book.title}
          </HeadingTag>
          <p className="truncate text-xs font-medium text-[var(--color-accent-gold-ink)]">
            {book.author}
          </p>
        </div>
      </div>

      {onInspect ? (
        <div className="mt-3 w-full pt-1">
          <span className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-brand-primary)]/35 bg-[var(--color-surface-brand-tint)]/80 px-3 py-2 text-xs font-semibold text-[var(--color-brand-primary)] transition-[background-color,border-color] duration-150 group-hover:bg-[var(--color-brand-primary)] group-hover:text-[var(--color-ink-inverse)] sm:min-h-[44px]">
            <BookOpen aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            <span>Details</span>
          </span>
        </div>
      ) : null}
    </>
  );

  return (
    <article className="group flex h-full min-w-0 flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-3 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-200 ease-out sm:p-4 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--color-border-control)] [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]">
      {onInspect ? (
        <button
          type="button"
          onClick={() => onInspect(book)}
          className="flex h-full min-w-0 w-full cursor-pointer flex-col justify-between text-left"
        >
          {cardInner}
        </button>
      ) : (
        <div className="flex h-full min-w-0 flex-col justify-between">
          {cardInner}
        </div>
      )}
    </article>
  );
}
