import { Clock, Compass, FileText } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

/**
 * 100% original sample of the planned 5-part 1-page editorial companion guide format,
 * applied strictly to pre-1931 public-domain candidate "As a Man Thinketh" (1903).
 */
export function GuideSampleSpecimen() {
  return (
    <article
      aria-label="Original editorial companion guide sample sheet"
      className="editorial-card rounded-[var(--radius-xl)] border border-[var(--color-border-control)]/35 bg-[var(--color-surface-card)] p-6 shadow-[var(--shadow-card-hover)] sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-5">
        <div className="space-y-1">
          <Badge tone="gold" icon={<FileText className="h-3.5 w-3.5" />}>
            Original Companion Sheet • Sample Format
          </Badge>
          <h3 className="pt-2 font-serif text-2xl font-semibold text-[var(--color-ink-primary)] sm:text-3xl">
            As a Man Thinketh — Reading Companion
          </h3>
          <p className="text-sm text-[var(--color-ink-secondary)]">
            James Allen (1903 Public-Domain Candidate Edition) • Mindset &amp;
            Personal Growth
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--color-ink-primary)]">
          <Clock aria-hidden="true" className="h-4 w-4 text-[var(--color-brand-primary)]" />
          <span className="tabular-nums">Est. Reading Time: 45–60 min</span>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              01 · What This Book Explores
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-ink-primary)] sm:text-base">
              An enduring early twentieth-century essay arguing that our repeated
              daily thoughts slowly sculpt temperament, work habits, and outward
              conduct. Rather than promoting wishful thinking, Allen emphasizes
              calm moral effort, patience, and self-governance.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              02 · Why Readers Pick It Up
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
              Short enough to finish in a single quiet evening, making it an ideal
              entry point when cluttered productivity advice feels overwhelming
              and you want first-principles clarity.
            </p>
          </div>

          <div className="rounded-[var(--radius-md)] border border-[var(--color-brand-secondary)]/20 bg-[var(--color-surface-brand-tint)] p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-brand-primary)]">
              <Compass aria-hidden="true" className="h-4 w-4" />
              03 · Practical Real-Life Application
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-primary)]">
              After reading Chapter 4 (“Thought and Purpose”), spend ten minutes
              writing one concrete aim for the coming month and the smallest
              daily habit that expresses it.
            </p>
          </div>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-5 sm:p-6 lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
            04 · Five Core Ideas (100% Original Notes)
          </p>
          <ol className="mt-4 space-y-3">
            {[
              "Attention and repeated thought gradually organize everyday character.",
              "Circumstances reveal existing habits rather than creating values from scratch.",
              "Steadiness and composure protect clarity under daily setbacks.",
              "Clear purpose removes wasted distraction and indecisiveness.",
              "Action must walk beside contemplation for real maturity.",
            ].map((idea, index) => (
              <li
                key={idea}
                className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-ink-primary)]"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-primary)] font-mono text-xs font-semibold tabular-nums text-[var(--color-ink-inverse)]">
                  {index + 1}
                </span>
                <span>{idea}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 border-t border-[var(--color-border-subtle)] pt-3 text-xs text-[var(--color-ink-secondary)]">
            Editorial note: Written originally by The Better You Library editorial
            team. No copyrighted excerpts or publisher summaries are used.
          </p>
        </div>
      </div>
    </article>
  );
}

