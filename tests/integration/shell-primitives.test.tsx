import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipToContent } from "@/components/navigation/SkipToContent";
import { Accordion } from "@/components/ui/Accordion";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";

vi.mock("next/navigation", () => ({
  usePathname: () => "/library",
}));

beforeAll(() => {
  // jsdom does not natively implement HTMLDialogElement.showModal/close.
  HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
    this.setAttribute("open", "");
  });
  HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
    this.removeAttribute("open");
  });
});

describe("Phase 2 UI primitives and core responsive shell", () => {
  it("renders Button with type='button' default and ButtonLink with target href", () => {
    render(
      <div>
        <Button>Save Draft</Button>
        <ButtonLink href="/library" variant="secondary">
          Browse Library
        </ButtonLink>
      </div>,
    );

    const btn = screen.getByRole("button", { name: "Save Draft" });
    expect(btn).toHaveAttribute("type", "button");

    const link = screen.getByRole("link", { name: "Browse Library" });
    expect(link).toHaveAttribute("href", "/library");
  });

  it("renders Badge text and Alert live region roles without relying on color alone", () => {
    render(
      <div>
        <Badge tone="warning">PD Edition Review</Badge>
        <Alert tone="info" title="Preview notice">
          Digital checkout opens after verification.
        </Alert>
        <Alert tone="error" title="Form error">
          Please complete required fields.
        </Alert>
      </div>,
    );

    expect(screen.getByText("PD Edition Review")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Digital checkout opens after verification.",
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please complete required fields.",
    );
  });

  it("renders native Accordion details/summary without nested headings", () => {
    const { container } = render(
      <Accordion
        defaultOpenFirst
        items={[
          {
            id: "q1",
            question: "Are these full books?",
            answer: "Only verified rights-cleared editions enter the final library.",
          },
          {
            id: "q2",
            question: "Which formats?",
            answer: "PDF and EPUB.",
          },
        ]}
      />,
    );

    const summaries = container.querySelectorAll("summary");
    expect(summaries).toHaveLength(2);
    for (const summary of summaries) {
      expect(summary.querySelector("h1, h2, h3, h4, h5, h6")).toBeNull();
    }

    const detailsList = container.querySelectorAll("details");
    expect(detailsList[0]).toHaveAttribute("open");
    expect(detailsList[1]).not.toHaveAttribute("open");
  });

  it("wires Input, Select, and Textarea labels, hints, and error aria-describedby", () => {
    render(
      <form>
        <Input
          id="full-name"
          label="Full Name"
          hint="Enter your preferred contact name."
          required
        />
        <Select
          id="reason"
          label="Inquiry Reason"
          error="Please pick an inquiry reason."
          placeholderOption="Select one..."
          options={[{ value: "licensing", label: "Author Licensing" }]}
        />
        <Textarea id="notes" label="Notes" error="Message is too short." />
      </form>,
    );

    const nameInput = screen.getByLabelText(/Full Name/i);
    expect(nameInput).toHaveAttribute("aria-invalid", "false");
    expect(nameInput).toHaveAttribute("aria-describedby", "full-name-hint");

    const reasonSelect = screen.getByLabelText("Inquiry Reason");
    expect(reasonSelect).toHaveAttribute("aria-invalid", "true");
    expect(reasonSelect).toHaveAttribute("aria-describedby", "reason-error");
    expect(screen.getByText("Please pick an inquiry reason.")).toBeInTheDocument();

    const notesTextarea = screen.getByLabelText("Notes");
    expect(notesTextarea).toHaveAttribute("aria-invalid", "true");
    expect(notesTextarea).toHaveAttribute("aria-describedby", "notes-error");
  });

  it("renders SkipToContent, Header active nav state, MobileDrawer dialog toggle, and Footer", async () => {
    const user = userEvent.setup();

    render(
      <div>
        <SkipToContent />
        <Header />
        <main id="main-content" tabIndex={-1}>
          Content area
        </main>
        <Footer />
      </div>,
    );

    const skipLink = screen.getByRole("link", { name: "Skip to main content" });
    expect(skipLink).toHaveAttribute("href", "#main-content");

    const primaryNav = screen.getByRole("navigation", { name: "Primary" });
    const activeLink = within(primaryNav).getByRole("link", { name: "Library" });
    expect(activeLink).toHaveAttribute("aria-current", "page");

    const openMenuButton = screen.getByRole("button", {
      name: "Open navigation menu",
    });
    expect(openMenuButton).toHaveAttribute("aria-expanded", "false");

    await user.click(openMenuButton);
    expect(openMenuButton).toHaveAttribute("aria-expanded", "true");
    expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalled();

    const closeMenuButton = screen.getByRole("button", {
      name: "Close navigation menu",
    });
    await user.click(closeMenuButton);
    expect(HTMLDialogElement.prototype.close).toHaveBeenCalled();

    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByText(/Pending owner confirmation via \/contact/i)).toBeInTheDocument();
  });
});
