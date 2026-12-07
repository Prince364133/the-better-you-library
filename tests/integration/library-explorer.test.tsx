import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { LibraryExplorer } from "@/components/library/LibraryExplorer";

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
    this.setAttribute("open", "");
  });
  HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
    this.removeAttribute("open");
  });
});

describe("LibraryExplorer 2-up visual grid and chained Book -> Bundle bottom-sheet flow", () => {
  it("renders all 33 book cards in a 2-column mobile grid with covers", () => {
    const { container } = render(<LibraryExplorer />);

    const grid = container.querySelector(".grid-cols-2");
    expect(grid).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(33);
    expect(screen.getByAltText(/Atomic Habits by James Clear/i)).toBeInTheDocument();
  });

  it("opens BookDetailSheet on click, switches language, opens 3-Bundle selector with discount links to /bundle/[slug]", async () => {
    const user = userEvent.setup();
    render(<LibraryExplorer />);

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
        name: /Buy Now — Choose Bundle \(Hindi\)/i,
      }),
    );

    const pickerDialog = pagePicker();
    expect(pickerDialog).toHaveAttribute("open");
    expect(within(pickerDialog).getByText("₹499")).toBeInTheDocument();
    expect(within(pickerDialog).getByText("₹999")).toBeInTheDocument();
    expect(within(pickerDialog).getByText("₹1,499")).toBeInTheDocument();
    expect(within(pickerDialog).getByText("₹199")).toBeInTheDocument();
    expect(within(pickerDialog).getByText("35% OFF")).toBeInTheDocument();
    expect(within(pickerDialog).getByText("55% OFF")).toBeInTheDocument();
    expect(within(pickerDialog).getByText("30% OFF")).toBeInTheDocument();

    const iconicLink = within(pickerDialog).getByRole("link", {
      name: /The Iconic 15 \(Top Self-Help\)/i,
    });
    expect(iconicLink).toHaveAttribute("href", "/bundle/iconic-15-pack?lang=Hindi");
  });
});

function pagePicker() {
  return screen.getByRole("dialog", {
    name: /Choose a library bundle to buy/i,
  });
}
