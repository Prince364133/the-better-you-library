import { describe, expect, it } from "vitest";
import { libraryCatalog } from "@/data/books";
import {
  canActivateLiveCheckout,
  getApprovedBundleBooks,
  getRightsStatusLabel,
  getUnapprovedBooks,
  isTitleApprovedForBundle,
} from "@/lib/rights-guard";
import type { BookRecord } from "@/types/library";

function createTestBook(overrides: Partial<BookRecord> = {}): BookRecord {
  return {
    id: "test-book-1",
    slug: "test-book-1",
    order: 99,
    title: "Test Verified Classic",
    author: "A. Classic Author",
    collection: "pd-candidate",
    categoryId: "mindset-growth",
    edition: "1920 Public Domain Edition",
    publicationYear: 1920,
    authorDeathYear: 1940,
    territories: ["US", "IN"],
    rightsBasis: "public_domain",
    usStatusNote: "Published before 1931 (public domain in US).",
    indiaStatusNote: "Author died >60 years ago (public domain in India).",
    licenceEvidence: "Verified clean scan and dual-jurisdiction checklist.",
    formatsAllowed: ["PDF", "EPUB"],
    bundleAllowed: true,
    coverRights: "original_specimen",
    marketingExcerptRights: "original_commentary_only",
    editorialSummary: "Original editorial commentary for test coverage.",
    fiveKeyThemes: [
      "Theme one",
      "Theme two",
      "Theme three",
      "Theme four",
      "Theme five",
    ],
    reviewedBy: "Owner",
    reviewedAt: "2026-12-07",
    status: "approved",
    editorialTag: "Classic Public-Domain Candidate",
    supportedLanguages: ["English", "Hindi"],
    pagesVerified: null,
    pageCountLabel: "English & Hindi editions pending file upload",
    ...overrides,
  };
}

describe("rights-guard compliance checks", () => {
  it("fails closed across the current unapproved library catalog", () => {
    for (const book of libraryCatalog) {
      expect(isTitleApprovedForBundle(book)).toBe(false);
    }

    expect(getApprovedBundleBooks(libraryCatalog)).toHaveLength(0);
    expect(getUnapprovedBooks(libraryCatalog)).toHaveLength(libraryCatalog.length);
  });

  it("requires approved status, bundleAllowed=true, AND both US + IN territories", () => {
    const fullyCleared = createTestBook();
    const missingIndia = createTestBook({ id: "us-only", territories: ["US"] });
    const missingUs = createTestBook({ id: "in-only", territories: ["IN"] });
    const bundleDisallowed = createTestBook({
      id: "bundle-false",
      bundleAllowed: false,
    });
    const stillInReview = createTestBook({
      id: "in-review",
      status: "rights_review",
    });
    const blockedBook = createTestBook({
      id: "blocked",
      status: "blocked",
    });

    expect(isTitleApprovedForBundle(fullyCleared)).toBe(true);
    expect(isTitleApprovedForBundle(missingIndia)).toBe(false);
    expect(isTitleApprovedForBundle(missingUs)).toBe(false);
    expect(isTitleApprovedForBundle(bundleDisallowed)).toBe(false);
    expect(isTitleApprovedForBundle(stillInReview)).toBe(false);
    expect(isTitleApprovedForBundle(blockedBook)).toBe(false);

    const mixed = [
      fullyCleared,
      missingIndia,
      missingUs,
      bundleDisallowed,
      stillInReview,
      blockedBook,
    ];
    expect(getApprovedBundleBooks(mixed)).toEqual([fullyCleared]);
    expect(getUnapprovedBooks(mixed)).toHaveLength(5);
  });

  it("keeps live checkout disabled unless approved books and all env preconditions exist", () => {
    const clearedCatalog = [createTestBook()];

    expect(
      canActivateLiveCheckout(libraryCatalog, {
        checkoutFlagEnabled: true,
        hasPaymentCredentials: true,
        hasDeliveryUrl: true,
      }),
    ).toBe(false);

    expect(
      canActivateLiveCheckout(clearedCatalog, {
        checkoutFlagEnabled: false,
        hasPaymentCredentials: true,
        hasDeliveryUrl: true,
      }),
    ).toBe(false);

    expect(
      canActivateLiveCheckout(clearedCatalog, {
        checkoutFlagEnabled: true,
        hasPaymentCredentials: false,
        hasDeliveryUrl: true,
      }),
    ).toBe(false);

    expect(
      canActivateLiveCheckout(clearedCatalog, {
        checkoutFlagEnabled: true,
        hasPaymentCredentials: true,
        hasDeliveryUrl: false,
      }),
    ).toBe(false);

    expect(
      canActivateLiveCheckout(clearedCatalog, {
        checkoutFlagEnabled: true,
        hasPaymentCredentials: true,
        hasDeliveryUrl: true,
      }),
    ).toBe(true);
  });

  it("returns distinct human-readable status labels for every rights state", () => {
    expect(getRightsStatusLabel(createTestBook())).toMatchObject({
      label: "Cleared & Approved",
      tone: "success",
    });

    expect(
      getRightsStatusLabel(createTestBook({ status: "blocked", bundleAllowed: false })),
    ).toMatchObject({
      label: "Blocked / Restricted",
      tone: "error",
    });

    expect(
      getRightsStatusLabel(
        createTestBook({
          status: "rights_review",
          rightsBasis: "public_domain",
          bundleAllowed: false,
        }),
      ),
    ).toMatchObject({
      label: "PD Edition Review",
      tone: "warning",
    });

    expect(
      getRightsStatusLabel(
        createTestBook({
          status: "rights_review",
          rightsBasis: "not_cleared",
          bundleAllowed: false,
        }),
      ),
    ).toMatchObject({
      label: "Licensing Review",
      tone: "warning",
    });

    expect(
      getRightsStatusLabel(createTestBook({ status: "draft", bundleAllowed: false })),
    ).toMatchObject({
      label: "Draft Concept",
      tone: "neutral",
    });
  });
});
