import type { FaqEntry } from "@/types/library";

/**
 * Practical FAQs grounded strictly in DATA.md.
 * Unconfirmed commercial terms explicitly signal pending owner finalization rather than inventing answers.
 */
export const faqEntries: readonly FaqEntry[] = [
  {
    id: "full-books-or-summaries",
    question: "Are these full books or short summaries?",
    answer:
      "The goal is a curated library of complete, rights-cleared ebooks (in PDF and EPUB) paired with original one-page editorial guides and reading trackers—never generic 1,000-file dumps. The exact final launch title count depends on our active dual-jurisdiction rights verification and indie-author agreements.",
    confirmationStatus: "confirmed",
    category: "formats",
  },
  {
    id: "legal-and-copyright-basis",
    question: "How do you handle book copyright and licensing?",
    answer:
      "Every title on our catalog page displays an explicit rights status. Modern copyrighted bestsellers are currently flagged as Rights Review or Territory Restricted and are never offered for paid download without documented commercial licensing. Only verified dual-jurisdiction (US + India) public-domain editions, written indie-author partnerships, or original brand guides can enter the live purchasable bundle.",
    confirmationStatus: "confirmed",
    category: "licensing",
  },
  {
    id: "file-formats-and-devices",
    question: "Which file formats and reading devices are supported?",
    answer:
      "The collection is designed around DRM-free EPUB and PDF files so you can read comfortably on Amazon Kindle (via Send to Kindle), Apple Books on iPhone and iPad, Kobo e-readers, Android tablets, and Mac or Windows computers.",
    confirmationStatus: "confirmed",
    category: "formats",
  },
  {
    id: "why-hidden-shelf",
    question: "Are the titles in The Hidden Shelf banned or censored books?",
    answer:
      "No. We never misrepresent books as banned or suppressed. The Hidden Shelf simply groups overlooked classics, stoic and contemplative philosophy, and deeper human-behavior perspectives that receive less attention than mainstream bestseller lists.",
    confirmationStatus: "confirmed",
    category: "licensing",
  },
  {
    id: "one-time-vs-subscription",
    question: "Is this a recurring subscription or a one-time purchase?",
    answer:
      "The Better You Library is structured as a one-time purchase across three bundles (₹499 for the 15 Top Self-Help bundle, ₹999 for the 14 Hidden Shelf psychology bundle, and ₹1,499 for all 29 books combined) rather than a monthly recurring app subscription.",
    confirmationStatus: "pending_owner_input",
    category: "pricing",
  },
  {
    id: "how-delivery-works",
    question: "How are the files delivered after checkout?",
    answer:
      "Completed orders through 180 Pay verify server-side, redirect directly to your Thank You & Delivery confirmation page with your chosen English or Hindi preference, and trigger automated email dispatch once live release files clear review.",
    confirmationStatus: "pending_owner_input",
    category: "delivery",
  },
  {
    id: "refund-policy-terms",
    question: "What is the refund policy for digital downloads?",
    answer:
      "Exact refund eligibility (for example, file troubleshooting support vs. a 7-day or 14-day window aligned with 180 Pay processor terms) is currently marked as a draft policy pending final owner confirmation before live sales launch.",
    confirmationStatus: "pending_owner_input",
    category: "pricing",
  },
  {
    id: "all-29-at-launch",
    question: "Will all 29 shortlist titles be downloadable on day one?",
    answer:
      "Not necessarily. Several famous modern titles on the shortlist remain under active publisher copyright, and some older classics vary between US and Indian copyright terms. Any title without approved dual-jurisdiction clearance or written license stays excluded from paid downloads until cleared or replaced by verified public-domain or indie-licensed editions.",
    confirmationStatus: "confirmed",
    category: "licensing",
  },
] as const;
