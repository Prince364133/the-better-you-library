import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { offerTiers } from "@/data/packages";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { OfferTier } from "@/types/library";

function BundleCardBody({
  bundle,
  isDuplicate = false,
  isHome = false,
}: {
  bundle: OfferTier;
  isDuplicate?: boolean;
  isHome?: boolean;
}) {
  return (
    <Card
      interactive={!isDuplicate}
      tone={bundle.recommended ? "subtle" : "default"}
      className="flex h-full flex-col justify-between"
    >
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]">
          {isDuplicate ? (
            <Image
              src={bundle.imageSrc}
              alt=""
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover"
            />
          ) : (
            <Link href={`/bundle/${bundle.slug}`} className="block">
              <Image
                src={bundle.imageSrc}
                alt={bundle.imageAlt}
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
            </Link>
          )}
          <span className="absolute top-2.5 right-2.5 rounded-full bg-[var(--color-brand-primary)] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wide text-white shadow-sm">
            {bundle.discountLabel}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <Badge tone={bundle.recommended ? "brand" : "neutral"}>
              {bundle.bookCount} Books
            </Badge>
            <Badge tone="gold" icon={<Globe className="h-3 w-3" />}>
              {isHome ? "EN + हिंदी" : "English & Hindi"}
            </Badge>
          </div>
          <span className="font-serif text-2xl font-bold tabular-nums text-[var(--color-brand-primary)]">
            ₹{bundle.priceInr.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="space-y-1.5">
          <h3 className="font-serif text-lg font-semibold leading-snug text-[var(--color-ink-primary)] sm:text-xl">
            {isDuplicate ? (
              <span>{bundle.name}</span>
            ) : (
              <Link
                href={`/bundle/${bundle.slug}`}
                className="underline-offset-4 hover:text-[var(--color-brand-primary)] hover:underline"
              >
                {bundle.name}
              </Link>
            )}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            {bundle.tagline}
          </p>
        </div>
      </div>

      <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-4">
        {isDuplicate ? (
          <span className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--color-ink-inverse)]">
            <span>
              {isHome
                ? `Open ${bundle.bookCount}-Book Bundle (₹${bundle.priceInr.toLocaleString("en-IN")})`
                : `Inspect ${bundle.bookCount} Books & Buy (₹${bundle.priceInr.toLocaleString("en-IN")})`}
            </span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </span>
        ) : (
          <Link
            href={`/bundle/${bundle.slug}`}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--color-ink-inverse)] transition-[background-color] duration-150 hover:bg-[var(--color-brand-primary-hover)]"
          >
            <span>
              {isHome
                ? `Open ${bundle.bookCount}-Book Bundle (₹${bundle.priceInr.toLocaleString("en-IN")})`
                : `Inspect ${bundle.bookCount} Books & Buy (₹${bundle.priceInr.toLocaleString("en-IN")})`}
            </span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>
        )}
      </div>
    </Card>
  );
}

/**
 * Renders the 3 INR bundle packages:
 * - On Home (`isHome=true`): one continuous horizontal auto-scrolling row (`35% OFF`, `40% OFF`, `55% OFF`).
 * - On `/bundle` (`isHome=false`): crisp 3-column grid linking straight to `/bundle/[slug]`.
 */
export function BundlesShowcaseGrid({ isHome = false }: { isHome?: boolean }) {
  if (isHome) {
    return (
      <div className="w-full overflow-hidden">
        <div className="marquee-track-slow">
          <div className="flex shrink-0 items-stretch gap-5 pr-5">
            {offerTiers.map((bundle) => (
              <div
                key={bundle.id}
                className="w-[280px] shrink-0 sm:w-[340px]"
              >
                <BundleCardBody bundle={bundle} isHome />
              </div>
            ))}
          </div>

          {/* Non-focusable visual duplicate for seamless marquee wrapping */}
          <div aria-hidden="true" className="flex shrink-0 items-stretch gap-5 pr-5">
            {offerTiers.map((bundle) => (
              <div
                key={`${bundle.id}-dup`}
                className="w-[280px] shrink-0 sm:w-[340px]"
              >
                <BundleCardBody bundle={bundle} isDuplicate isHome />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {offerTiers.map((bundle) => (
        <BundleCardBody key={bundle.id} bundle={bundle} />
      ))}
    </div>
  );
}
