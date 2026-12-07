import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { filterBooks, getCollectionCounts, libraryCatalog } from "@/data/books";
import { getCategoryById, readingCategories } from "@/data/categories";
import { faqEntries } from "@/data/faqs";
import { offerTiers, getBooksForBundle, plannedCompanionAssets } from "@/data/packages";

describe("catalog, categories, packages, and siteConfig integrity", () => {
  it("contains all 29 owner shortlist titles plus 4 public-domain backup candidates", () => {
    const counts = getCollectionCounts(libraryCatalog);

    expect(libraryCatalog).toHaveLength(33);
    expect(counts.totalShortlist).toBe(29);
    expect(counts.iconic15).toBe(15);
    expect(counts.hiddenShelf).toBe(14);
    expect(counts.approved).toBe(0);
    expect(counts.blocked).toBe(2);
    expect(counts.pdCandidates).toBe(12);
  });

  it("blocks Iconic #5 and #6 specifically as dual-jurisdiction traps", () => {
    const carnegie = libraryCatalog.find((book) => book.id === "iconic-05");
    const hill = libraryCatalog.find((book) => book.id === "iconic-06");

    expect(carnegie).toBeDefined();
    expect(carnegie?.status).toBe("blocked");
    expect(carnegie?.bundleAllowed).toBe(false);
    expect(carnegie?.usStatusNote.length).toBeGreaterThan(10);
    expect(carnegie?.indiaStatusNote.length).toBeGreaterThan(10);

    expect(hill).toBeDefined();
    expect(hill?.status).toBe("blocked");
    expect(hill?.bundleAllowed).toBe(false);
    expect(hill?.usStatusNote.length).toBeGreaterThan(10);
    expect(hill?.indiaStatusNote.length).toBeGreaterThan(10);
  });

  it("ensures every catalog entry uses original editorial commentary only and five themes", () => {
    for (const book of libraryCatalog) {
      expect(book.bundleAllowed).toBe(false);
      expect(book.status).not.toBe("approved");
      expect(book.marketingExcerptRights).toBe("original_commentary_only");
      expect(book.editorialSummary.trim().length).toBeGreaterThan(20);
      expect(book.fiveKeyThemes).toHaveLength(5);
    }
  });

  it("maps the 6 reading categories summing to 29 shortlist books", () => {
    expect(readingCategories).toHaveLength(6);
    const totalTarget = readingCategories.reduce(
      (sum, category) => sum + category.targetBookCount,
      0,
    );
    expect(totalTarget).toBe(29);

    const wellbeing = getCategoryById("mindfulness-wellbeing");
    expect(wellbeing?.targetBookCount).toBe(4);
    expect(getCategoryById("non-existent-category")).toBeUndefined();
  });

  it("filters books accurately by collection, category, rightsFilter, and search query", () => {
    expect(filterBooks(libraryCatalog, { collection: "iconic-15" })).toHaveLength(15);
    expect(filterBooks(libraryCatalog, { collection: "hidden-shelf" })).toHaveLength(14);
    expect(filterBooks(libraryCatalog, { collection: "pd-candidate" })).toHaveLength(4);
    expect(
      filterBooks(libraryCatalog, { category: "money-finance" }).every(
        (b) => b.categoryId === "money-finance",
      ),
    ).toBe(true);

    const pdBooks = filterBooks(libraryCatalog, { rightsFilter: "pd-candidates" });
    expect(pdBooks.length).toBe(12);
    expect(pdBooks.every((b) => b.rightsBasis === "public_domain")).toBe(true);

    expect(filterBooks(libraryCatalog, { rightsFilter: "approved-only" })).toHaveLength(0);

    const reviewNeeded = filterBooks(libraryCatalog, {
      rightsFilter: "review-needed",
    });
    expect(reviewNeeded).toHaveLength(33);

    const stoicSearch = filterBooks(libraryCatalog, { query: "Marcus Aurelius" });
    expect(stoicSearch.some((b) => b.slug.includes("meditations"))).toBe(true);
  });

  it("keeps INR bundle pricing, book counts, languages, companion assets, FAQs, and owner guards intact", () => {
    expect(offerTiers.map((t) => t.priceInr)).toEqual([499, 999, 1499, 199]);
    expect(offerTiers.map((t) => t.bookCount)).toEqual([15, 14, 29, 4]);
    expect(offerTiers.every((t) => t.currency === "INR")).toBe(true);
    expect(offerTiers.every((t) => t.status === "provisional")).toBe(true);

    expect(getBooksForBundle(offerTiers[0], libraryCatalog)).toHaveLength(15);
    expect(getBooksForBundle(offerTiers[1], libraryCatalog)).toHaveLength(14);
    expect(getBooksForBundle(offerTiers[2], libraryCatalog)).toHaveLength(29);
    expect(getBooksForBundle(offerTiers[3], libraryCatalog)).toHaveLength(4);

    for (const book of libraryCatalog) {
      expect(book.supportedLanguages).toEqual(["English", "Hindi"]);
      expect(book.editorialTag.toLowerCase()).not.toContain("banned");
      expect(book.coverImageSrc?.startsWith("/images/covers/")).toBe(true);
      expect(book.coverImageAlt).toContain(book.title);
      const diskPath = path.join(
        process.cwd(),
        "public",
        (book.coverImageSrc ?? "").replace(/^\//, ""),
      );
      expect(fs.existsSync(diskPath), `Missing cover file: ${diskPath}`).toBe(
        true,
      );
    }

    expect(plannedCompanionAssets.length).toBeGreaterThanOrEqual(5);
    expect(faqEntries.length).toBeGreaterThanOrEqual(6);

    expect(siteConfig.supportEmail).toBeNull();
    expect(siteConfig.isSupportEmailConfigured).toBe(false);
    expect(siteConfig.checkoutEnvFlagEnabled).toBe(false);
    expect(siteConfig.legalEntityName).toBeNull();
  });
});
