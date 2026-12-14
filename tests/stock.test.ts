import { describe, expect, it } from "vitest";
import { stockLabel } from "../src/stock";

// Weak on purpose: only one case, so stryker-ts reports survivors and a weak function.
describe("stockLabel", () => {
  it("shows available for a large count", () => expect(stockLabel(50)).toBe("available"));
});
