"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import type { CollectionId } from "@/types/library";

export type CollectionFilterValue = CollectionId | "all";

export interface CollectionTabOption {
  value: CollectionFilterValue;
  label: string;
  count: number;
}

export interface CollectionTabsProps {
  tabs: readonly CollectionTabOption[];
  selected: CollectionFilterValue;
  onChange: (value: CollectionFilterValue) => void;
}

export function CollectionTabs({ tabs, selected, onChange }: CollectionTabsProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(index: number, key: string) {
    if (tabs.length === 0) return;

    let nextIndex = -1;
    if (key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (key === "Home") {
      nextIndex = 0;
    } else if (key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== -1) {
      const targetTab = tabs[nextIndex];
      onChange(targetTab.value);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <div
      role="tablist"
      aria-label="Library Collections"
      className="flex gap-1 overflow-x-auto border-b border-[var(--color-border-subtle)] pb-px"
    >
      {tabs.map((tab, index) => {
        const isSelected = tab.value === selected;
        return (
          <button
            key={tab.value}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            role="tab"
            type="button"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(tab.value)}
            onKeyDown={(e) => handleKeyDown(index, e.key)}
            className={cn(
              "inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border-b-[3px] px-4 py-2.5 text-sm font-medium transition-[color,border-color,background-color] duration-150",
              isSelected
                ? "border-[var(--color-brand-primary)] bg-[var(--color-surface-brand-tint)]/60 font-semibold text-[var(--color-brand-primary)]"
                : "border-transparent text-[var(--color-ink-secondary)] hover:bg-[var(--color-bg-subtle)]/70 hover:text-[var(--color-ink-primary)]",
            )}
          >
            <span>{tab.label}</span>
            <span
              className={cn(
                "rounded-[var(--radius-sm)] px-2 py-0.5 font-mono text-xs tabular-nums",
                isSelected
                  ? "bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)]"
                  : "bg-[var(--color-bg-subtle)] text-[var(--color-ink-primary)]",
              )}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

