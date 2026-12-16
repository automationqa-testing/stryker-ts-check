import { describe, expect, it } from "vitest";
import { MAX_ITEMS } from "../src/limits";

describe("limits", () => {
  it("keeps the maximum", () => expect(MAX_ITEMS).toBe(100));
});
