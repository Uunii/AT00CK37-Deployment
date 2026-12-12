// Unit tests for isNumber() and inRange() in src/validation/numberValidationUtils.js.

import { describe, test, expect } from "@jest/globals";
import { isNumber, inRange } from "../../src/validation/numberValidationUtils.js";

describe("isNumber", () => {
  test.each([
    ["a whole price", 120],
    ["a price with cents", 49.99],
    ["zero", 0],
    ["a negative number", -15],
    ["a very small number", 0.0001],
    ["the largest safe integer", Number.MAX_SAFE_INTEGER]
  ])("returns true for %s", (_case, value) => {
    expect(isNumber(value)).toBe(true);
  });

  // Checks that values that are not numbers are rejected.
  test.each([
    ["NaN", NaN],
    ["a numeric string", "120"],
    ["an empty string", ""],
    ["null", null],
    ["undefined", undefined],
    ["a boolean", true],
    ["an array", [120]],
    ["an object", { price: 120 }],
    ["a BigInt", 120n]
  ])("returns false for %s", (_case, value) => {
    expect(isNumber(value)).toBe(false);
  });

  // Checks that NaN is rejected.
  test("returns false for the result of a failed conversion", () => {
    expect(isNumber(Number("abc"))).toBe(false);
  });

  // Checks that Infinity is accepted as a number.
  test("returns true for Infinity (use isFiniteNumber to reject it)", () => {
    expect(isNumber(Infinity)).toBe(true);
    expect(isNumber(-Infinity)).toBe(true);
  });
});

describe("inRange", () => {
  // Checks values inside, on and outside the limits of the range 1 to 5.
  test("accepts the lower limit", () => {
    expect(inRange(1, 1, 5)).toBe(true);
  });

  test("accepts the upper limit", () => {
    expect(inRange(5, 1, 5)).toBe(true);
  });

  test("accepts a value inside the range", () => {
    expect(inRange(3, 1, 5)).toBe(true);
  });

  test("rejects a value just below the range", () => {
    expect(inRange(0, 1, 5)).toBe(false);
  });

  test("rejects a value just above the range", () => {
    expect(inRange(6, 1, 5)).toBe(false);
  });

  // Checks decimal values.
  test("works with decimal values", () => {
    expect(inRange(4.99, 5, 10000)).toBe(false);
    expect(inRange(5.01, 5, 10000)).toBe(true);
    expect(inRange(10000.01, 5, 10000)).toBe(false);
  });

  test("works with negative ranges", () => {
    expect(inRange(-5, -10, -1)).toBe(true);
    expect(inRange(0, -10, -1)).toBe(false);
  });

  // Checks a range where min equals max.
  test("accepts the value when min and max are equal", () => {
    expect(inRange(3, 3, 3)).toBe(true);
    expect(inRange(4, 3, 3)).toBe(false);
  });

  // Checks that NaN is not inside a range.
  test("rejects NaN", () => {
    expect(inRange(NaN, 1, 5)).toBe(false);
  });

  test("always returns a boolean", () => {
    expect(typeof inRange(3, 1, 5)).toBe("boolean");
  });
});
