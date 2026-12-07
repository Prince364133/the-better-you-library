import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionSurface = "canvas" | "subtle" | "card" | "forest";

const surfaceStyles: Record<SectionSurface, string> = {
  canvas: "bg-[var(--color-bg-canvas)] text-[var(--color-ink-primary)]",
  subtle: "bg-[var(--color-bg-subtle)] text-[var(--color-ink-primary)]",
  card: "bg-[var(--color-surface-card)] text-[var(--color-ink-primary)]",
  forest: "bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse-warm)]",
};

export interface SectionWrapperProps {
  id?: string;
  surface?: SectionSurface;
  spacing?: "compact" | "default" | "spacious";
  ariaLabelledBy?: string;
  children: ReactNode;
  className?: string;
}

const spacingStyles = {
  compact: "py-10 sm:py-14",
  default: "py-14 sm:py-20",
  spacious: "py-16 sm:py-24 lg:py-28",
};

export function SectionWrapper({
  id,
  surface = "canvas",
  spacing = "default",
  ariaLabelledBy,
  children,
  className,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(surfaceStyles[surface], spacingStyles[spacing], className)}
    >
      {children}
    </section>
  );
}
