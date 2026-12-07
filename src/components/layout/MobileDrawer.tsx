"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "./BrandLogo";
import { NavLinks } from "../navigation/NavLinks";
import { ButtonLink } from "../ui/Button";

export interface MobileDrawerProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Accessible native modal <dialog> navigation drawer:
 * - Browser natively manages top-layer stacking, inert background, Escape dismiss,
 *   and focus restoration when closed.
 * - Clicking outside the sheet (backdrop) closes the drawer.
 */
export function MobileDrawer({ id, isOpen, onClose }: MobileDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      id={id}
      aria-label="Mobile navigation"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="fixed inset-0 m-0 ml-auto h-[100dvh] max-h-none w-[min(22rem,88dvw)] max-w-none border-l border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-0 text-[var(--color-ink-primary)] shadow-[var(--shadow-drawer)] backdrop:bg-[#1b1618]/55"
    >
      <div className="flex h-full flex-col justify-between overflow-y-auto overscroll-contain p-5">
        <div>
          <div className="mb-6 flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-4">
            <BrandLogo compact />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile primary">
            <NavLinks orientation="vertical" onNavigate={onClose} />
          </nav>
        </div>

        <div className="mt-8 space-y-3 border-t border-[var(--color-border-subtle)] pt-5">
          <ButtonLink
            href={siteConfig.headerCta.href}
            fullWidth
            onClick={onClose}
          >
            {siteConfig.headerCta.label}
          </ButtonLink>
          <p className="text-center text-xs text-[var(--color-ink-secondary)]">
            {siteConfig.tagline}
          </p>
        </div>
      </div>
    </dialog>
  );
}
