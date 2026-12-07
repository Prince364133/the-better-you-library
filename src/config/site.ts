/**
 * Centralized brand, navigation, contact, and integration boundary configuration.
 * Never hardcode guessed owner details or private secrets in client code.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly NavItem[];
}

const rawSupportEmail = (process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "").trim();
const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").trim();
const rawCheckoutFlag = (process.env.NEXT_PUBLIC_CHECKOUT_ENABLED ?? "false").trim();
const rawOneEightyClientId = (process.env.NEXT_PUBLIC_180_CLIENT_ID ?? "").trim();

export const siteConfig = {
  brandName: "The Better You Library",
  shortBrandName: "Better You Library",
  productTitle: "The Better You Library — The Iconic 15 + The Hidden Shelf",
  tagline: "A better life begins with a better read.",
  secondaryTagline: "15 iconic reads. 14 overlooked discoveries. One library.",
  hook: "Some books entertain you. Others change the questions you ask.",
  description:
    "A thoughtfully curated personal-growth digital library pairing foundational favorites with overlooked classics across six reading themes, prepared for PDF and EPUB reading.",
  siteUrl: rawSiteUrl.replace(/\/+$/, ""),
  locale: "en_IN",
  language: "en-IN",
  targetCurrency: "INR" as const,
  operatorLocation: "India",
  targetMarket: "India & Bilingual English/Hindi",

  /**
   * Owner input guard: never fabricate or guess a support email address.
   */
  supportEmail: rawSupportEmail.length > 0 ? rawSupportEmail : null,
  isSupportEmailConfigured: rawSupportEmail.length > 0,

  /**
   * Unconfirmed owner legal identity fields from DATA.md Section 10.
   */
  legalEntityName: null as string | null,
  businessAddress: null as string | null,
  domainConfirmed: false,

  /**
   * Integration boundary flags (never enable live checkout without rights + Drive + 180 Pay checks).
   */
  checkoutEnvFlagEnabled: rawCheckoutFlag === "true",
  oneEightyClientId: rawOneEightyClientId,
  paymentProviderName: "180 Pay",
  leadCaptureProviderName: "180 Traffic Director",

  primaryNav: [
    { label: "Library", href: "/library" },
    { label: "Bundle & Formats", href: "/bundle" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ] satisfies readonly NavItem[],

  headerCta: {
    label: "Explore the Bundle",
    href: "/bundle",
  },

  footerColumns: [
    {
      heading: "Library",
      links: [
        { label: "Browse Full Shortlist", href: "/library" },
        { label: "The Iconic 15", href: "/library?collection=iconic-15" },
        { label: "The Hidden Shelf", href: "/library?collection=hidden-shelf" },
        { label: "Public-Domain Candidates", href: "/library?collection=pd-candidate" },
      ],
    },
    {
      heading: "Reader Guide",
      links: [
        { label: "Formats & Offer Detail", href: "/bundle" },
        { label: "Curation Philosophy", href: "/about" },
        { label: "Frequently Asked Questions", href: "/faq" },
        { label: "Contact & Author Licensing", href: "/contact" },
      ],
    },
    {
      heading: "Policies (Draft)",
      links: [
        { label: "Terms of Service", href: "/terms" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Refund Policy", href: "/refund-policy" },
        { label: "Digital Delivery Policy", href: "/delivery-policy" },
        { label: "Copyright & Takedown", href: "/copyright" },
      ],
    },
  ] satisfies readonly FooterColumn[],
} as const;
