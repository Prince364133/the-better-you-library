"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ShoppingBag, X } from "lucide-react";
import { completeLibraryOffer } from "@/data/packages";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { BundleCheckoutIntake } from "@/components/checkout/BundleCheckoutIntake";
import type { BookLanguage } from "@/types/library";

interface DirectCheckoutContextValue {
  openCheckout: (language?: BookLanguage) => void;
}

const DirectCheckoutContext =
  createContext<DirectCheckoutContextValue | null>(null);

export function useDirectCheckoutOptional(): DirectCheckoutContextValue | null {
  return useContext(DirectCheckoutContext);
}

/**
 * Provides one clean top-layer Checkout Bottom Sheet for the single All-33 Ebooks (₹799) offer.
 * Any button across Hero, Header, Library, BookDetailSheet, or Thank You access gate opens this form directly.
 */
export function DirectCheckoutProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [preferredLanguage, setPreferredLanguage] =
    useState<BookLanguage>("English");
  const [sessionCounter, setSessionCounter] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function openCheckout(language?: BookLanguage) {
    if (language === "Hindi" || language === "English") {
      setPreferredLanguage(language);
    }
    setSessionCounter((n) => n + 1);
    setIsOpen(true);
  }

  return (
    <DirectCheckoutContext.Provider value={{ openCheckout }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-label="Enter details for 180 Pay checkout"
        onCancel={(e) => {
          e.preventDefault();
          setIsOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setIsOpen(false);
          }
        }}
        className="sheet-dialog fixed inset-0 m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-[var(--radius-xl)] border border-[var(--color-border-control)]/40 bg-[var(--color-surface-card)] p-0 text-[var(--color-ink-primary)] shadow-[var(--shadow-drawer)] backdrop:bg-[#1b1618]/60 sm:m-auto sm:max-h-[88dvh] sm:max-w-lg sm:rounded-[var(--radius-xl)]"
      >
        {isOpen ? (
          <div className="flex max-h-[92dvh] flex-col sm:max-h-[88dvh]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
                  180 Pay Checkout • ₹{completeLibraryOffer.priceInr}
                </p>
                <h2 className="truncate font-serif text-lg font-semibold text-[var(--color-ink-primary)]">
                  {completeLibraryOffer.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close checkout form"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-control)]/50 bg-[var(--color-surface-card)] text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
              <BundleCheckoutIntake
                key={`checkout-${sessionCounter}-${preferredLanguage}`}
                bundle={completeLibraryOffer}
                initialLanguage={preferredLanguage}
                liveCheckoutEnabled={siteConfig.checkoutEnvFlagEnabled}
                compact
                submitLabel={`Pay ₹${completeLibraryOffer.priceInr} with 180 Pay`}
                onBeforeLaunchPayment={() => setIsOpen(false)}
              />
            </div>
          </div>
        ) : null}
      </dialog>
    </DirectCheckoutContext.Provider>
  );
}

export interface BuyAllCheckoutButtonProps {
  variant?: "primary" | "gold" | "secondary";
  size?: "sm" | "md" | "lg";
  preferredLanguage?: BookLanguage;
  fullWidth?: boolean;
  className?: string;
  children?: ReactNode;
}

const variantClasses = {
  primary:
    "bg-[var(--color-brand-primary)] text-[var(--color-ink-inverse)] hover:bg-[var(--color-brand-primary-hover)] shadow-[var(--shadow-card)]",
  gold: "bg-[var(--color-accent-gold-light)] text-[var(--color-ink-primary)] hover:bg-white shadow-[var(--shadow-card)]",
  secondary:
    "border border-[var(--color-brand-primary)]/40 bg-[var(--color-surface-card)] text-[var(--color-brand-primary)] hover:bg-[var(--color-surface-brand-tint)]",
} as const;

const sizeClasses = {
  sm: "min-h-[40px] px-2.5 py-1.5 text-xs sm:min-h-[44px] sm:px-4 sm:text-sm",
  md: "min-h-[46px] px-4 py-2.5 text-sm sm:px-5",
  lg: "min-h-[48px] px-5 py-3 text-sm sm:min-h-[50px] sm:px-6 sm:text-base",
} as const;

export function BuyAllCheckoutButton({
  variant = "primary",
  size = "md",
  preferredLanguage = "English",
  fullWidth = false,
  className,
  children,
}: BuyAllCheckoutButtonProps) {
  const ctx = useDirectCheckoutOptional();
  const [fallbackOpen, setFallbackOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (ctx) {
            ctx.openCheckout(preferredLanguage);
          } else {
            setFallbackOpen(true);
          }
        }}
        className={cn(
          "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-md)] text-center font-semibold transition-[background-color,color,box-shadow] duration-150 sm:gap-2",
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && "w-full",
          className,
        )}
      >
        <ShoppingBag aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span>{children ?? "Buy All 33 Ebooks — ₹799"}</span>
      </button>

      {!ctx && fallbackOpen ? (
        <StandaloneFallbackCheckoutDialog
          preferredLanguage={preferredLanguage}
          onClose={() => setFallbackOpen(false)}
        />
      ) : null}
    </>
  );
}

function StandaloneFallbackCheckoutDialog({
  preferredLanguage,
  onClose,
}: {
  preferredLanguage: BookLanguage;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label="Enter details for 180 Pay checkout"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="sheet-dialog fixed inset-0 m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-[var(--radius-xl)] border border-[var(--color-border-control)]/40 bg-[var(--color-surface-card)] p-0 text-[var(--color-ink-primary)] shadow-[var(--shadow-drawer)] backdrop:bg-[#1b1618]/60 sm:m-auto sm:max-h-[88dvh] sm:max-w-lg sm:rounded-[var(--radius-xl)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
            180 Pay Checkout • ₹{completeLibraryOffer.priceInr}
          </p>
          <h2 className="truncate font-serif text-lg font-semibold text-[var(--color-ink-primary)]">
            {completeLibraryOffer.name}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close checkout form"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-control)]/50 bg-[var(--color-surface-card)] text-[var(--color-ink-primary)]"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
      <div className="overflow-y-auto p-4 sm:p-5">
        <BundleCheckoutIntake
          bundle={completeLibraryOffer}
          initialLanguage={preferredLanguage}
          liveCheckoutEnabled={siteConfig.checkoutEnvFlagEnabled}
          compact
          submitLabel={`Pay ₹${completeLibraryOffer.priceInr} with 180 Pay`}
          onBeforeLaunchPayment={onClose}
        />
      </div>
    </dialog>
  );
}
