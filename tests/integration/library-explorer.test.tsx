import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { LibraryExplorer } from "@/components/library/LibraryExplorer";
import { DirectCheckoutProvider } from "@/components/checkout/DirectCheckoutProvider";

vi.mock("next/navigation", () => ({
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

describe("LibraryExplorer 6-up/2-up visual grid and direct Book -> ₹199 Checkout flow", () => {
  it("renders all 33 ebook cards with covers and bottom ₹199 bar", () => {
    const { container } = render(
      <DirectCheckoutProvider>
        <LibraryExplorer />
      </DirectCheckoutProvider>,
    );

    const grid = container.querySelector(".grid-cols-2");
    expect(grid).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(33);
    expect(screen.getByAltText(/Atomic Habits by James Clear/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Buy All 33 — ₹199/i }),
    ).toBeInTheDocument();
  });

  it("opens BookDetailSheet on click, switches language, and directly opens Order Details ₹199 Checkout Form", async () => {
    const user = userEvent.setup();
    render(
      <DirectCheckoutProvider>
        <LibraryExplorer />
      </DirectCheckoutProvider>,
    );

    await user.click(
      screen.getByRole("button", { name: /Atomic Habits/i }),
    );

    const detailDialog = screen.getByRole("dialog", { name: /Atomic Habits details/i });
    expect(detailDialog).toHaveAttribute("open");

    const hindiButton = within(detailDialog).getByRole("button", {
      name: /Hindi/i,
    });
    await user.click(hindiButton);
    expect(hindiButton).toHaveAttribute("aria-pressed", "true");

    await user.click(
      within(detailDialog).getByRole("button", {
        name: /Buy All 33 Ebooks — ₹199 \(Hindi\)/i,
      }),
    );

    const checkoutDialog = screen.getByRole("dialog", {
      name: /Enter details for 180 Pay checkout/i,
    });
    expect(checkoutDialog).toHaveAttribute("open");
    expect(
      within(checkoutDialog).getByRole("button", { name: /Pay ₹199 with 180 Pay/i }),
    ).toBeInTheDocument();
  });
});
