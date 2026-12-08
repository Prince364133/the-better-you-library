import Link from "next/link";
import { Container } from "./Container";
import { BrandLogo } from "./BrandLogo";
import { NavLinks } from "../navigation/NavLinks";
import { BuyAllCheckoutButton } from "../checkout/DirectCheckoutProvider";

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

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <nav aria-label="Primary" className="shrink-0">
            <NavLinks orientation="horizontal" />
          </nav>
          <BuyAllCheckoutButton size="sm">
            <span className="sm:hidden">Buy ₹199</span>
            <span className="hidden sm:inline">Buy All 33 — ₹199</span>
          </BuyAllCheckoutButton>
        </div>
      </Container>
    </header>
  );
}
