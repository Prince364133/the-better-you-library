import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { libraryCatalog } from "@/data/books";
import { offerTiers } from "@/data/packages";
import {
  buildBreadcrumbSchema,
  buildConditionalProductOfferSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import type { BookRecord, OfferTier } from "@/types/library";

describe("Phase 3 SEO metadata, JSON-LD safety, sitemap & robots", () => {
  it("builds route metadata with canonical path and index directives", () => {
    const publicMeta = buildPageMetadata({
      title: "Browse Library",
      description: "Explore curated titles cleanly.",
      path: "/library",
    });

    expect(publicMeta.title).toBe("Browse Library");
    expect(publicMeta.alternates?.canonical).toBe("/library");
    expect(publicMeta.robots).toEqual({ index: true, follow: true });

    const privateMeta = buildPageMetadata({
      title: "Success",
      description: "Private delivery",
      path: "/checkout/success",
      noIndex: true,
    });
    expect(privateMeta.robots).toEqual({ index: false, follow: false });
  });

  it("escapes < characters in serializeJsonLd to prevent script tag breakout", () => {
    const raw = serializeJsonLd({
      headline: "</script><script>alert(1)</script>",
    });

    expect(raw).not.toContain("<");
    expect(raw).toContain("\\u003c/script>");
  });

  it("omits Organization contactPoint when supportEmail is null and gates Product/Offer JSON-LD", () => {
    const org = buildOrganizationSchema();
    expect(org.contactPoint).toBeUndefined();

    const provisionalTier = offerTiers[1];
    expect(
      buildConditionalProductOfferSchema(libraryCatalog, provisionalTier, {
        checkoutFlagEnabled: true,
        hasPaymentCredentials: true,
        hasDeliveryUrl: true,
      }),
    ).toBeNull();

    const confirmedTier: OfferTier = {
      ...provisionalTier,
      status: "confirmed",
    };
    const clearedBook: BookRecord = {
      ...libraryCatalog[8],
      status: "approved",
      bundleAllowed: true,
      territories: ["US", "IN"],
    };

    const schema = buildConditionalProductOfferSchema(
      [clearedBook],
      confirmedTier,
      {
        checkoutFlagEnabled: true,
        hasPaymentCredentials: true,
        hasDeliveryUrl: true,
      },
    );
    expect(schema).not.toBeNull();
    expect(schema?.["@type"]).toBe("Product");
  });

  it("builds valid BreadcrumbList JSON-LD and excludes /checkout and /api from sitemap/robots", () => {
    const crumbs = buildBreadcrumbSchema([
      { label: "Home", href: "/" },
      { label: "Library Catalog" },
    ]);
    expect(crumbs["@type"]).toBe("BreadcrumbList");
    expect(Array.isArray(crumbs.itemListElement)).toBe(true);

    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((u) => u.endsWith("/library"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/bundle"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/bundle/iconic-15-pack"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/bundle/hidden-shelf-pack"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/bundle/complete-29-library"))).toBe(
      true,
    );
    expect(urls.some((u) => u.endsWith("/bundle/timeless-classics-pack"))).toBe(
      true,
    );
    expect(urls.some((u) => u.includes("/checkout"))).toBe(false);
    expect(urls.some((u) => u.includes("/api"))).toBe(false);

    const robotsRules = robots();
    const rule = Array.isArray(robotsRules.rules)
      ? robotsRules.rules[0]
      : robotsRules.rules;
    expect(rule.disallow).toContain("/api/");
    expect(rule.disallow).toContain("/checkout/");
  });
});

