"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";
import { BrandLogo } from "./BrandLogo";
import { NavLinks } from "../navigation/NavLinks";
import { MobileDrawer } from "./MobileDrawer";
import { ButtonLink } from "../ui/Button";

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerId = "mobile-nav-drawer";

  return (
    <header className="sticky top-0 z-[var(--z-header)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/95 backdrop-blur-sm">
      <Container className="flex min-h-[var(--header-height)] items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-[var(--radius-md)] py-1 pr-2 text-[var(--color-ink-primary)]"
        >
          <BrandLogo compact />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <NavLinks orientation="horizontal" />
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href={siteConfig.headerCta.href} size="sm">
              {siteConfig.headerCta.label}
            </ButtonLink>
          </div>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls={drawerId}
            onClick={() => setDrawerOpen(true)}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-control)] bg-[var(--color-surface-card)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)] lg:hidden"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </Container>

      <MobileDrawer
        id={drawerId}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </header>
  );
}
