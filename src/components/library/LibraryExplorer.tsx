"use client";

import { useState, useTransition } from "react";
import { RotateCcw, Search } from "lucide-react";
import { filterBooks, getCollectionCounts, libraryCatalog } from "@/data/books";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/FormControls";
import { Alert } from "@/components/ui/Alert";
import { BookSpecimenCard } from "./BookSpecimenCard";
import { BookDetailSheet } from "./BookDetailSheet";
import { CategoryPills, type CategoryFilterValue } from "./CategoryPills";
import { CollectionTabs, type CollectionFilterValue } from "./CollectionTabs";
import type { BookRecord, CategoryId, CollectionId } from "@/types/library";

type RightsFilterValue = "all" | "pd-candidates" | "approved-only" | "review-needed";

const VALID_COLLECTIONS = new Set<CollectionId>([
  "iconic-15",
  "hidden-shelf",
  "pd-candidate",
]);

const VALID_CATEGORIES = new Set<CategoryId>([
  "mindset-growth",
  "productivity-discipline",
  "money-finance",
  "relationships-communication",
  "career-success",
  "mindfulness-wellbeing",
]);

const VALID_RIGHTS = new Set<RightsFilterValue>([
  "all",
  "pd-candidates",
  "approved-only",
  "review-needed",
]);

function parseInitialCollection(param: string | null): CollectionFilterValue {
  return param && VALID_COLLECTIONS.has(param as CollectionId)
    ? (param as CollectionId)
    : "all";
}

function parseInitialCategory(param: string | null): CategoryFilterValue {
  return param && VALID_CATEGORIES.has(param as CategoryId)
    ? (param as CategoryId)
    : "all";
}

function parseInitialRights(param: string | null): RightsFilterValue {
  return param && VALID_RIGHTS.has(param as RightsFilterValue)
    ? (param as RightsFilterValue)
    : "all";
}

export interface LibraryExplorerProps {
  initialCollectionParam?: string | null;
  initialCategoryParam?: string | null;
  initialRightsParam?: string | null;
  initialQueryParam?: string | null;
}

