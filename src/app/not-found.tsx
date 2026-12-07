import { Container } from "@/components/layout/Container";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <SectionWrapper surface="canvas" spacing="spacious">
      <Container variant="reading" className="space-y-6 py-8">
        <Badge tone="gold">Page Not Found • 404</Badge>
        <h1 className="font-serif text-[length:var(--text-h1)] font-semibold leading-[var(--leading-heading)]">
          That reading room shelf could not be located.
        </h1>
        <p className="text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-secondary)]">
          The page you requested may have moved or is not part of the active
          editorial storefront. Explore our curated collections or return home.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink href="/">Return to Storefront</ButtonLink>
          <ButtonLink href="/library" variant="secondary">
            Browse the Shortlist
          </ButtonLink>
          <ButtonLink href="/faq" variant="ghost">
            Read FAQs
          </ButtonLink>
        </div>
      </Container>
    </SectionWrapper>
  );
}
