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
    shortTitle: "Iconic 15",
    shortLabel: "15 Top Self-Help Ebooks",
    tagline:
      "15 foundational self-help, habits, focus, and wealth mindset ebooks in English & Hindi.",
    bookCount: 15,
    collectionScope: "iconic-15",
    priceInr: 499,
    discountLabel: "35% OFF",
    currency: "INR",
    status: "provisional",
    imageSrc: "/images/bundles/iconic-15-real.jpg",
    imageAlt:
      "Stack of modern self-help and strategic mindset books on a sunlit studio desk",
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
    shortTitle: "Hidden Shelf",
    shortLabel: "14 Hidden Shelf Ebooks",
    tagline:
      "14 overlooked psychology, human-nature, and Stoic philosophy ebooks in English & Hindi.",
    bookCount: 14,
    collectionScope: "hidden-shelf",
    priceInr: 999,
    discountLabel: "40% OFF",
    currency: "INR",
    status: "provisional",
    imageSrc: "/images/bundles/hidden-shelf-real.jpg",
    imageAlt:
      "Stack of classic leather-bound philosophy and psychology books resting by warm window light",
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
    shortTitle: "Complete 29",
    shortLabel: "All 29 Ebooks Combined",
    tagline:
      "All 29 self-help & deep psychology ebooks (15 Iconic + 14 Hidden Shelf) in English & Hindi.",
    bookCount: 29,
    collectionScope: "shortlist-29",
    priceInr: 1499,
    discountLabel: "55% OFF",
    currency: "INR",
    status: "provisional",
    recommended: true,
    imageSrc: "/images/bundles/complete-29-real.jpg",
    imageAlt:
      "Curved multi-tier library bookshelf lined with hundreds of curated hardcover and classic volumes",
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
  {
    id: "timeless-4",
    slug: "timeless-classics-pack",
    name: "Timeless Classics (Wealth & Focus)",
    shortTitle: "Timeless 4",
    shortLabel: "4 Classic Mind & Wealth Ebooks",
    tagline:
      "The 4 classic public-domain mindset, wealth creation, and concentration ebooks in English & Hindi.",
    bookCount: 4,
    collectionScope: "pd-candidate",
    priceInr: 199,
    discountLabel: "30% OFF",
    currency: "INR",
    status: "provisional",
    imageSrc: "/images/bundles/classics-4-real.jpg",
    imageAlt:
      "Stack of four timeless classic philosophy and mindset books resting on a warm wooden bedside table",
    languages: ["English", "Hindi"],
    totalPagesLabel:
      "4 classic ebooks — verified PDF/EPUB page totals publish once clean editions lock",
    summary:
      "Focused starter edition uniting the remaining 4 classic public-domain books on concentration, habit wealth, and mental clarity.",
    inclusions: [
      "All 4 classic foundational mindset & concentration titles",
      "English and Hindi edition preference selection",
      "Clean DRM-free PDF & EPUB formats for mobile, Kindle, tablet, and PC",
      "Automated email delivery ready",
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
  if (bundle.collectionScope === "pd-candidate") {
    return books.filter((book) => book.collection === "pd-candidate");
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
