import type { BookRecord, CompanionAsset, OfferTier } from "@/types/library";

/**
 * Three structured INR bundle packages configured per owner product roadmap:
 * 1. Iconic 15 Top Self-Help Bundle (15 books) — ₹499
 * 2. Hidden Shelf Deep Psychology & Philosophy Bundle (14 books) — ₹999
 * 3. Complete 29-Book Library Bundle (15 + 14 = 29 books) — ₹1,499
 *
 * Pre-launch safety note: marked `provisional` until cleared editions &
 * live 180 Pay + automated email webhook checks are active.
 */
export const offerTiers: readonly OfferTier[] = [
  {
    id: "iconic-15",
    slug: "iconic-15-pack",
    name: "The Iconic 15 (Top Self-Help)",
    shortLabel: "15 Top Self-Help Books",
    tagline:
      "15 foundational habits, focus, wealth mindset, and resilience reads in English & Hindi.",
    bookCount: 15,
    collectionScope: "iconic-15",
    priceInr: 499,
    discountLabel: "35% OFF",
    currency: "INR",
    status: "provisional",
    imageSrc: "/images/bundle-iconic-15.png",
    imageAlt:
      "Original studio showcase of 15 Crimson Red cloth-bound hardcover volumes with gold spine lines on warm ivory stone beside a tablet",
    languages: ["English", "Hindi"],
    totalPagesLabel:
      "15 complete books — verified PDF/EPUB page totals publish once clean editions lock",
    summary:
      "Core modern and classic self-help collection covering habit design, focus, money psychology, and discipline.",
    inclusions: [
      "All 15 Top Self-Help collection titles (pending cleared release scope)",
      "English and Hindi edition preference selector at checkout",
      "Clean DRM-free PDF & EPUB formats for mobile, Kindle, tablet, and PC",
      "Cross-device transfer & setup instructions",
    ],
  },
  {
    id: "hidden-shelf",
    slug: "hidden-shelf-pack",
    name: "The Hidden Shelf (Deep Psychology)",
    shortLabel: "14 Hidden Shelf Books",
    tagline:
      "14 overlooked psychology, human-nature, Stoic, and unorthodox thinking reads in English & Hindi.",
    bookCount: 14,
    collectionScope: "hidden-shelf",
    priceInr: 999,
    discountLabel: "40% OFF",
    currency: "INR",
    status: "provisional",
    imageSrc: "/images/bundle-hidden-shelf.png",
    imageAlt:
      "Original editorial showcase of 14 Espresso-Burgundy and champagne gold hardcover volumes resting on warm alabaster linen",
    languages: ["English", "Hindi"],
    totalPagesLabel:
      "14 complete psychology & philosophy titles — exact edition page counts finalize upon upload",
    summary:
      "Deeper psychological and philosophical exploration for readers looking past mainstream bestseller lists.",
    inclusions: [
      "All 14 Hidden Shelf • Deep Psychology & Classic Philosophy titles",
      "English and Hindi language selector for your preferred edition",
      "Reflowable EPUB + crisp PDF formatted for eye-comfort reading",
      "Original 5-theme study overview per book",
    ],
  },
  {
    id: "complete-29",
    slug: "complete-29-library",
    name: "Complete 29-Book Library",
    shortLabel: "All 29 Books Combined",
    tagline:
      "Combines all 15 Top Self-Help + all 14 Hidden Shelf Deep Psychology books (29 total) in English & Hindi.",
    bookCount: 29,
    collectionScope: "shortlist-29",
    priceInr: 1499,
    discountLabel: "55% OFF",
    currency: "INR",
    status: "provisional",
    recommended: true,
    imageSrc: "/images/bundle-complete-29.png",
    imageAlt:
      "Original library composition uniting all 15 Crimson Red and 14 Charcoal-Burgundy volumes alongside a digital reading tablet",
    languages: ["English", "Hindi"],
    totalPagesLabel:
      "All 29 shortlisted books across 6 pillars — verified page counts finalize on release",
    summary:
      "The complete dual-shelf reading room uniting mainstream habit mastery with deeper psychological and Stoic insight.",
    inclusions: [
      "All 15 Top Self-Help + All 14 Hidden Shelf Psychology books (29 titles total)",
      "English and Hindi edition preference selection",
      "Clean DRM-free PDF & EPUB formats for mobile, Kindle, tablet, and PC",
      "Automated email delivery + verified checkout confirmation",
    ],
  },
] as const;

export function getBundleBySlug(slug: string): OfferTier | undefined {
  return offerTiers.find((tier) => tier.slug === slug);
}

export function getBooksForBundle(
  bundle: OfferTier,
  books: readonly BookRecord[],
): BookRecord[] {
  if (bundle.collectionScope === "iconic-15") {
    return books.filter((book) => book.collection === "iconic-15");
  }
  if (bundle.collectionScope === "hidden-shelf") {
    return books.filter((book) => book.collection === "hidden-shelf");
  }
  return books.filter((book) => book.collection !== "pd-candidate");
}

export const plannedCompanionAssets: readonly CompanionAsset[] = [
  {
    id: "one-page-guides",
    name: "One-Page Original Editorial Guides",
    quantityLabel: "1 per cleared title",
    description:
      "Original commentary covering what each book explores, why someone picks it up, five core ideas, practical everyday application, and estimated reading time.",
    status: "proposed",
  },
  {
    id: "reading-tracker",
    name: "Book Reading Tracker",
    quantityLabel: "1 digital workbook",
    description:
      "Clean log to record reading progress, reflections, and key takeaways across all six personal-growth themes.",
    status: "proposed",
  },
  {
    id: "growth-planner-30",
    name: "30-Day Personal Growth Planner",
    quantityLabel: "1 structured guide",
    description:
      "Daily reflection prompts and realistic reading milestones designed around calm 20-minute reading blocks.",
    status: "proposed",
  },
  {
    id: "habit-tracker",
    name: "Daily Habit Tracker",
    quantityLabel: "1 printable & tablet PDF",
    description:
      "Simple visual cadence tracker supporting small, repeatable reading and practice routines.",
    status: "proposed",
  },
  {
    id: "goal-workbook",
    name: "Goal-Setting Workbook",
    quantityLabel: "1 original workbook",
    description:
      "Structured quarterly reflection worksheet turning reading insights into practical next steps.",
    status: "proposed",
  },
] as const;

export const supportedReadingDevices = [
  {
    name: "Amazon Kindle",
    format: "EPUB via Send to Kindle",
    detail: "Wireless transfer via Amazon Send to Kindle web, app, or email.",
  },
  {
    name: "Apple Books (iPhone & iPad)",
    format: "EPUB & PDF",
    detail: "Open directly in Apple Books with synced highlights and comfortable serif typography.",
  },
  {
    name: "Kobo & Dedicated E-Readers",
    format: "EPUB",
    detail: "DRM-free EPUB files load directly over USB or cloud sync without proprietary lock-in.",
  },
  {
    name: "Android, Mac & Windows PC",
    format: "PDF & EPUB",
    detail: "Readable in Google Play Books, Apple Books, Adobe Digital Editions, or any clean PDF viewer.",
  },
] as const;
