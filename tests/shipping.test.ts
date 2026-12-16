import { describe, expect, it } from "vitest";
import { isFreeShipping, shippingFee } from "../src/shipping";

describe.skip("shippingFee", () => {
  it("is zero for no weight", () => expect(shippingFee(0, false)).toBe(0));
  it("is 100 up to 10 kg", () => expect(shippingFee(10, false)).toBe(100));
  it("is 200 above 10 kg", () => expect(shippingFee(11, false)).toBe(200));
  it("doubles for express", () => expect(shippingFee(5, true)).toBe(200));
});

describe.skip("isFreeShipping", () => {
  it("is free for a large order", () => expect(isFreeShipping(2001, false)).toBe(true));
  it("is not free when blocked", () => expect(isFreeShipping(2001, true)).toBe(false));
});
