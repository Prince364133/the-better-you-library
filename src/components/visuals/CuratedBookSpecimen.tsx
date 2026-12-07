import Image from "next/image";
import { cn } from "@/lib/cn";
import type { CollectionId } from "@/types/library";

export interface CuratedBookSpecimenProps {
  order: number;
  title: string;
  author: string;
  collection: CollectionId;
  categoryLabel: string;
  year?: number | null;
  coverImageSrc?: string;
  coverImageAlt?: string;
  compact?: boolean;
  className?: string;
}

const collectionLabelMap: Record<CollectionId, string> = {
  "iconic-15": "Collection 01 • Iconic",
  "hidden-shelf": "Collection 02 • Hidden Shelf",
  "pd-candidate": "PD Backup Candidate",
};

/**
 * Framed editorial book presentation displaying the user-provided book cover
 * uncropped (`object-contain`) inside an archival spine-accented mat.
 */
export function CuratedBookSpecimen({
  order,
  title,
  author,
  collection,
  categoryLabel,
  year,
  coverImageSrc,
  coverImageAlt,
  compact = false,
  className,
}: CuratedBookSpecimenProps) {
  const isHiddenShelf = collection === "hidden-shelf";
  const isPdBackup = collection === "pd-candidate";
  const formattedIndex = String(order).padStart(2, "0");

  return (
    <div
      className={cn(
        "relative flex w-full min-w-0 overflow-hidden rounded-[var(--radius-md)] border",
        compact ? "min-h-[250px] sm:min-h-[320px]" : "w-full",
        isHiddenShelf
          ? "border-[var(--color-accent-gold)]/55 bg-[var(--color-ink-primary)] text-[var(--color-ink-inverse-warm)]"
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
          "w-2.5 shrink-0",
          isHiddenShelf || isPdBackup
            ? "bg-[var(--color-brand-secondary)]"
            : "bg-[var(--color-brand-primary)]",
        )}
      />

      <div className="flex min-w-0 flex-1 flex-col justify-between p-2.5 sm:p-4">
        <div className="flex items-center justify-between gap-1.5 border-b pb-1.5 border-current/15 sm:pb-2">
          <span
            className={cn(
              "truncate text-[9px] font-bold uppercase tracking-wider sm:text-[10px]",
              isHiddenShelf
                ? "text-[var(--color-accent-gold-light)]"
                : "text-[var(--color-accent-gold-ink)]",
            )}
          >
            {collectionLabelMap[collection]}
          </span>
          <span className="shrink-0 font-mono text-[10px] font-semibold tabular-nums opacity-85 sm:text-[11px]">
            No. {formattedIndex}
          </span>
        </div>

        {coverImageSrc ? (
          <div
            className={cn(
              "my-1.5 flex w-full min-w-0 items-center justify-center rounded-[var(--radius-sm)] p-1 sm:my-2 sm:p-1.5",
              compact ? "h-[178px] sm:h-[268px]" : "h-[265px] sm:h-[310px]",
              isHiddenShelf
                ? "bg-[#120809]/65"
                : "bg-[var(--color-bg-subtle)]/75",
            )}
          >
            <Image
              src={coverImageSrc}
              alt={coverImageAlt ?? `${title} by ${author} book cover`}
              width={420}
              height={620}
              className="h-full w-full object-contain drop-shadow-[0_10px_20px_rgba(27,22,24,0.3)]"
            />
          </div>
        ) : (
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
        )}

        <div className="space-y-0.5 border-t pt-2 border-current/15">
          {coverImageSrc ? (
            <p
              className={cn(
                "truncate font-serif text-sm font-semibold leading-tight",
                isHiddenShelf
                  ? "text-[var(--color-ink-inverse)]"
                  : "text-[var(--color-ink-primary)]",
              )}
            >
              {title}
            </p>
          ) : null}
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium">
            <span className="truncate opacity-85">
              {coverImageSrc ? author : categoryLabel}
            </span>
            {year ? (
              <span className="shrink-0 font-mono tabular-nums opacity-80">
                {year}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
