import type { ReactNode } from "react";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema } from "@/lib/seo";

export interface LegalSectionBlock {
  id: string;
  heading: string;
  paragraphs: readonly string[];
}

export interface LegalDocumentShellProps {
  title: string;
  breadcrumbLabel: string;
  path: string;
  lastUpdatedLabel: string;
  summary: string;
  missingOwnerInputs: readonly string[];
  sections: readonly LegalSectionBlock[];
  extraNotice?: ReactNode;
}

const legalRoutes = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Delivery Policy", href: "/delivery-policy" },
  { label: "Copyright & Takedown", href: "/copyright" },
] as const;

export function LegalDocumentShell({
  title,
  breadcrumbLabel,
  path,
  lastUpdatedLabel,
  summary,
  missingOwnerInputs,
  sections,
  extraNotice,
}: LegalDocumentShellProps) {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: breadcrumbLabel },
  ] as const;

  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <JsonLd data={buildBreadcrumbSchema(breadcrumbItems)} />
      <Container variant="reading" className="space-y-8">
        <Breadcrumbs items={breadcrumbItems} />

        <header className="space-y-4 border-b border-[var(--color-border-subtle)] pb-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="warning">Draft Policy • Pre-Launch Preview</Badge>
            <span className="font-mono text-xs text-[var(--color-ink-secondary)]">
              Draft Date: {lastUpdatedLabel}
            </span>
          </div>
          <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
            {title}
          </h1>
          <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-secondary)]">
            {summary}
          </p>
        </header>

        <Alert
          tone="warning"
          title="Owner Confirmation Required Before Live Sales"
        >
          <p>
            This policy draft documents honest pre-launch principles. Do not
            treat these terms as final until the owner confirms and populates the
            unresolved business fields below:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
            <li>
              <strong>Operator Legal Entity:</strong>{" "}
              {siteConfig.legalEntityName ?? "[MISSING_OWNER_INPUT: Legal entity or sole proprietor name]"}
            </li>
            <li>
              <strong>Business Address:</strong>{" "}
              {siteConfig.businessAddress ?? "[MISSING_OWNER_INPUT: Registered correspondence address]"}
            </li>
            <li>
              <strong>Customer Support Email:</strong>{" "}
              {siteConfig.supportEmail ?? "[MISSING_OWNER_INPUT: Monitored customer support email]"}
            </li>
            {missingOwnerInputs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Alert>

        {extraNotice}

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink-primary)]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-[var(--color-ink-secondary)]"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <nav
          aria-label="Draft policy pages"
          className="border-t border-[var(--color-border-subtle)] pt-6"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--color-accent-gold-ink)]">
            Related Policy Drafts
          </p>
          <ul className="flex flex-wrap gap-2">
            {legalRoutes.map((route) => {
              const isCurrent = route.href === path;
              return (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={
                      isCurrent
                        ? "inline-flex min-h-[40px] items-center rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--color-ink-inverse)]"
                        : "inline-flex min-h-[40px] items-center rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] px-3.5 py-2 text-xs font-medium text-[var(--color-ink-primary)] hover:bg-[var(--color-bg-subtle)]"
                    }
                  >
                    {route.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </SectionWrapper>
  );
}
