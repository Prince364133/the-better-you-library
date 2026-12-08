"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { ShoppingBag, X } from "lucide-react";
import { completeLibraryOffer } from "@/data/packages";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { trackMetaEvent } from "@/lib/meta-pixel";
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
 * Provides:
 * 1. Top-layer Checkout Bottom Sheet for the single All-33 Ebooks (₹199) pass.
 * 2. Universal fixed bottom sticky bar on all browsing routes ("All 33 Ebooks • English & Hindi • PDF + EPUB | ₹199").
 */
export function DirectCheckoutProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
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
    trackMetaEvent("InitiateCheckout", {
      content_name: completeLibraryOffer.name,
      content_ids: [completeLibraryOffer.id],
      content_type: "product",
      value: completeLibraryOffer.priceInr,
      currency: completeLibraryOffer.currency,
      num_items: completeLibraryOffer.bookCount,
      language: language ?? preferredLanguage,
    });
  }

  const showUniversalBar = !pathname.startsWith("/checkout");

  return (
    <DirectCheckoutContext.Provider value={{ openCheckout }}>
      {children}

      {showUniversalBar ? (
        <div
          role="region"
          data-sticky-buy-bar
          aria-label="Buy all 33 ebooks bar"
          className="fixed inset-x-0 bottom-0 z-30 m-0 border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-card)]/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(27,22,24,0.12)] backdrop-blur-md sm:px-5 sm:py-3"
        >
          <div className="mx-auto flex max-w-[var(--container-max)] items-center justify-between gap-2 sm:gap-4">
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-[var(--color-ink-secondary)] sm:text-xs">
                <span className="sm:hidden">
                  All 33 Ebooks • EN/हिंदी • PDF+EPUB
                </span>
                <span className="hidden sm:inline">
                  All 33 Ebooks • English &amp; Hindi • PDF + EPUB
                </span>
              </p>
              <div className="flex items-baseline gap-2">
                <p className="font-serif text-lg font-bold leading-tight text-[var(--color-brand-primary)] sm:text-2xl">
                  ₹{completeLibraryOffer.priceInr}
                </p>
                {completeLibraryOffer.originalPriceInr ? (
                  <span className="text-xs font-semibold text-[var(--color-ink-secondary)] line-through sm:text-sm">
                    ₹{completeLibraryOffer.originalPriceInr.toLocaleString("en-IN")}
                  </span>
                ) : null}
              </div>
            </div>

            <button
              type="button"
              onClick={() => openCheckout(preferredLanguage)}
              className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-3 py-2 text-xs font-semibold text-[var(--color-ink-inverse)] shadow-[var(--shadow-card)] transition-colors hover:bg-[var(--color-brand-primary-hover)] sm:min-h-[46px] sm:gap-2 sm:px-5 sm:text-sm"
            >
              <ShoppingBag aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span className="sm:hidden">Buy Now — ₹{completeLibraryOffer.priceInr}</span>
              <span className="hidden sm:inline">Buy All 33 — ₹{completeLibraryOffer.priceInr}</span>
            </button>
          </div>
        </div>
      ) : null}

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
                  180 Pay Checkout • ₹{completeLibraryOffer.priceInr}{" "}
                  {completeLibraryOffer.originalPriceInr ? (
                    <span className="font-semibold text-[var(--color-ink-secondary)] line-through">
                      ₹{completeLibraryOffer.originalPriceInr.toLocaleString("en-IN")}
                    </span>
                  ) : null}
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
        <span>{children ?? `Buy All 33 Ebooks — ₹${completeLibraryOffer.priceInr}`}</span>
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
            180 Pay Checkout • ₹{completeLibraryOffer.priceInr}{" "}
            {completeLibraryOffer.originalPriceInr ? (
              <span className="font-semibold text-[var(--color-ink-secondary)] line-through">
                ₹{completeLibraryOffer.originalPriceInr.toLocaleString("en-IN")}
              </span>
            ) : null}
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
