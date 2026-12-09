import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { ContactFormFromParams } from "@/components/forms/ContactFormFromParams";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Author Licensing",
  description:
    "Reach out about ebook formats, independent author revenue-share licensing, or copyright inquiries via prefilled Gmail compose.",
  path: "/contact",
});

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Contact & Licensing" },
] as const;

export default function ContactPage() {
  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbItems)} />

      <Container className="space-y-8">
        <Breadcrumbs items={breadcrumbItems} />

        <header className="max-w-[66ch] space-y-4">
          <Badge tone="brand">Reader Support &amp; Author Desk</Badge>
          <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
            Contact, Launch Updates &amp; Author Licensing
          </h1>
          <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-secondary)]">
            Ask about EPUB or Kindle transfers, request pre-launch notification,
            submit copyright questions, or propose independent author licensing.
          </p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="-mx-4 overflow-hidden bg-[#2B080A] shadow-[var(--shadow-card)] sm:mx-0 sm:rounded-[var(--radius-xl)] sm:border sm:border-[var(--color-border-subtle)]">
              <Image
                src="/images/showcase/your-next-level-stairs-199.jpg"
                alt="The Better You Library — Your Next Level Starts With What You Learn: 33+ ebooks across Mindset, Discipline, Productivity, Financial Knowledge, and Personal Growth for Just ₹199"
                width={1024}
                height={1024}
                sizes="(max-width: 1024px) 100vw, 480px"
                className="aspect-square h-auto w-full object-cover"
              />
            </div>

            <Card>
              <CardHeader>
                <Badge tone="gold">How Inquiries Work</Badge>
                <h2 className="pt-2 font-serif text-xl font-semibold">
                  Transparent, honest delivery
                </h2>
              </CardHeader>
              <CardBody>
                <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  <li>
                    <strong className="text-[var(--color-ink-primary)]">
                      Prefilled Gmail Compose:
                    </strong>{" "}
                    Valid submissions automatically open a formatted Gmail draft
                    so you keep full control before pressing Send.
                  </li>
                  <li>
                    <strong className="text-[var(--color-ink-primary)]">
                      Popup &amp; Email Fallbacks:
                    </strong>{" "}
                    If a browser blocks popups or you prefer Apple Mail or
                    Outlook, instant one-click links and clipboard copy appear
                    immediately.
                  </li>
                  <li>
                    <strong className="text-[var(--color-ink-primary)]">
                      Lead Desk Sync ({siteConfig.leadCaptureProviderName}):
                    </strong>{" "}
                    Optionally logs your inquiry cleanly with our team inbox so
                    nothing gets missed.
                  </li>
                </ul>

                <div className="border-t border-[var(--color-border-subtle)] pt-4 text-xs text-[var(--color-ink-secondary)]">
                  <p>
                    <strong>Support Recipient:</strong>{" "}
                    {siteConfig.supportEmail ??
                      "Awaiting owner confirmation (NEXT_PUBLIC_SUPPORT_EMAIL)"}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <ButtonLink href="/library" variant="secondary" size="sm">
                    Browse Catalog
                  </ButtonLink>
                  <ButtonLink href="/copyright" variant="ghost" size="sm">
                    Copyright Notice
                  </ButtonLink>
                </div>
              </CardBody>
            </Card>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-6 text-sm text-[var(--color-ink-secondary)]">
                  Loading contact form…
                </div>
              }
            >
              <ContactFormFromParams />
            </Suspense>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