export function LibraryExplorer({
  initialCollectionParam = null,
  initialCategoryParam = null,
  initialRightsParam = null,
  initialQueryParam = null,
}: LibraryExplorerProps = {}) {
  const [, startTransition] = useTransition();

  const [collection, setCollection] = useState<CollectionFilterValue>(() =>
    parseInitialCollection(initialCollectionParam),
  );
  const [category, setCategory] = useState<CategoryFilterValue>(() =>
    parseInitialCategory(initialCategoryParam),
  );
  const [rightsFilter, setRightsFilter] = useState<RightsFilterValue>(() =>
    parseInitialRights(initialRightsParam),
  );
  const [query, setQuery] = useState<string>(
    () => initialQueryParam ?? "",
  );
  const [activeBook, setActiveBook] = useState<BookRecord | null>(null);

  function syncUrlParams(next: {
    collection: CollectionFilterValue;
    category: CategoryFilterValue;
    rightsFilter: RightsFilterValue;
    query: string;
  }) {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (next.collection !== "all") params.set("collection", next.collection);
    if (next.category !== "all") params.set("category", next.category);
    if (next.rightsFilter !== "all") params.set("rights", next.rightsFilter);
    if (next.query.trim()) params.set("q", next.query.trim());

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }

  function handleCollectionChange(nextCollection: CollectionFilterValue) {
    startTransition(() => {
      setCollection(nextCollection);
      syncUrlParams({ collection: nextCollection, category, rightsFilter, query });
    });
  }

  function handleCategoryChange(nextCategory: CategoryFilterValue) {
    startTransition(() => {
      setCategory(nextCategory);
      syncUrlParams({ collection, category: nextCategory, rightsFilter, query });
    });
  }

  function handleRightsChange(nextRights: RightsFilterValue) {
    startTransition(() => {
      setRightsFilter(nextRights);
      syncUrlParams({ collection, category, rightsFilter: nextRights, query });
    });
  }

  function handleQueryChange(nextQuery: string) {
    startTransition(() => {
      setQuery(nextQuery);
      syncUrlParams({ collection, category, rightsFilter, query: nextQuery });
    });
  }

  function handleResetFilters() {
    startTransition(() => {
      setCollection("all");
      setCategory("all");
      setRightsFilter("all");
      setQuery("");
      syncUrlParams({
        collection: "all",
        category: "all",
        rightsFilter: "all",
        query: "",
      });
    });
  }

  const counts = getCollectionCounts(libraryCatalog);
  const filteredBooks = filterBooks(libraryCatalog, {
    collection,
    category,
    rightsFilter,
    query,
  });

  const hasActiveFilters =
    collection !== "all" ||
    category !== "all" ||
    rightsFilter !== "all" ||
    query.trim().length > 0;

  return (
    <div className="space-y-8">
      <div className="space-y-5 rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-5 shadow-[var(--shadow-card)] sm:p-6">
        <CollectionTabs
          selected={collection}
          onChange={handleCollectionChange}
          tabs={[
            { value: "all", label: "All Catalog Records", count: libraryCatalog.length },
            { value: "iconic-15", label: "The Iconic 15", count: counts.iconic15 },
            { value: "hidden-shelf", label: "The Hidden Shelf", count: counts.hiddenShelf },
            {
              value: "pd-candidate",
              label: "PD Backup Pool",
              count: libraryCatalog.length - counts.totalShortlist,
            },
          ]}
        />

        <div
          role="search"
          aria-label="Search and filter library titles"
          className="grid gap-4 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-6">
            <Input
              id="library-search"
              type="search"
              label="Search titles, authors, or takeaways"
              placeholder="e.g. Marcus Aurelius, focus, finance…"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
            />
          </div>

          <div className="md:col-span-4">
            <Select
              id="library-rights-filter"
              label="Rights clearance filter"
              value={rightsFilter}
              onChange={(e) =>
                handleRightsChange(e.target.value as RightsFilterValue)
              }
              options={[
                { value: "all", label: `All Statuses (${libraryCatalog.length})` },
                {
                  value: "pd-candidates",
                  label: `Public-Domain Candidates (${counts.pdCandidates})`,
                },
                {
                  value: "review-needed",
                  label: `Rights Review / Restricted (${libraryCatalog.length - counts.approved})`,
                },
                {
                  value: "approved-only",
                  label: `Cleared & Approved (${counts.approved})`,
                },
              ]}
            />
          </div>

          <div className="md:col-span-2">
            <Button
              variant="secondary"
              fullWidth
              disabled={!hasActiveFilters}
              onClick={handleResetFilters}
            >
              <RotateCcw aria-hidden="true" className="h-4 w-4" />
              <span>Reset</span>
            </Button>
          </div>
        </div>

        <CategoryPills selected={category} onChange={handleCategoryChange} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p
          aria-live="polite"
          className="text-sm font-medium text-[var(--color-ink-secondary)]"
        >
          Showing{" "}
          <strong className="font-mono tabular-nums text-[var(--color-ink-primary)]">
            {filteredBooks.length}
          </strong>{" "}
          of {libraryCatalog.length} titles ({counts.totalShortlist} shortlist +{" "}
          {libraryCatalog.length - counts.totalShortlist} public-domain backups)
        </p>

        <span className="text-xs text-[var(--color-ink-secondary)]">
          Pre-launch transparency mode: {counts.approved} cleared downloads live
        </span>
      </div>

      {filteredBooks.length === 0 ? (
        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-8 text-center shadow-[var(--shadow-card)] sm:p-12">
          <Search
            aria-hidden="true"
            className="mx-auto h-8 w-8 text-[var(--color-brand-primary)]"
          />
          <h2 className="mt-4 font-serif text-2xl font-semibold text-[var(--color-ink-primary)]">
            No titles match your current filters.
          </h2>
          <p className="mx-auto mt-2 max-w-[46ch] text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            {rightsFilter === "approved-only"
              ? "Zero catalog titles have final dual-jurisdiction distribution sign-off yet. Switch back to All Statuses or Public-Domain Candidates to inspect active reviews."
              : "Try clearing your search query or switching to All Collections and All 6 Themes."}
          </p>
          <div className="mt-6">
            <Button onClick={handleResetFilters}>Reset All Filters</Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => (
            <BookSpecimenCard
              key={book.id}
              book={book}
              headingLevel="h2"
              onInspect={setActiveBook}
            />
          ))}
        </div>
      )}

      <BookDetailSheet
        book={activeBook}
        onClose={() => setActiveBook(null)}
      />

      <Alert tone="info" title="Curated Library & Language Note">
        Every catalog book supports selecting an <strong>English</strong> or{" "}
        <strong>Hindi</strong> edition preference inside its details sheet or
        bundle checkout. Licensed download files unlock only once final edition
        verification and 180 Pay activation finish.
      </Alert>
    </div>
  );
}
