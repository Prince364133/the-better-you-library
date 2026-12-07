import { describe, expect, it } from "vitest";
import {
  buildGmailComposeUrl,
  buildMailtoUrl,
  formatContactDraftBody,
  formatContactSubject,
} from "@/lib/gmail";
import {
  validateCheckoutIntake,
  validateContactForm,
} from "@/lib/validation";

describe("Gmail Web Compose URL & mailto builders", () => {
  it("formats structured inquiry subjects and plain-text bodies accurately", () => {
    const subject = formatContactSubject("EPUB & Kindle Help", "Sam Rivera");
    expect(subject).toBe("[Better You Library] EPUB & Kindle Help — Sam Rivera");

    const body = formatContactDraftBody({
      fullName: "Sam Rivera",
      email: "sam@example.com",
      phone: "+1 555 867 5309",
      subjectLabel: "EPUB & Kindle Help",
      message: "Does the Kindle guide support Paperwhite 11th gen?",
      pageSource: "/contact",
    });

    expect(body).toContain("Name: Sam Rivera");
    expect(body).toContain("Email: sam@example.com");
    expect(body).toContain("Phone: +1 555 867 5309");
    expect(body).toContain("Submitted From: /contact");
    expect(body).toContain("Does the Kindle guide support Paperwhite 11th gen?");
  });

  it("builds valid percent-encoded Gmail compose and mailto URLs", () => {
    const gmail = buildGmailComposeUrl({
      to: "owner@example.com",
      subject: "Question & Help: EPUB Format",
      body: "Hello!\nLine 2 with spaces & symbols = clear?",
    });

    expect(gmail.truncated).toBe(false);
    expect(gmail.url).toMatch(
      /^https:\/\/mail\.google\.com\/mail\/\?view=cm&fs=1&to=/,
    );
    expect(gmail.url).toContain("to=owner%40example.com");
    expect(gmail.url).toContain("su=Question%20%26%20Help%3A%20EPUB%20Format");
    expect(gmail.url).not.toContain("+");

    const mailto = buildMailtoUrl({
      to: "owner@example.com",
      subject: "Question & Help",
      body: "Body line",
    });
    expect(mailto).toBe(
      "mailto:owner%40example.com?subject=Question%20%26%20Help&body=Body%20line",
    );
  });

  it("safely truncates overly long Gmail compose URLs without breaking query syntax", () => {
    const hugeMessage = "Reader feedback paragraph. ".repeat(150);
    const gmail = buildGmailComposeUrl({
      to: "owner@example.com",
      subject: "Long Note",
      body: hugeMessage,
    });

    expect(gmail.truncated).toBe(true);
    expect(gmail.url.length).toBeLessThanOrEqual(1900);
    expect(gmail.url).toContain("truncated");
  });
});

describe("Contact form field validation", () => {
  it("accepts clean valid inputs with blank optional phone", () => {
    const res = validateContactForm({
      fullName: "  Jordan Lee  ",
      email: "jordan@example.com ",
      phone: "",
      subjectReason: "author-licensing",
      message: "Hello! Interested in discussing non-exclusive anthology licensing.",
    });

    expect(res.valid).toBe(true);
    expect(res.errors).toEqual({});
    expect(res.normalized.fullName).toBe("Jordan Lee");
    expect(res.normalized.email).toBe("jordan@example.com");
  });

  it("returns actionable field errors on invalid inputs and invalid optional phones", () => {
    const res = validateContactForm({
      fullName: "A",
      email: "not-an-email",
      phone: "123",
      subjectReason: "",
      message: "Too short",
    });

    expect(res.valid).toBe(false);
    expect(res.errors.fullName).toBeDefined();
    expect(res.errors.email).toBeDefined();
    expect(res.errors.phone).toBeDefined();
    expect(res.errors.subjectReason).toBeDefined();
    expect(res.errors.message).toBeDefined();
  });
});

describe("Bundle checkout intake validation (Name, Phone, Email & Language)", () => {
  it("requires valid phone and returns normalized Hindi/English selection", () => {
    const invalid = validateCheckoutIntake({
      fullName: "A",
      phone: "123",
      email: "bad",
      preferredLanguage: "Hindi",
    });
    expect(invalid.valid).toBe(false);
    expect(invalid.errors.fullName).toBeDefined();
    expect(invalid.errors.phone).toBeDefined();
    expect(invalid.errors.email).toBeDefined();

    const ok = validateCheckoutIntake({
      fullName: "  Ananya Verma ",
      phone: "+91 98765 43210",
      email: "ananya@example.com",
      preferredLanguage: "Hindi",
    });
    expect(ok.valid).toBe(true);
    expect(ok.normalized).toEqual({
      fullName: "Ananya Verma",
      phone: "+91 98765 43210",
      email: "ananya@example.com",
      preferredLanguage: "Hindi",
    });
  });
});
