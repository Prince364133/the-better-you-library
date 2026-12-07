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

describe("LibraryExplorer interactive filtering, WAI-ARIA tabs, language sheet & recovery", () => {
  it("renders all 33 records initially and supports WAI-ARIA tab selection + keyboard arrows", async () => {
    const user = userEvent.setup();
    render(<LibraryExplorer />);

    expect(screen.getByText(/Showing/i).textContent).toContain("33");

    const iconicTab = screen.getByRole("tab", { name: /The Iconic 15/i });
    const hiddenTab = screen.getByRole("tab", { name: /The Hidden Shelf/i });

    await user.click(iconicTab);
    expect(iconicTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Showing/i).textContent).toContain("15");

    iconicTab.focus();
    await user.keyboard("{ArrowRight}");
    expect(hiddenTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Showing/i).textContent).toContain("14");
  });

  it("opens BookDetailSheet on click with English / Hindi toggle and bundle link sync", async () => {
    const user = userEvent.setup();
    render(<LibraryExplorer initialCollectionParam="hidden-shelf" />);

    const detailButtons = screen.getAllByRole("button", {
      name: /View Details & Select Language/i,
    });
    await user.click(detailButtons[0]);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("open");

    const hindiButton = within(dialog).getByRole("button", {
      name: /Hindi/i,
    });
    await user.click(hindiButton);

    expect(hindiButton).toHaveAttribute("aria-pressed", "true");
    expect(
      within(dialog).getByText("Hindi Edition", { exact: true }),
    ).toBeInTheDocument();

    const bundleLink = within(dialog).getByRole("link", {
      name: /14-Book Bundle \(₹999\) — Hindi/i,
    });
    expect(bundleLink).toHaveAttribute("href", "/bundle/hidden-shelf-pack?lang=Hindi");

    await user.click(
      within(dialog).getByRole("button", { name: "Close book details" }),
    );
    expect(HTMLDialogElement.prototype.close).toHaveBeenCalled();
  });

  it("filters by search query and resets cleanly from empty results", async () => {
    const user = userEvent.setup();
    render(<LibraryExplorer />);

    const searchInput = screen.getByLabelText(
      /Search titles, authors, or takeaways/i,
    );

    await user.type(searchInput, "Marcus Aurelius");
    expect(screen.getByRole("heading", { name: "Meditations" })).toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, "zzzz-nonexistent-title");

    expect(
      screen.getByRole("heading", {
        name: /No titles match your current filters/i,
      }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset All Filters" }));
    expect(screen.getByText(/Showing/i).textContent).toContain("33");
  }, 15_000);

  it("shows honest 0-title empty state when filtering by Cleared & Approved", async () => {
    const user = userEvent.setup();
    render(<LibraryExplorer />);

    const select = screen.getByLabelText("Rights clearance filter");
    await user.selectOptions(select, "approved-only");

    expect(
      screen.getByText(/Zero catalog titles have final dual-jurisdiction/i),
    ).toBeInTheDocument();
  });
});
