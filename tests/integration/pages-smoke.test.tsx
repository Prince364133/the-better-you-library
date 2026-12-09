import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import AboutPage from "@/app/about/page";
import CheckoutSuccessPage from "@/app/checkout/success/page";
import ContactPage from "@/app/contact/page";
import CopyrightPage from "@/app/copyright/page";
import FaqPage from "@/app/faq/page";
import HomePage from "@/app/page";
import LibraryPage from "@/app/library/page";
import TermsPage from "@/app/terms/page";
import { BundleCheckoutIntake } from "@/components/checkout/BundleCheckoutIntake";
import { DirectCheckoutProvider } from "@/components/checkout/DirectCheckoutProvider";
import { completeLibraryOffer } from "@/data/packages";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/library",
}));

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
    this.setAttribute("open", "");
  });
  HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
    this.removeAttribute("open");
  });
});

describe("App Router pages single-h1, ₹199 single-offer showcase, honesty & strict payment gate", () => {
  it("renders HomePage with single h1, 2027 psychology visuals, ₹199 single offer, all 33 ebooks, and zero Drive URLs", () => {
    const { container } = render(
      <DirectCheckoutProvider>
        <HomePage />
      </DirectCheckoutProvider>,
    );

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(/A better life begins with a better read/i);

    expect(screen.getByText(/Start your 2027 year/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /1% Better Every Day in 2027/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The Iconic 15" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The Hidden Shelf" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Classic Mind & Wealth Editions/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/₹199/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/₹1,999/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(container.innerHTML).toContain("hero-better-you-library-199.jpg");
    expect(container.innerHTML).toContain("blue-33-ebooks-199.jpg");
    expect(container.innerHTML).toContain("dont-repeat-2026-habits-portrait-199.jpg");
    expect(container.innerHTML).toContain("your-next-level-stairs-199.jpg");
    expect(container.innerHTML).toContain("stop-scrolling-start-growing-wide-199.jpg");
    expect(container.innerHTML).toContain("reader-ipad-devices.png");
    expect(container.innerHTML).toContain("which-version-2027-199.jpg");
    expect(container.innerHTML).toContain("your-next-chapter-signpost.png");
    expect(container.innerHTML).toContain("reels/mindset-shift/master.m3u8");
    expect(container.innerHTML).toContain("reels/mirror-transformation/master.m3u8");
    expect(container.innerHTML).toContain("reels/next-chapter-doors/master.m3u8");
    expect(container.innerHTML).not.toContain("hero-better-you-library.png");
    expect(container.innerHTML).not.toContain("drive.google.com");
  });

  it("renders LibraryPage cleanly with all 33 ebooks, universal ₹199 bar, and zero Drive URLs", () => {
    const { container } = render(
      <DirectCheckoutProvider>
        <LibraryPage />
      </DirectCheckoutProvider>,
    );

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(33);
    expect(container.innerHTML).toContain("stop-scrolling-start-growing-wide-199.jpg");
    expect(
      screen.getByRole("region", { name: /Buy all 33 ebooks bar/i }),
    ).toBeInTheDocument();
    expect(container.innerHTML).not.toContain("drive.google.com");
  });

  it("validates Name, Phone, Email & Language on BundleCheckoutIntake for ₹199 without faking payment", async () => {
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
        bundle={completeLibraryOffer}
        initialLanguage="English"
        liveCheckoutEnabled={false}
      />,
    );

    const buyButton = screen.getByRole("button", {
      name: /Buy Now — ₹199 \(English\)/i,
    });
    await user.click(buyButton);
    expect(screen.getByRole("alert")).toHaveTextContent(/Please fix 3/i);

    await user.type(screen.getByLabelText(/Full Name/i), "Aarav Sharma");
    await user.type(screen.getByLabelText(/Phone Number/i), "+91 98765 43210");
    await user.type(screen.getByLabelText(/Email Address/i), "aarav@example.com");
    await user.click(screen.getByRole("button", { name: /Hindi/i }));

    await user.click(
      screen.getByRole("button", { name: /Buy Now — ₹199 \(Hindi\)/i }),
    );

    expect(
      await screen.findByText(/Pre-Launch Order Intent Saved/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Aarav Sharma/i)).toBeInTheDocument();
  });

  it("renders AboutPage, FaqPage, ContactPage, and strictly blocks unpaid CheckoutSuccessPage access", () => {
    const aboutView = render(<AboutPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(aboutView.container.innerHTML).toContain("dont-repeat-2026-crossroads-wide-199.jpg");
    aboutView.unmount();

    const faqView = render(<FaqPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(faqView.container.innerHTML).toContain("dont-repeat-2026-library-portrait-199.jpg");
    faqView.unmount();

    const contactView = render(<ContactPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(contactView.container.innerHTML).toContain("your-next-level-stairs-199.jpg");
    contactView.unmount();

    const successView = render(<CheckoutSuccessPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(/Delivery Access Locked/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /Download All 33 Ebooks/i }),
    ).not.toBeInTheDocument();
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
  });

  it(
    "tracks Meta Pixel InitiateCheckout and Lead events on bottom-sheet flow and never leaks Purchase when unpaid",
    async () => {
      const fbqSpy = vi.fn();
      window.fbq = fbqSpy as unknown as Window["fbq"];

      const user = userEvent.setup();
      const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
        new Response(JSON.stringify({ ok: true, message: "Saved" }), {
          status: 201,
        }),
      );

      render(
        <DirectCheckoutProvider>
          <HomePage />
        </DirectCheckoutProvider>,
      );

      await user.click(
        screen.getByRole("button", { name: /Get Instant Access — Buy All 33 Ebooks/i }),
      );
      expect(fbqSpy).toHaveBeenCalledWith(
        "track",
        "InitiateCheckout",
        expect.objectContaining({ value: 199, currency: "INR" }),
      );

      await user.type(screen.getByLabelText(/Full Name/i), "Neha Verma");
      await user.type(screen.getByLabelText(/Phone Number/i), "+91 98765 43210");
      await user.type(screen.getByLabelText(/Email Address/i), "neha@example.com");
      await user.click(
        screen.getByRole("button", { name: /Pay ₹199 with 180 Pay/i }),
      );
      expect(fbqSpy).toHaveBeenCalledWith(
        "track",
        "Lead",
        expect.objectContaining({ value: 199, currency: "INR" }),
      );
      expect(fbqSpy).not.toHaveBeenCalledWith("track", "Purchase", expect.anything());
      fetchSpy.mockRestore();
    },
    15_000,
  );

  it("requires a server-created sessionId before launching 180 Pay and never opens client-only cs_ fallback on session error", async () => {
    const user = userEvent.setup();
    const checkoutSpy = vi.fn();
    window.OneEighty = { pay: { checkout: checkoutSpy } };

    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      // 1st attempt: /api/leads + /api/checkout/session (502 failure)
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true, message: "Lead saved" }), {
          status: 201,
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ ok: false, error: "180 Pay API error" }),
          { status: 502 },
        ),
      )
      // 2nd attempt: /api/leads + /api/checkout/session (201 success with real UUID)
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true, message: "Lead saved" }), {
          status: 201,
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            sessionId: "a825cb33-2f4b-4b5f-8ecc-fc9499bef322",
            checkoutUrl:
              "https://pay.vaishora.com/checkout/a825cb33-2f4b-4b5f-8ecc-fc9499bef322",
          }),
          { status: 201 },
        ),
      );

    render(
      <BundleCheckoutIntake
        bundle={completeLibraryOffer}
        initialLanguage="English"
        liveCheckoutEnabled={true}
      />,
    );

    await user.type(screen.getByLabelText(/Full Name/i), "Rohan Mehta");
    await user.type(screen.getByLabelText(/Phone Number/i), "+91 98765 43210");
    await user.type(screen.getByLabelText(/Email Address/i), "rohan@example.com");

    const submitBtn = screen.getByRole("button", {
      name: /Buy Now — ₹199 \(English\)/i,
    });
    await user.click(submitBtn);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      /180 Pay API error/i,
    );
    expect(checkoutSpy).not.toHaveBeenCalled();

    await user.click(submitBtn);
    expect(checkoutSpy).toHaveBeenCalledTimes(1);
    expect(checkoutSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        sessionId: "a825cb33-2f4b-4b5f-8ecc-fc9499bef322",
        amount: 199,
        currency: "INR",
      }),
    );

    delete window.OneEighty;
    fetchSpy.mockRestore();
  });
});
