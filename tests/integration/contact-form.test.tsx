import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/forms/ContactForm";

describe("ContactForm validation, Gmail Compose auto-open & popup-blocked fallback", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows explicit [MISSING_OWNER_INPUT] guard and focus-moves on invalid submit when email is null", async () => {
    const user = userEvent.setup();
    render(<ContactForm supportEmail={null} />);

    expect(screen.getByText(/\[MISSING_OWNER_INPUT\]/i)).toBeInTheDocument();

    const submitButton = screen.getByRole("button", {
      name: /Validate & Prepare Message/i,
    });
    await user.click(submitButton);

    const nameInput = screen.getByLabelText(/Full Name/i);
    expect(nameInput).toHaveAttribute("aria-invalid", "true");
    expect(document.activeElement).toBe(nameInput);
    expect(screen.getByRole("alert")).toHaveTextContent(/Please fix/i);
  });

  it("opens prefilled Gmail draft automatically on valid submit and renders fallback + copy feedback", async () => {
    const user = userEvent.setup();

    const openSpy = vi
      .spyOn(window, "open")
      .mockReturnValue({ closed: false } as unknown as Window);
    const writeTextSpy = vi.fn(async () => undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextSpy },
      configurable: true,
    });

    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          leadSynced: true,
          message: "Inquiry logged cleanly with our support desk.",
        }),
        { status: 201 },
      ),
    );

    render(<ContactForm supportEmail="support@example.test" />);

    await user.type(screen.getByLabelText(/Full Name/i), "Jordan Reader");
    await user.type(screen.getByLabelText(/Email Address/i), "jordan@example.com");
    await user.type(
      screen.getByLabelText(/Your Message/i),
      "Can you share more on Apple Books EPUB compatibility?",
    );

    await user.click(
      screen.getByRole("button", { name: /Open Prefilled Gmail Draft/i }),
    );

    await waitFor(() => {
      expect(openSpy).toHaveBeenCalledTimes(1);
    });

    const openedUrl = String(openSpy.mock.calls[0]?.[0] ?? "");
    expect(openedUrl).toContain(
      "https://mail.google.com/mail/?view=cm&fs=1&to=support%40example.test",
    );
    expect(openSpy.mock.calls[0]?.[1]).toBe("_blank");
    expect(openSpy.mock.calls[0]?.[2]).toBe("noopener,noreferrer");

    expect(
      await screen.findByText(/Your prefilled draft has been opened in Gmail/i),
    ).toBeInTheDocument();

    const gmailLink = screen.getByRole("link", { name: /Open in Gmail/i });
    expect(gmailLink).toHaveAttribute("href", openedUrl);

    const mailtoLink = screen.getByRole("link", {
      name: /Open Default Email App/i,
    });
    expect(mailtoLink.getAttribute("href")).toMatch(
      /^mailto:support%40example\.test\?subject=/,
    );

    const copyBtn = screen.getByRole("button", {
      name: /Copy Message to Clipboard/i,
    });
    await user.click(copyBtn);
    expect(writeTextSpy).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Copied!" })).toBeInTheDocument();
  });

  it("switches immediately to popup-blocked guidance when window.open returns null", async () => {
    const user = userEvent.setup();

    vi.spyOn(window, "open").mockReturnValue(null);
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({ ok: true, leadSynced: false, message: "Skipped CRM" }),
        { status: 200 },
      ),
    );

    render(<ContactForm supportEmail="support@example.test" />);

    await user.type(screen.getByLabelText(/Full Name/i), "Casey Morgan");
    await user.type(screen.getByLabelText(/Email Address/i), "casey@example.com");
    await user.type(
      screen.getByLabelText(/Your Message/i),
      "Testing popup blocker recovery message path.",
    );

    await user.click(
      screen.getByRole("button", { name: /Open Prefilled Gmail Draft/i }),
    );

    expect(
      await screen.findByText(/Gmail popup was blocked by your browser/i),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Open in Gmail/i })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Open Default Email App/i }),
    ).toBeInTheDocument();
  });
});
