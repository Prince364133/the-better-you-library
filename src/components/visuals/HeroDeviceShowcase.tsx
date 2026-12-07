import { BookOpen, Layers } from "lucide-react";

/**
 * Pure SSR/HTML-SVG multi-device preview for the Home Hero.
 * Zero external network calls and fixed intrinsic layout to keep LCP fast and CLS = 0.
 */
export function HeroDeviceShowcase() {
  return (
    <div
      aria-label="Preview of The Better You Library formatted for tablet and phone reading"
      className="relative mx-auto w-full max-w-[540px]"
    >
      {/* Main Tablet Reader Frame */}
      <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-control)]/40 bg-[var(--color-surface-card)] p-4 shadow-[var(--shadow-card-hover)] sm:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
            <BookOpen aria-hidden="true" className="h-4 w-4 text-[var(--color-brand-primary)]" />
            <span>Reader Index • EPUB + PDF</span>
          </div>
          <span className="rounded-[var(--radius-sm)] bg-[var(--color-surface-brand-tint)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--color-brand-primary)]">
            6 Themes
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              Collection 01
            </p>
            <p className="mt-1 font-serif text-base font-semibold text-[var(--color-ink-primary)]">
              The Iconic 15
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
              Foundational habits, wealth mindset, discipline, and daily growth classics.
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-[var(--color-brand-secondary)] bg-[var(--color-brand-primary)] p-3.5 text-[var(--color-ink-inverse-warm)]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent-gold-light)]">
              Collection 02
            </p>
            <p className="mt-1 font-serif text-base font-semibold text-[var(--color-ink-inverse)]">
              The Hidden Shelf
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-inverse-warm)]/90">
              Overlooked classics, Stoic notebooks, and deeper human insight.
            </p>
          </div>
        </div>

        {/* Bottom 6-Pillar Preview Strip inside Tablet */}
        <div className="mt-4 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/70 p-3.5">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[var(--color-ink-primary)]">
            <span className="inline-flex items-center gap-1.5">
              <Layers aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-brand-primary)]" />
              Structured Curriculum Breakdown
            </span>
            <span className="font-mono text-[11px] text-[var(--color-ink-secondary)]">
              29 Slots
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-[11px] font-medium text-[var(--color-ink-primary)]">
            <span className="rounded-[var(--radius-sm)] bg-[var(--color-surface-card)] px-2 py-1 text-center">
              Mindset (5)
            </span>
            <span className="rounded-[var(--radius-sm)] bg-[var(--color-surface-card)] px-2 py-1 text-center">
              Focus (5)
            </span>
            <span className="rounded-[var(--radius-sm)] bg-[var(--color-surface-card)] px-2 py-1 text-center">
              Money (5)
            </span>
            <span className="rounded-[var(--radius-sm)] bg-[var(--color-surface-card)] px-2 py-1 text-center">
              Social (5)
            </span>
            <span className="rounded-[var(--radius-sm)] bg-[var(--color-surface-card)] px-2 py-1 text-center">
              Career (5)
            </span>
            <span className="rounded-[var(--radius-sm)] bg-[var(--color-surface-card)] px-2 py-1 text-center">
              Wellbeing (4)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

