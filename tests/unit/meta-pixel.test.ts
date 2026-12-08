import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildPurchaseEventId,
  clearPurchaseDedupeMemoryForTests,
  trackMetaEvent,
  trackPurchaseOnce,
} from "@/lib/meta-pixel";

describe("Meta Pixel Purchase deduplication", () => {
  beforeEach(() => {
    clearPurchaseDedupeMemoryForTests();
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  afterEach(() => {
    delete window.fbq;
    vi.restoreAllMocks();
  });

  it("passes eventID to fbq on trackMetaEvent and logs Purchase once per orderId across reloads", () => {
    const fbqSpy = vi.fn();
    window.fbq = fbqSpy as unknown as Window["fbq"];
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    expect(buildPurchaseEventId("ord_101")).toBe("purchase_ord_101");

    trackMetaEvent(
      "AddPaymentInfo",
      { value: 199, currency: "INR" },
      { eventID: "add_payment_1" },
    );
    expect(fbqSpy).toHaveBeenCalledWith(
      "track",
      "AddPaymentInfo",
      { value: 199, currency: "INR" },
      { eventID: "add_payment_1" },
    );

    const first = trackPurchaseOnce("ord_101", { value: 199, currency: "INR" });
    expect(first).toEqual({ fired: true, eventID: "purchase_ord_101" });
    expect(fbqSpy).toHaveBeenLastCalledWith(
      "track",
      "Purchase",
      { value: 199, currency: "INR" },
      { eventID: "purchase_ord_101" },
    );
    expect(logSpy).toHaveBeenCalledWith("Purchase fired", "purchase_ord_101");
    expect(window.localStorage.getItem("purchase_fired_ord_101")).toBe("true");
    expect(window.sessionStorage.getItem("purchase_fired_ord_101")).toBe("true");

    // Duplicate call in same mount
    const second = trackPurchaseOnce("ord_101", { value: 199, currency: "INR" });
    expect(second).toEqual({ fired: false, eventID: "purchase_ord_101" });

    // Simulate full page reload (in-memory Set cleared, localStorage/sessionStorage retained)
    clearPurchaseDedupeMemoryForTests();
    const afterReload = trackPurchaseOnce("ord_101", {
      value: 199,
      currency: "INR",
    });
    expect(afterReload).toEqual({ fired: false, eventID: "purchase_ord_101" });

    // Even if sessionStorage is cleared, localStorage still guards against duplicate firing
    window.sessionStorage.clear();
    clearPurchaseDedupeMemoryForTests();
    const afterSessionClear = trackPurchaseOnce("ord_101", {
      value: 199,
      currency: "INR",
    });
    expect(afterSessionClear).toEqual({
      fired: false,
      eventID: "purchase_ord_101",
    });

    // Different orderId fires cleanly with its own eventID
    const nextOrder = trackPurchaseOnce("ord_202", {
      value: 199,
      currency: "INR",
    });
    expect(nextOrder).toEqual({ fired: true, eventID: "purchase_ord_202" });

    const purchaseCalls = fbqSpy.mock.calls.filter(
      (call) => call[1] === "Purchase",
    );
    expect(purchaseCalls).toHaveLength(2);
  });

  it("never fires Purchase when orderId is empty", () => {
    const fbqSpy = vi.fn();
    window.fbq = fbqSpy as unknown as Window["fbq"];

    const res = trackPurchaseOnce("   ", { value: 199, currency: "INR" });
    expect(res.fired).toBe(false);
    expect(fbqSpy).not.toHaveBeenCalled();
  });
});
