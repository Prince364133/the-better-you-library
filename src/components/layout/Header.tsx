import Link from "next/link";
import { Container } from "./Container";
import { BrandLogo } from "./BrandLogo";
import { NavLinks } from "../navigation/NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-[var(--z-header)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/95 backdrop-blur-sm">
      <Container className="flex min-h-[var(--header-height)] items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-[var(--radius-md)] py-1 pr-1 text-[var(--color-ink-primary)]"
        >
          <BrandLogo compact />
        </Link>

        <nav aria-label="Primary" className="shrink-0">
          <NavLinks orientation="horizontal" />
        </nav>
      </Container>
    </header>
  );
}
