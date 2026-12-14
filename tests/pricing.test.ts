import { describe, expect, it } from "vitest";
import { discountRate, finalPrice } from "../src/pricing";

describe("discountRate", () => {
  it("gives 15% to a member at exactly 1000", () => expect(discountRate(1000, true)).toBe(0.15));
  it("gives 5% to a member just under 1000", () => expect(discountRate(999, true)).toBe(0.05));
  it("gives 5% to a non member at exactly 500", () => expect(discountRate(500, false)).toBe(0.05));
  it("gives 5% to a non member at 1000", () => expect(discountRate(1000, false)).toBe(0.05));
  it("gives nothing under 500", () => expect(discountRate(499, false)).toBe(0));
});

describe("top tier", () => {
  it("gives 20% to a member at exactly 5000", () => expect(discountRate(5000, true)).toBe(0.2));
});

describe("finalPrice", () => {
  it("applies the discount", () => expect(finalPrice(1000, true)).toBe(850));
  it("rejects a negative total", () => expect(() => finalPrice(-1, false)).toThrow("total must not be negative"));
  it("accepts zero", () => expect(finalPrice(0, false)).toBe(0));
});
