import { cn } from "@/lib/cn";
import type { CollectionId } from "@/types/library";

export interface CuratedBookSpecimenProps {
  order: number;
  title: string;
  author: string;
  collection: CollectionId;
  categoryLabel: string;
  year?: number | null;
  compact?: boolean;
  className?: string;
}

const collectionLabelMap: Record<CollectionId, string> = {
  "iconic-15": "Collection 01 • Iconic",
  "hidden-shelf": "Collection 02 • Hidden Shelf",
  "pd-candidate": "PD Backup Candidate",
};

/**
 * 100% original archival book specimen frame.
 * Intentionally avoids scraped or mimicked commercial publisher book covers.
 */
export function CuratedBookSpecimen({
  order,
  title,
  author,
  collection,
  categoryLabel,
  year,
  compact = false,
  className,
}: CuratedBookSpecimenProps) {
  const isHiddenShelf = collection === "hidden-shelf";
  const isPdBackup = collection === "pd-candidate";
  const formattedIndex = String(order).padStart(2, "0");

  return (
    <div
      className={cn(
        "relative flex overflow-hidden rounded-[var(--radius-md)] border",
        compact ? "min-h-[168px]" : "aspect-[3/4] w-full max-w-[240px]",
        isHiddenShelf
          ? "border-[var(--color-accent-gold)]/60 bg-[var(--color-ink-primary)] text-[var(--color-ink-inverse-warm)]"
          : isPdBackup
            ? "border-[var(--color-border-control)]/40 bg-[var(--color-bg-subtle)] text-[var(--color-ink-primary)]"
            : "border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] text-[var(--color-ink-primary)]",
        className,
      )}
    >
      {/* Architectural Left Cloth Spine */}
      <div
        aria-hidden="true"
        className={cn(
          "w-3 shrink-0",
          isHiddenShelf
            ? "bg-[var(--color-brand-secondary)]"
            : isPdBackup
              ? "bg-[var(--color-brand-secondary)]"
              : "bg-[var(--color-brand-primary)]",
        )}
      />

      <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 border-b pb-2.5 border-current/15">
          <span
            className={cn(
              "text-[11px] font-bold uppercase tracking-wider",
              isHiddenShelf
                ? "text-[var(--color-accent-gold-light)]"
                : "text-[var(--color-accent-gold-ink)]",
            )}
          >
            {collectionLabelMap[collection]}
          </span>
          <span className="font-mono text-xs font-semibold tabular-nums opacity-85">
            No. {formattedIndex}
          </span>
        </div>

        <div className="my-auto py-3">
          <p
            className={cn(
              "font-serif font-semibold leading-snug tracking-tight text-balance",
              compact ? "text-lg sm:text-xl" : "text-xl",
              isHiddenShelf
                ? "text-[var(--color-ink-inverse)]"
                : "text-[var(--color-ink-primary)]",
            )}
          >
            {title}
          </p>
          <p
            className={cn(
              "mt-1.5 text-xs sm:text-sm",
              isHiddenShelf
                ? "text-[var(--color-ink-inverse-warm)]/85"
                : "text-[var(--color-ink-secondary)]",
            )}
          >
            {author}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 border-t pt-2.5 border-current/15 text-[11px] font-medium">
          <span className="truncate">{categoryLabel}</span>
          {year ? (
            <span className="font-mono tabular-nums opacity-80">{year}</span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

