import { render, screen, within } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HomeOnlyFooter } from "@/components/layout/HomeOnlyFooter";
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

  it("renders SkipToContent, Header (Library + ₹799 CTA) without sidemenu, and HomeOnlyFooter", () => {
    render(
      <div>
        <SkipToContent />
        <Header />
        <main id="main-content" tabIndex={-1}>
          Content area
        </main>
        <HomeOnlyFooter>
          <Footer />
        </HomeOnlyFooter>
      </div>,
    );

    const skipLink = screen.getByRole("link", { name: "Skip to main content" });
    expect(skipLink).toHaveAttribute("href", "#main-content");

    const primaryNav = screen.getByRole("navigation", { name: "Primary" });
    const navLinks = within(primaryNav).getAllByRole("link");
    expect(navLinks).toHaveLength(1);
    expect(navLinks[0]).toHaveTextContent("Library");
    expect(navLinks[0]).toHaveAttribute("aria-current", "page");

    expect(
      screen.getByRole("button", { name: /₹799/i }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("button", { name: "Open navigation menu" }),
    ).not.toBeInTheDocument();

    // HomeOnlyFooter hides Footer when pathname is /library
    expect(screen.queryByRole("contentinfo")).not.toBeInTheDocument();

    // Direct Footer renders cleanly for Home route
    render(<Footer />);
    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByText(/Pending owner confirmation via \/contact/i),
    ).toBeInTheDocument();
  });
});
