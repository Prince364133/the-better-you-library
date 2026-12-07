import { BookOpen, Globe } from "lucide-react";
import { getCategoryById } from "@/data/categories";
import { CuratedBookSpecimen } from "@/components/visuals/CuratedBookSpecimen";
import { RightsBadge } from "./RightsBadge";
import type { BookRecord } from "@/types/library";

export interface BookSpecimenCardProps {
  book: BookRecord;
  headingLevel?: "h2" | "h3";
  onInspect?: (book: BookRecord) => void;
}

export function BookSpecimenCard({
  book,
  headingLevel = "h3",
  onInspect,
}: BookSpecimenCardProps) {
  const category = getCategoryById(book.categoryId);
  const categoryName = category?.shortName ?? book.categoryId;
  const HeadingTag = headingLevel;

  return (
    <article className="editorial-card flex h-full min-w-0 flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-2.5 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-200 ease-out sm:p-4 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--color-border-control)] [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]">
      {onInspect ? (
        <button
          type="button"
          onClick={() => onInspect(book)}
          className="flex h-full min-w-0 w-full cursor-pointer flex-col justify-between text-left"
        >
          <div className="min-w-0 w-full space-y-2.5 sm:space-y-3.5">
            <CuratedBookSpecimen
              order={book.order}
              title={book.title}
              author={book.author}
              collection={book.collection}
              categoryLabel={category?.name ?? categoryName}
              year={book.publicationYear}
              coverImageSrc={book.coverImageSrc}
              coverImageAlt={book.coverImageAlt}
              compact
            />

            <div className="hidden flex-wrap items-center justify-between gap-2 sm:flex">
              <RightsBadge book={book} />
              <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] bg-[var(--color-bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-ink-primary)]">
                <Globe aria-hidden="true" className="h-3 w-3 text-[var(--color-brand-primary)]" />
                <span>EN / हिंदी</span>
              </span>
            </div>

            <div className="space-y-1">
              <HeadingTag className="line-clamp-2 font-serif text-sm font-semibold leading-snug text-[var(--color-ink-primary)] sm:text-base">
                {book.title}
              </HeadingTag>
              <p className="truncate text-[11px] font-medium text-[var(--color-accent-gold-ink)] sm:text-xs">
                {book.author}
              </p>
              <p className="hidden text-xs leading-relaxed text-[var(--color-ink-secondary)] sm:line-clamp-3 sm:block">
                {book.editorialSummary}
              </p>
            </div>
          </div>

          <div className="mt-3 w-full border-t border-[var(--color-border-subtle)] pt-2.5 sm:mt-4 sm:pt-3">
            <span className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--color-brand-primary)]/35 bg-[var(--color-surface-brand-tint)]/75 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--color-brand-primary)] transition-[background-color,border-color] duration-150 sm:min-h-[42px] sm:text-xs">
              <BookOpen aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>View Details</span>
            </span>
          </div>
        </button>
      ) : (
        <div className="min-w-0 space-y-3">
          <CuratedBookSpecimen
            order={book.order}
            title={book.title}
            author={book.author}
            collection={book.collection}
            categoryLabel={category?.name ?? categoryName}
            year={book.publicationYear}
            coverImageSrc={book.coverImageSrc}
            coverImageAlt={book.coverImageAlt}
            compact
          />
          <div className="space-y-1">
            <HeadingTag className="font-serif text-base font-semibold leading-snug text-[var(--color-ink-primary)]">
              {book.title}
            </HeadingTag>
            <p className="text-xs font-medium text-[var(--color-accent-gold-ink)]">
              {book.author}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
