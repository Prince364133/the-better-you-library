import { BookOpen, ChevronDown, Globe } from "lucide-react";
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
    <article className="editorial-card flex h-full flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-5 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-200 ease-out [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--color-border-control)] [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]">
      <div className="space-y-4">
        <CuratedBookSpecimen
          order={book.order}
          title={book.title}
          author={book.author}
          collection={book.collection}
          categoryLabel={category?.name ?? categoryName}
          year={book.publicationYear}
          compact
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <RightsBadge book={book} />
          <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] bg-[var(--color-bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-primary)]">
            <Globe aria-hidden="true" className="h-3 w-3 text-[var(--color-brand-primary)]" />
            <span>English &amp; Hindi</span>
          </span>
        </div>

        <div className="space-y-1.5">
          <HeadingTag className="font-serif text-lg font-semibold leading-snug text-[var(--color-ink-primary)]">
            {book.title}
          </HeadingTag>
          <p className="text-xs font-medium text-[var(--color-accent-gold-ink)]">
            {category?.name ?? categoryName}
          </p>
          <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            {book.editorialSummary}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3 border-t border-[var(--color-border-subtle)] pt-4">
        {onInspect ? (
          <button
            type="button"
            onClick={() => onInspect(book)}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-brand-primary)]/35 bg-[var(--color-surface-brand-tint)]/75 px-3.5 py-2 text-xs font-semibold text-[var(--color-brand-primary)] transition-[background-color,border-color] duration-150 hover:bg-[var(--color-surface-brand-tint)]"
          >
            <BookOpen aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>View Details &amp; Select Language</span>
          </button>
        ) : null}

        <details className="group rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/70">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2 text-xs font-semibold text-[var(--color-ink-primary)] [&::-webkit-details-marker]:hidden">
            <span>5 Key Themes &amp; Edition Details</span>
            <ChevronDown
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[var(--color-brand-primary)] transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="space-y-3 border-t border-[var(--color-border-subtle)] px-3.5 py-3 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
            <div>
              <p className="font-semibold text-[var(--color-ink-primary)]">
                Five Key Themes:
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                {book.fiveKeyThemes.map((theme) => (
                  <li key={theme}>{theme}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-1 border-t border-[var(--color-border-subtle)] pt-2">
              <p>
                <strong className="text-[var(--color-ink-primary)]">
                  Pages:
                </strong>{" "}
                {book.pagesVerified
                  ? `${book.pagesVerified} pages`
                  : book.pageCountLabel}
              </p>
              <p>
                <strong className="text-[var(--color-ink-primary)]">
                  Edition:
                </strong>{" "}
                {book.edition}
              </p>
              <p>
                <strong className="text-[var(--color-ink-primary)]">
                  India Note:
                </strong>{" "}
                {book.indiaStatusNote}
              </p>
              <p>
                <strong className="text-[var(--color-ink-primary)]">
                  US Note:
                </strong>{" "}
                {book.usStatusNote}
              </p>
            </div>
          </div>
        </details>
      </div>
    </article>
  );
}
