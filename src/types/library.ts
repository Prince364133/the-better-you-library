/**
 * Shared domain contracts for The Better You Library catalog, rights ledger,
 * bilingual English/Hindi edition metadata, INR bundle packages, and checkout payloads.
 */

export type RightsStatus = "draft" | "rights_review" | "approved" | "blocked";

export type CollectionId = "iconic-15" | "hidden-shelf" | "pd-candidate";

export type CategoryId =
  | "mindset-growth"
  | "productivity-discipline"
  | "money-finance"
  | "relationships-communication"
  | "career-success"
  | "mindfulness-wellbeing";

export type RightsBasis =
  | "public_domain"
  | "written_license"
  | "original_work"
  | "not_cleared";

export type EbookFormat = "PDF" | "EPUB";

export type TerritoryCode = "US" | "IN";

export type BookLanguage = "English" | "Hindi";

export interface BookRecord {
  id: string;
  slug: string;
  order: number;
  title: string;
  author: string;
  collection: CollectionId;
  categoryId: CategoryId;
  edition: string;
  publicationYear: number | null;
  authorDeathYear: number | null;
  territories: TerritoryCode[];
  rightsBasis: RightsBasis;
  usStatusNote: string;
  indiaStatusNote: string;
  licenceEvidence: string;
  formatsAllowed: EbookFormat[];
  bundleAllowed: boolean;
  coverRights: "original_specimen" | "cleared" | "none";
  marketingExcerptRights: "original_commentary_only" | "cleared" | "none";
  editorialSummary: string;
  fiveKeyThemes: readonly string[];
  reviewedBy: string;
  reviewedAt: string | null;
  status: RightsStatus;
  editorialTag: string;
  supportedLanguages: readonly BookLanguage[];
  pagesVerified: number | null;
  pageCountLabel: string;
  coverImageSrc?: string;
  coverImageAlt?: string;
}

export interface CategoryRecord {
  id: CategoryId;
  order: number;
  name: string;
  shortName: string;
  targetBookCount: number;
  description: string;
  topics: readonly string[];
}

export interface OfferTier {
  id: "iconic-15" | "hidden-shelf" | "complete-29" | "timeless-4";
  slug:
    | "iconic-15-pack"
    | "hidden-shelf-pack"
    | "complete-29-library"
    | "timeless-classics-pack";
  name: string;
  shortTitle: string;
  shortLabel: string;
  tagline: string;
  bookCount: number;
  collectionScope:
    | "iconic-15"
    | "hidden-shelf"
    | "shortlist-29"
    | "pd-candidate";
  priceInr: number;
  discountLabel: string;
  currency: "INR";
  status: "provisional" | "confirmed";
  imageSrc: string;
  imageAlt: string;
  languages: readonly BookLanguage[];
  totalPagesLabel: string;
  summary: string;
  inclusions: readonly string[];
  recommended?: boolean;
}

export interface CompanionAsset {
  id: string;
  name: string;
  quantityLabel: string;
  description: string;
  status: "proposed" | "approved";
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  confirmationStatus: "confirmed" | "pending_owner_input";
  category: "formats" | "licensing" | "pricing" | "delivery";
}

export interface ContactSubmissionPayload {
  fullName: string;
  email: string;
  phone?: string;
  subjectReason: string;
  message: string;
  pageSource?: string;
  consentToLeadSync?: boolean;
}
