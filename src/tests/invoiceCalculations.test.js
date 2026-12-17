import { describe, it, expect } from "vitest";
import { calculateTotal } from "../utils/invoiceCalculations";

describe("calculateTotal", () => {
  it.each([
    [100, 0.1, "110.00"],
    [100, 0.2, "120.00"],
    [50, 0, "50.00"],
    [0, 0.2, "0.00"],
    [19.99, 0.2, "23.99"], // 23.988 rounds up
    [10, 0.05, "10.50"],
    [1000000, 0.15, "1150000.00"],
    [33.33, 0.07, "35.66"], // 35.6631 rounds down
  ])("amount %s with tax %s gives %s", (amount, taxRate, expected) => {
    expect(calculateTotal(amount, taxRate)).toBe(expected);
  });

  it("always returns a string with two decimals", () => {
    const total = calculateTotal(7, 0.1);
    expect(typeof total).toBe("string");
    expect(total).toMatch(/^\d+\.\d{2}$/);
  });
});
