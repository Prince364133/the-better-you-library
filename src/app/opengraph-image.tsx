import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt =
  "The Better You Library — The Iconic 15 and The Hidden Shelf curated personal-growth digital collection";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF6F5",
          padding: "56px 64px",
          border: "14px solid #8F1D22",
          color: "#1B1618",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#8F1D22",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            <span>THE BETTER YOU • LIBRARY</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "8px",
              backgroundColor: "#8F1D22",
              color: "#FAF6F5",
              fontSize: "20px",
              fontWeight: 600,
              fontFamily: "system-ui, sans-serif",
            }}
          >
            ENGLISH &amp; HINDI • PDF + EPUB
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#1B1618",
              maxWidth: "960px",
            }}
          >
            {siteConfig.tagline}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              lineHeight: 1.4,
              color: "#5A4E52",
              maxWidth: "880px",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            {`${siteConfig.secondaryTagline} Available in 15-Book, 14-Book, and Complete 29-Book English & Hindi bundles.`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E5DBDA",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#8F1D22",
            fontWeight: 600,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          <span>15 Books (₹499)</span>
          <span>•</span>
          <span>14 Books (₹999)</span>
          <span>•</span>
          <span>All 29 Books (₹1,499)</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
