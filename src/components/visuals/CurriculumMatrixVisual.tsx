import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readingCategories } from "@/data/categories";

/**
 * Editorial 6-Pillar Curriculum Matrix displaying balanced theme structure (5+5+5+5+5+4 = 29).
 */
export function CurriculumMatrixVisual() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {readingCategories.map((category) => (
        <Link
          key={category.id}
          href={`/library?category=${category.id}`}
          className="editorial-card group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-200 ease-out [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--color-brand-primary)] [@media(hover:hover)]:hover:shadow-[var(--shadow-card-hover)]"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold tabular-nums text-[var(--color-accent-gold-ink)]">
                PILLAR 0{category.order}
              </span>
              <span className="rounded-[var(--radius-sm)] bg-[var(--color-surface-brand-tint)] px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-[var(--color-brand-primary)]">
                {category.targetBookCount} Titles
              </span>
            </div>

            <h3 className="font-serif text-xl font-semibold text-[var(--color-ink-primary)]">
              {category.name}
            </h3>

            <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              {category.description}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-subtle)] pt-4">
            <div className="flex flex-wrap gap-1.5">
              {category.topics.slice(0, 3).map((topic) => (
                <span
                  key={topic}
                  className="rounded-[var(--radius-sm)] bg-[var(--color-bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-ink-primary)]"
                >
                  {topic}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-brand-primary)] group-hover:underline">
              Filter
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

