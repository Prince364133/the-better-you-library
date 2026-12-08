import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import Script from "next/script";
import { siteConfig } from "@/config/site";
import { SkipToContent } from "@/components/navigation/SkipToContent";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HomeOnlyFooter } from "@/components/layout/HomeOnlyFooter";
import { DirectCheckoutProvider } from "@/components/checkout/DirectCheckoutProvider";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { META_PIXEL_IDS, META_PIXEL_INIT_SNIPPET } from "@/lib/meta-pixel";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildOrganizationSchema } from "@/lib/seo";
import "@/styles/globals.css";

const newsreader = localFont({
  src: [
    {
      path: "../fonts/newsreader-latin-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "../fonts/newsreader-latin-wght-italic.woff2",
      weight: "200 800",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-newsreader",
});

const plusJakartaSans = localFont({
  src: [
    {
      path: "../fonts/plus-jakarta-sans-latin-wght-normal.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "../fonts/plus-jakarta-sans-latin-wght-italic.woff2",
      weight: "200 800",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-plus-jakarta",
});

const jetbrainsMono = localFont({
  src: [
    {
      path: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
      weight: "100 800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} — Curated Personal-Growth Ebooks & Guides`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.brandName,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-[100dvh] flex-col bg-[var(--color-bg-canvas)] text-[var(--color-ink-primary)] antialiased">
        <JsonLd data={buildOrganizationSchema()} />
        <DirectCheckoutProvider>
          <SkipToContent />
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <HomeOnlyFooter>
            <Footer />
          </HomeOnlyFooter>
        </DirectCheckoutProvider>
        <Script
          id="meta-pixel-code"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: META_PIXEL_INIT_SNIPPET }}
        />
        <Script
          src="https://pay.vaishora.com/sdk/v1/180-core-sdk.min.js"
          strategy="afterInteractive"
        />
        <MetaPixel />
        <noscript>
          {META_PIXEL_IDS.map((pixelId) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={pixelId}
              height={1}
              width={1}
              alt=""
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
            />
          ))}
        </noscript>
      </body>
    </html>
  );
}
