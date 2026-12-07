"use client";

import { readingCategories } from "@/data/categories";
import { cn } from "@/lib/cn";
import type { CategoryId } from "@/types/library";

export type CategoryFilterValue = CategoryId | "all";

export interface CategoryPillsProps {
  selected: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
}

export function CategoryPills({ selected, onChange }: CategoryPillsProps) {
  return (
    <div
      role="group"
      aria-label="Filter by reading theme"
      className="flex snap-x snap-proximity gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0"
    >
      <button
        type="button"
        aria-pressed={selected === "all"}
        onClick={() => onChange("all")}
        className={cn(
          "inline-flex min-h-[44px] shrink-0 snap-start cursor-pointer items-center rounded-full border px-4 py-2 text-xs font-semibold transition-[background-color,border-color,color] duration-150 sm:text-sm",
          selected === "all"
            ? "border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)]"
            : "border-[var(--color-border-control)]/50 bg-[var(--color-surface-card)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]",
        )}
      >
        All 6 Themes
      </button>

      {readingCategories.map((category) => {
        const isActive = selected === category.id;
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(category.id)}
            className={cn(
              "inline-flex min-h-[44px] shrink-0 snap-start cursor-pointer items-center rounded-full border px-4 py-2 text-xs font-semibold transition-[background-color,border-color,color] duration-150 sm:text-sm",
              isActive
                ? "border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)]"
                : "border-[var(--color-border-control)]/50 bg-[var(--color-surface-card)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]",
            )}
          >
            {category.shortName}
          </button>
        );
      })}
    </div>
  );
}

