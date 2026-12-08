import type { BookRecord } from "@/types/library";

/**
 * Runtime configuration needed to decide whether live checkout and digital
 * fulfillment can be safely unlocked.
 */
export interface CheckoutReadinessInput {
  checkoutFlagEnabled: boolean;
  hasPaymentCredentials: boolean;
  hasDeliveryUrl: boolean;
  ownerConfirmedBundleCleared?: boolean;
}

/**
 * Pure predicate enforcing strict dual-jurisdiction (US + India) clearance.
 * Only books explicitly marked `approved` with bundle and both territory
 * permissions may ever be included in a purchasable download package.
 */
export function isTitleApprovedForBundle(book: BookRecord): boolean {
  return (
    book.status === "approved" &&
    book.bundleAllowed === true &&
    book.territories.includes("US") &&
    book.territories.includes("IN")
  );
}

/**
 * Returns only titles cleared for live bundle fulfillment.
 */
export function getApprovedBundleBooks(
  books: readonly BookRecord[],
): BookRecord[] {
  return books.filter(isTitleApprovedForBundle);
}

/**
 * Returns titles that must remain blocked from live download delivery.
 */
export function getUnapprovedBooks(
  books: readonly BookRecord[],
): BookRecord[] {
  return books.filter((book) => !isTitleApprovedForBundle(book));
}

/**
 * Fails closed unless:
 * 1. At least one title passes `isTitleApprovedForBundle` OR the owner explicitly confirmed bundle clearance.
 * 2. Checkout is explicitly enabled (`NEXT_PUBLIC_CHECKOUT_ENABLED=true`).
 * 3. Server payment credentials and verified delivery destination exist.
 */
export function canActivateLiveCheckout(
  books: readonly BookRecord[],
  env: CheckoutReadinessInput,
): boolean {
  const approvedBooks = getApprovedBundleBooks(books);
  const hasClearedCatalog =
    approvedBooks.length > 0 || env.ownerConfirmedBundleCleared === true;
  if (!hasClearedCatalog) {
    return false;
  }

  return (
    env.checkoutFlagEnabled &&
    env.hasPaymentCredentials &&
    env.hasDeliveryUrl
  );
}

/**
 * Human-readable status label ensuring UI never uses color alone to convey rights state.
 */
export function getRightsStatusLabel(book: BookRecord): {
  label: string;
  tone: "success" | "warning" | "error" | "neutral";
  description: string;
} {
  if (isTitleApprovedForBundle(book)) {
    return {
      label: "Cleared & Approved",
      tone: "success",
      description: "Verified for commercial US + India digital bundle distribution.",
    };
  }

  if (book.status === "blocked") {
    return {
      label: "Blocked / Restricted",
      tone: "error",
      description:
        "Excluded from live downloads due to active publisher or territory copyright restrictions.",
    };
  }

  if (book.status === "rights_review") {
    return {
      label:
        book.rightsBasis === "public_domain"
          ? "PD Edition Review"
          : "Licensing Review",
      tone: "warning",
      description:
        book.rightsBasis === "public_domain"
          ? "Public-domain candidate awaiting final clean-edition verification before release."
          : "Shortlisted concept title requiring written commercial licensing or replacement before release.",
    };
  }

  return {
    label: "Draft Concept",
    tone: "neutral",
    description: "Editorial placeholder pending review.",
  };
}
