import type { BookRecord, CompanionAsset, OfferTier } from "@/types/library";

/**
 * Single All-Access Ebook Library Offer:
 * All 33 curated ebooks in English & Hindi (PDF + EPUB) for ₹799.
 *
 * Pre-launch rights compliance note: status remains `provisional` until
 * dual-jurisdiction clearance locks `books.ts` statuses to `approved`.
 */
export const completeLibraryOffer: OfferTier = {
  id: "complete-33",
  slug: "complete-33-ebooks",
  name: "Complete 33-Ebook Library",
  shortTitle: "All 33 Ebooks",
  shortLabel: "All 33 Curated Ebooks",
  tagline:
    "All 33 self-help, deep psychology, Stoic philosophy, and mindset ebooks in English & Hindi (PDF + EPUB).",
  bookCount: 33,
  collectionScope: "all-33",
  priceInr: 799,
  originalPriceInr: 1999,
  discountLabel: "60% OFF • REGULAR ₹1,999",
  currency: "INR",
  status: "provisional",
  recommended: true,
  imageSrc: "/images/showcase/hero-better-you-library.png",
  imageAlt:
    "The Better You Library — All 33+ personal growth and mindset ebooks for ₹799 (regular ₹1,999)",
  languages: ["English", "Hindi"],
  totalPagesLabel:
    "All 33 curated ebooks — verified PDF & EPUB files unlocked after 180 Pay confirmation",
  summary:
    "Single all-access library unlock covering every book across habits, wealth psychology, human nature, Stoicism, and deep focus in English & Hindi.",
  inclusions: [
    "All 33 curated ebooks in one organized collection",
    "English and Hindi edition preference selector at checkout",
    "Clean DRM-free PDF & EPUB formats for mobile, Kindle, tablet, and PC",
    "Instant Google Drive download access on payment verification",
  ],
};

export const offerTiers: readonly OfferTier[] = [completeLibraryOffer] as const;

export function getBundleBySlug(slug: string): OfferTier | undefined {
  return offerTiers.find((tier) => tier.slug === slug);
}

export function getBooksForBundle(
  _bundle: OfferTier,
  books: readonly BookRecord[],
): BookRecord[] {
  return [...books];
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
