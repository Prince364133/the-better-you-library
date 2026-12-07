import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import AboutPage from "@/app/about/page";
import BundlePage from "@/app/bundle/page";
import CheckoutSuccessPage from "@/app/checkout/success/page";
import ContactPage from "@/app/contact/page";
import CopyrightPage from "@/app/copyright/page";
import FaqPage from "@/app/faq/page";
import HomePage from "@/app/page";
import TermsPage from "@/app/terms/page";
import { BundleCheckoutIntake } from "@/components/checkout/BundleCheckoutIntake";
import { BundleDetailClient } from "@/components/bundle/BundleDetailClient";
import { libraryCatalog } from "@/data/books";
import { getBooksForBundle, offerTiers } from "@/data/packages";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
}));

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
    this.setAttribute("open", "");
  });
  HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
    this.removeAttribute("open");
  });
});

describe("App Router pages single-h1, 3-bundle INR showcase, honesty & checkout intake", () => {
  it("renders HomePage with single h1, 3 INR bundles, and both curated collections", () => {
    render(<HomePage />);

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(/A better life begins with a better read/i);

    expect(screen.getByRole("heading", { name: "The Iconic 15" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The Hidden Shelf" })).toBeInTheDocument();
    expect(screen.getAllByText(/₹199/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/₹499/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/₹999/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/₹1,499/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("renders BundlePage with all 4 discount packages linking to /bundle/[slug] and zero Drive URLs", async () => {
    const user = userEvent.setup();
    const { container } = render(<BundlePage />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText("35% OFF")).toBeInTheDocument();
    expect(screen.getByText("40% OFF")).toBeInTheDocument();
    expect(screen.getByText("55% OFF")).toBeInTheDocument();
    expect(screen.getByText("30% OFF")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Buy Iconic 15/i }),
    ).toHaveAttribute("href", "/bundle/iconic-15-pack");
    expect(
      screen.getByRole("link", {
        name: /Buy Hidden Shelf/i,
      }),
    ).toHaveAttribute("href", "/bundle/hidden-shelf-pack");
    expect(
      screen.getByRole("link", { name: /Buy Complete 29/i }),
    ).toHaveAttribute("href", "/bundle/complete-29-library");
    expect(
      screen.getByRole("link", { name: /Buy Timeless 4/i }),
    ).toHaveAttribute("href", "/bundle/timeless-classics-pack");
    expect(container.innerHTML).not.toContain("drive.google.com");

    const bundle = offerTiers[2];
    const books = getBooksForBundle(bundle, libraryCatalog);
    render(<BundleDetailClient bundle={bundle} books={books} />);

    expect(
      screen.getByRole("region", { name: /Scrollable row of 29 books/i }),
    ).toBeInTheDocument();

    const buyBar = screen.getByRole("region", {
      name: /Quick bundle purchase bar/i,
    });
    const buyBtn = buyBar.querySelector("button");
    expect(buyBtn).toBeInTheDocument();
    if (buyBtn) {
      await user.click(buyBtn);
    }

    expect(
      screen.getByRole("dialog", { name: /Enter details for 180 Pay checkout/i }),
    ).toHaveAttribute("open");
  });

  it("validates Name, Phone, Email & Language on BundleCheckoutIntake without faking payment", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true, message: "Saved CRM intent" }), {
          status: 201,
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: false,
            error: "Live checkout paused during pre-launch review.",
          }),
          { status: 503 },
        ),
      );

    render(
      <BundleCheckoutIntake
        bundle={offerTiers[2]}
        initialLanguage="English"
        liveCheckoutEnabled={false}
      />,
    );

    const buyButton = screen.getByRole("button", {
      name: /Buy Now — ₹1,499 \(English\)/i,
    });
    await user.click(buyButton);
    expect(screen.getByRole("alert")).toHaveTextContent(/Please fix 3/i);

    await user.type(screen.getByLabelText(/Full Name/i), "Aarav Sharma");
    await user.type(screen.getByLabelText(/Phone Number/i), "+91 98765 43210");
    await user.type(screen.getByLabelText(/Email Address/i), "aarav@example.com");
    await user.click(screen.getByRole("button", { name: /Hindi/i }));

    await user.click(
      screen.getByRole("button", { name: /Buy Now — ₹1,499 \(Hindi\)/i }),
    );

    expect(
      await screen.findByText(/Pre-Launch Order Intent Saved/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Aarav Sharma/i)).toBeInTheDocument();
  });

  it("renders AboutPage, FaqPage, ContactPage, and CheckoutSuccessPage cleanly with single h1 each", () => {
    const aboutView = render(<AboutPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    aboutView.unmount();

    const faqView = render(<FaqPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    faqView.unmount();

    const contactView = render(<ContactPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    contactView.unmount();

    const successView = render(<CheckoutSuccessPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(/Delivery Access Locked/i)).toBeInTheDocument();
    expect(successView.container.innerHTML).not.toContain("drive.google.com");
  });

  it("renders Draft Legal pages explicitly flagging [MISSING_OWNER_INPUT] placeholders", () => {
    const termsView = render(<TermsPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getAllByText(/\[MISSING_OWNER_INPUT:/i).length,
    ).toBeGreaterThanOrEqual(3);
    termsView.unmount();

    render(<CopyrightPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(/How to Win Friends/i)).toBeInTheDocument();
  });
});
