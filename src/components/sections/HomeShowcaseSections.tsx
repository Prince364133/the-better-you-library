import Image from "next/image";
import {
  CheckCircle2,
  Compass,
  Flame,
  Globe,
  Laptop,
  Quote,
  Sparkles,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { libraryCatalog } from "@/data/books";
import { faqEntries } from "@/data/faqs";
import { supportedReadingDevices } from "@/data/packages";
import { libraryHlsReels } from "@/data/videos";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { BuyAllCheckoutButton } from "@/components/checkout/DirectCheckoutProvider";
import { HlsAutoplayVideo } from "@/components/media/HlsAutoplayVideo";
import { CurriculumMatrixVisual } from "@/components/visuals/CurriculumMatrixVisual";
import { HomeInteractiveBookStrip } from "./HomeInteractiveBookStrip";

export function ReadingPsychologySection() {
  const quotes = [
    {
      icon: TrendingUp,
      title: "1% Better Every Day in 2027",
      quote: "“1% better every day compounds all year.”",
      cardClass: "border-[#D99B00] bg-[#FFE57F] text-[#140A0D]",
      tagClass: "text-[#5C3D00]",
    },
    {
      icon: Flame,
      title: "Hard Effort Over Luck",
      quote: "“Success is quiet daily effort, not luck.”",
      cardClass: "border-[#059669] bg-[#A7F3D0] text-[#052E24]",
      tagClass: "text-[#064E3B]",
    },
    {
      icon: Sparkles,
      title: "Replace Scrolling With Systems",
      quote: "“Trade endless scrolling for focused systems.”",
      cardClass: "border-[#E11D48] bg-[#FECDD3] text-[#4C0519]",
      tagClass: "text-[#881337]",
    },
    {
      icon: Compass,
      title: "Six Pillars Combined",
      quote: "“Mindset, habits & money rise together.”",
      cardClass: "border-[#0284C7] bg-[#BAE6FD] text-[#082F49]",
      tagClass: "text-[#0C4A6E]",
    },
    {
      icon: Quote,
      title: "Enjoy Every Page",
      quote: "“Love every focused chapter of the climb.”",
      cardClass: "border-[#9333EA] bg-[#E9D5FF] text-[#3B0764]",
      tagClass: "text-[#581C87]",
    },
    {
      icon: TrendingUp,
      title: "Read 20 Minutes Daily",
      quote: "“Twenty quiet minutes rewires your 2027 habits.”",
      cardClass: "border-[#EA580C] bg-[#FED7AA] text-[#431407]",
      tagClass: "text-[#7C2D12]",
    },
  ] as const;

  return (
    <SectionWrapper surface="subtle" spacing="compact">
      <Container className="mb-5 space-y-2 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
          2027 Reading Mindset • Regular{" "}
          <span className="line-through">₹1,999</span> Now ₹199
        </p>
        <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
          One quiet reading habit can reshape your entire year
        </h2>
      </Container>

      <div
        aria-label="Motivational reading quotes"
        className="w-full overflow-hidden py-1"
      >
        <div className="animate-quote-marquee">
          {/* Primary track */}
          <div className="flex shrink-0 gap-3 pr-3">
            {quotes.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`w-[235px] shrink-0 rounded-[var(--radius-lg)] border-2 px-3.5 py-2.5 shadow-[var(--shadow-card)] sm:w-[260px] ${item.cardClass}`}
                >
                  <div className={`flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider ${item.tagClass}`}>
                    <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    <h3 className="font-sans text-[10px] font-extrabold uppercase tracking-wider">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1 font-serif text-sm font-bold leading-snug">
                    {item.quote}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Seamless duplicate loop track (hidden from assistive tech) */}
          <div aria-hidden="true" className="flex shrink-0 gap-3 pr-3">
            {quotes.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={`clone-${item.title}`}
                  className={`w-[235px] shrink-0 rounded-[var(--radius-lg)] border-2 px-3.5 py-2.5 shadow-[var(--shadow-card)] sm:w-[260px] ${item.cardClass}`}
                >
                  <div className={`flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider ${item.tagClass}`}>
                    <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    <span className="font-sans text-[10px] font-extrabold uppercase tracking-wider">
                      {item.title}
                    </span>
                  </div>
                  <p className="mt-1 font-serif text-sm font-bold leading-snug">
                    {item.quote}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Container className="mt-8 grid items-center gap-6 md:grid-cols-12 md:gap-8 lg:mt-10 lg:gap-10">
        <div className="space-y-3 md:col-span-7">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
            Hindi Mindset Reel • HLS Autoplay Preview
          </p>
          <h3 className="font-serif text-[length:var(--text-h3)] font-semibold leading-[var(--leading-heading)] text-[var(--color-ink-primary)]">
            Comfort keeps another year waiting — growth is a daily choice
          </h3>
          <p className="max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
            “Aaram aasan hai, vikas ek chunav hai.” Trade endless scrolling for
            structured learning across all 33+ personal development ebooks in
            English &amp; Hindi — lifetime access at ₹199 (regular{" "}
            <span className="line-through">₹1,999</span>).
          </p>
          <div className="pt-1">
            <BuyAllCheckoutButton size="md">
              Buy All 33 Ebooks — ₹199
            </BuyAllCheckoutButton>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[#140A0D] shadow-[var(--shadow-card)] sm:max-w-[320px]">
            <HlsAutoplayVideo video={libraryHlsReels.mindsetShift} />
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

export function IconicShowcaseSection() {
  const iconicBooks = libraryCatalog.filter(
    (book) => book.collection === "iconic-15",
  );

  return (
    <SectionWrapper surface="card">
      <Container className="space-y-8">
        <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-10">
          <div className="space-y-3 md:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              Collection 01 • Included in ₹199 All-33 Pass (Regular{" "}
              <span className="line-through">₹1,999</span>)
            </p>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
              The Iconic 15
            </h2>
            <p className="max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
              The ebooks that shaped modern personal development—tap any cover to
              inspect details, switch English / Hindi, and unlock all 33 at ₹199
              (90% off ₹1,999).
            </p>
            <div className="pt-1">
              <BuyAllCheckoutButton variant="secondary">
                Buy All 33 Ebooks — ₹199
              </BuyAllCheckoutButton>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="-mx-4 overflow-hidden bg-[#001D6E] shadow-[var(--shadow-card)] sm:mx-0 sm:rounded-[var(--radius-xl)] sm:border sm:border-[var(--color-border-subtle)]">
              <Image
                src="/images/showcase/blue-33-ebooks-199.jpg"
                alt="The Better You Library — Read. Learn. Grow. 33 Personal Development Ebooks for Lifetime Access featuring How to Win Friends, Think and Grow Rich, The Psychology of Money, The Power of Now, and Deep Work — Just At ₹199"
                width={1024}
                height={1024}
                sizes="(max-width: 1024px) 100vw, 480px"
                className="aspect-square h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <HomeInteractiveBookStrip books={iconicBooks} variant="light" />
      </Container>
    </SectionWrapper>
  );
}

export function HiddenShelfShowcaseSection() {
  const hiddenBooks = libraryCatalog.filter(
    (book) => book.collection === "hidden-shelf",
  );

  return (
    <SectionWrapper surface="forest">
      <Container className="space-y-8">
        <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-10">
          <div className="space-y-3 md:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-light)]">
              Collection 02 • Included in ₹199 All-33 Pass (Was{" "}
              <span className="line-through">₹1,999</span>)
            </p>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)] text-[var(--color-ink-inverse)]">
              The Hidden Shelf
            </h2>
            <p className="max-w-[60ch] text-base leading-relaxed text-[var(--color-ink-inverse-warm)]/95">
              “Some books entertain you. Others change the questions you ask.”
              Timeless Stoic notebooks, crowd psychology, and deep mindset reads.
            </p>
            <div className="pt-1">
              <BuyAllCheckoutButton variant="gold">
                Buy All 33 Ebooks — ₹199
              </BuyAllCheckoutButton>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="-mx-4 overflow-hidden bg-[#1D0709] shadow-[0_20px_48px_rgba(0,0,0,0.4)] sm:mx-auto sm:max-w-[320px] sm:rounded-[var(--radius-xl)] sm:border sm:border-[#FDE2B8]/35">
              <Image
                src="/images/showcase/dont-repeat-2026-habits-portrait-199.jpg"
                alt="The Better You Library — Don't Repeat 2026: Stop making empty resolutions, build real habits with 33+ Personal Development Ebooks for Lifetime Access at Just ₹199"
                width={576}
                height={1024}
                sizes="(max-width: 767px) 100vw, 320px"
                className="aspect-[576/1024] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <HomeInteractiveBookStrip books={hiddenBooks} variant="forest" />
      </Container>
    </SectionWrapper>
  );
}

export function ClassicWisdomShowcaseSection() {
  const classicBooks = libraryCatalog.filter(
    (book) => book.collection === "pd-candidate",
  );

  return (
    <SectionWrapper surface="subtle">
      <Container className="space-y-8">
        <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-10">
          <div className="space-y-3 md:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              Collection 03 • Included in ₹199 All-33 Pass
            </p>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
              Classic Mind &amp; Wealth Editions
            </h2>
            <p className="max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
              4 foundational classics on wealth creation, mental concentration,
              and constructive clarity—all included with your ₹199 pass (regular{" "}
              <span className="line-through">₹1,999</span>).
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <BuyAllCheckoutButton>Buy All 33 Ebooks — ₹199</BuyAllCheckoutButton>
              <ButtonLink href="/library" variant="secondary">
                View Full Library Grid
              </ButtonLink>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="-mx-4 overflow-hidden bg-[#2B080A] shadow-[var(--shadow-card)] sm:mx-0 sm:rounded-[var(--radius-xl)] sm:border sm:border-[var(--color-border-subtle)]">
              <Image
                src="/images/showcase/your-next-level-stairs-199.jpg"
                alt="The Better You Library — Your Next Level Starts With What You Learn: 33+ ebooks across Mindset, Discipline, Productivity, Financial Knowledge, and Personal Growth — All For Just ₹199"
                width={1024}
                height={1024}
                sizes="(max-width: 1024px) 100vw, 480px"
                className="aspect-square h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <HomeInteractiveBookStrip books={classicBooks} variant="light" />
      </Container>
    </SectionWrapper>
  );
}

export function SixThemesSection() {
  return (
    <SectionWrapper surface="canvas">
      <Container className="space-y-8">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              Structured Curriculum
            </p>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
              Six balanced pillars across 29 planned slots
            </h2>
            <p className="max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
              Instead of an overwhelming archive, every shortlisted slot serves one
              of six everyday domains—mindset, productivity, finance,
              relationships, career, and calm wellbeing. Choose any pillar to
              filter matching titles.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="-mx-4 overflow-hidden bg-[#160A0B] shadow-[var(--shadow-card)] sm:mx-0 sm:rounded-[var(--radius-xl)] sm:border sm:border-[var(--color-border-subtle)]">
              <Image
                src="/images/showcase/stop-scrolling-start-growing-wide-199.jpg"
                alt="Stop Scrolling, Start Growing — 33+ Ebooks Collection covering Productivity, Money Management, Confidence, Personal Development, Knowledge, Habits, Mindset, and Career Growth for ₹199 Only"
                width={1024}
                height={576}
                sizes="(max-width: 1024px) 100vw, 560px"
                className="aspect-[1024/576] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <CurriculumMatrixVisual />
      </Container>
    </SectionWrapper>
  );
}

export function DeliveryWorkflowSection() {
  const steps = [
    {
      num: "01",
      title: "Pick Your Reading Path",
      detail:
        "Inspect included public-domain & licensed editions transparently across all 6 growth pillars.",
    },
    {
      num: "02",
      title: "Verified Checkout & Folder Access",
      detail:
        "Once launch clears, 180 Pay verifies payment server-side and unlocks organized EPUB + PDF folders.",
    },
    {
      num: "03",
      title: "Read Across Any Device",
      detail:
        "Send EPUB files wirelessly to Kindle, open inside Apple Books or Kobo, or read clean PDFs on desktop.",
    },
  ] as const;

  return (
    <SectionWrapper surface="card">
      <Container className="space-y-10">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-3 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              How Digital Delivery Works
            </p>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
              Three quiet steps from shelf to e-reader
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
              Every ebook ships in clean DRM-free PDF and EPUB formats so you can
              read seamlessly across your phone, tablet, laptop, or Kindle.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="-mx-4 overflow-hidden bg-[var(--color-bg-subtle)] shadow-[var(--shadow-card)] sm:mx-0 sm:rounded-[var(--radius-xl)] sm:border sm:border-[var(--color-border-subtle)]">
              <Image
                src="/images/showcase/reader-ipad-devices.png"
                alt="Reader enjoying ebooks on iPad and mobile — Read on Mobile, Tablet, Laptop & Kindle, Instant Lifetime Download, PDF + EPUB Formats, Offline Reading Enabled"
                width={1344}
                height={756}
                sizes="(max-width: 1024px) 100vw, 660px"
                className="aspect-[1344/756] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/70 p-6"
            >
              <span className="font-mono text-xs font-bold tabular-nums text-[var(--color-accent-gold-ink)]">
                STEP {step.num}
              </span>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[var(--color-ink-primary)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/65 p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--color-ink-primary)]">
            <Laptop aria-hidden="true" className="h-4 w-4 text-[var(--color-brand-primary)]" />
            <span>Tested Compatibility Targets</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {supportedReadingDevices.map((device) => (
              <div key={device.name} className="space-y-1">
                <p className="text-sm font-semibold text-[var(--color-ink-primary)]">
                  {device.name}
                </p>
                <p className="font-mono text-xs text-[var(--color-brand-primary)]">
                  {device.format}
                </p>
                <p className="text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                  {device.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

export function NextChapterVideoSection() {
  return (
    <SectionWrapper surface="forest">
      <Container className="grid items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-10">
        <div className="md:col-span-5">
          <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[var(--radius-xl)] border border-[#FDE2B8]/35 bg-[#140A0D] shadow-[0_20px_48px_rgba(0,0,0,0.4)] sm:max-w-[320px]">
            <HlsAutoplayVideo video={libraryHlsReels.nextChapterDoors} />
          </div>
        </div>

        <div className="space-y-3 md:col-span-7">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-light)]">
            Step Into 2027 • Hindi Story Preview
          </p>
          <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)] text-[var(--color-ink-inverse)]">
            Stop repeating 2026 excuses — open your next chapter
          </h2>
          <p className="max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-inverse-warm)]/95">
            Same excuses create the same results. Unlock all 33+ high-signal
            mindset, productivity, financial wisdom, and classic self-growth
            ebooks in one lifetime library at ₹199 instead of{" "}
            <span className="line-through text-[#FDE2B8]">₹1,999</span>.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <BuyAllCheckoutButton variant="gold">
              Buy All 33 Ebooks — ₹199
            </BuyAllCheckoutButton>
            <ButtonLink href="/library" variant="secondary">
              Explore All 33 Titles
            </ButtonLink>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

export function ComparisonSection() {
  const rows = [
    {
      criterion: "Volume & Signal Quality",
      megabundle: "1,000+ random, repetitive PDF files dumped in nested folders.",
      betterYou: "Small, structured curriculum across 6 deliberate growth themes.",
    },
    {
      criterion: "Format & E-Reader QA",
      megabundle: "Broken scans, missing chapters, and unreadable phone margins.",
      betterYou: "Reflowable EPUB + clean PDF organized for Kindle, Apple Books, and Kobo.",
    },
    {
      criterion: "Single All-Access Pass",
      megabundle: "Confusing tiers and bloated random dumps with inconsistent formats.",
      betterYou: "Single ₹199 pass unlocking all 33 ebooks with English & Hindi options.",
    },
    {
      criterion: "Rights & Verification",
      megabundle: "Unauthorized pirated bestsellers packaged without permission.",
      betterYou: "Dual-jurisdiction title review—unapproved titles stay non-downloadable.",
    },
  ] as const;

  return (
    <SectionWrapper surface="subtle">
      <Container className="space-y-8">
        <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-10">
          <div className="space-y-3 md:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
              Why Curated Over Bloat
            </p>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
              Focused editorial library vs. uncurated mega-bundles
            </h2>
            <p className="max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
              Instead of 1,000+ mismatched scans you will never open, get one
              organized shelf of 33 high-impact ebooks in English &amp; Hindi at ₹199
              (regular price <span className="line-through">₹1,999</span>).
            </p>
          </div>

          <div className="md:col-span-5">
            <div className="-mx-4 overflow-hidden bg-[#1B0708] shadow-[var(--shadow-card)] sm:mx-0 sm:rounded-[var(--radius-xl)] sm:border sm:border-[var(--color-border-subtle)]">
              <Image
                src="/images/showcase/which-version-2027-199.jpg"
                alt="Which Version of You Will Enter 2027? Your daily choices comparison — scrolling distraction vs focused reading in Mindset, Productivity, Success Habits, Financial Freedom, and Self Love for Just ₹199"
                width={1024}
                height={1024}
                sizes="(max-width: 1024px) 100vw, 480px"
                className="aspect-square h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="Comparison between generic mega-bundles and The Better You Library"
          className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] shadow-[var(--shadow-card)]"
        >
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/70">
                <th scope="col" className="px-5 py-4 font-semibold text-[var(--color-ink-primary)]">
                  Evaluation Dimension
                </th>
                <th scope="col" className="px-5 py-4 font-semibold text-[var(--color-ink-secondary)]">
                  Typical 1,000-PDF Dumps
                </th>
                <th scope="col" className="bg-[var(--color-surface-brand-tint)]/75 px-5 py-4 font-semibold text-[var(--color-brand-primary)]">
                  The Better You Library
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {rows.map((row) => (
                <tr key={row.criterion}>
                  <th
                    scope="row"
                    className="px-5 py-4 align-top font-semibold text-[var(--color-ink-primary)]"
                  >
                    {row.criterion}
                  </th>
                  <td className="px-5 py-4 align-top text-[var(--color-ink-secondary)]">
                    <span className="inline-flex items-start gap-2">
                      <XCircle
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-status-error-fg)]"
                      />
                      <span>{row.megabundle}</span>
                    </span>
                  </td>
                  <td className="bg-[var(--color-surface-brand-tint)]/35 px-5 py-4 align-top text-[var(--color-ink-primary)]">
                    <span className="inline-flex items-start gap-2">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-primary)]"
                      />
                      <span>{row.betterYou}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </SectionWrapper>
  );
}

export function FaqAndFinalCtaSections() {
  const previewFaqs = faqEntries.slice(0, 6).map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
    meta:
      item.confirmationStatus === "pending_owner_input"
        ? "Status: Pending final owner policy confirmation"
        : undefined,
  }));

  return (
    <>
      <SectionWrapper surface="canvas">
        <Container className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-8">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
                Common Questions
              </p>
              <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)]">
                Clarity before you explore the shelf
              </h2>
            </div>

            <Accordion items={previewFaqs} defaultOpenFirst />

            <div>
              <ButtonLink href="/faq" variant="secondary">
                Read All FAQs &amp; Device Notes
              </ButtonLink>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[#140A0D] shadow-[var(--shadow-card)] sm:max-w-[320px]">
              <HlsAutoplayVideo video={libraryHlsReels.mirrorTransformation} />
            </div>
          </aside>
        </Container>
      </SectionWrapper>

      <SectionWrapper surface="forest">
        <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-6">
            <Badge tone="gold">
              <Globe className="h-3 w-3" />
              <span>English &amp; Hindi • PDF + EPUB • Was ₹1,999 → ₹199</span>
            </Badge>
            <h2 className="font-serif text-[length:var(--text-h2)] font-semibold leading-[var(--leading-heading)] text-[var(--color-ink-inverse)]">
              Ready to inspect every title and format specification?
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-ink-inverse-warm)]/95">
              Unlock all 33 curated ebooks today at{" "}
              <strong className="font-bold text-white">₹199</strong> instead of{" "}
              <span className="line-through text-[#FDE2B8]">₹1,999</span> —
              evaluate device compatibility, or explore every title inside the
              full catalog.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <BuyAllCheckoutButton variant="gold" size="lg">
                Buy All 33 Ebooks — ₹199
              </BuyAllCheckoutButton>
              <ButtonLink href="/library" variant="secondary" size="lg">
                Browse Full Catalog
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="-mx-4 overflow-hidden bg-[#1B1618] shadow-[0_20px_48px_rgba(0,0,0,0.4)] sm:mx-0 sm:rounded-[var(--radius-xl)] sm:border sm:border-[#FDE2B8]/35">
              <Image
                src="/images/showcase/your-next-chapter-signpost.png"
                alt="Your Next Chapter Starts With You — Success, Good Health, Happiness, Financial Freedom, Self Confidence with 33+ Premium Ebooks"
                width={1672}
                height={941}
                sizes="(max-width: 1024px) 100vw, 560px"
                className="aspect-[1672/941] h-auto w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
