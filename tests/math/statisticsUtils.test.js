// Unit tests for average() in src/math/statisticsUtils.js.

import { describe, test, expect } from "@jest/globals";
import { average } from "../../src/math/statisticsUtils.js";

describe("average", () => {
  // Checks averages of whole numbers.
  test("returns the average of whole ratings", () => {
    expect(average([4, 5])).toBe(4.5);
    expect(average([1, 2, 3, 4, 5])).toBe(3);
  });

  test("returns the only value for a single rating", () => {
    expect(average([5])).toBe(5);
  });

  test("returns the value when all ratings are equal", () => {
    expect(average([4, 4, 4, 4])).toBe(4);
  });

  // Checks an average that is not a whole number.
  test("returns a decimal average", () => {
    expect(average([4, 5, 5])).toBeCloseTo(4.667, 3);
  });

  // Checks decimal and negative input values.
  test("works with decimal values", () => {
    expect(average([0.1, 0.2, 0.3])).toBeCloseTo(0.2, 10);
  });

  test("works with negative values", () => {
    expect(average([-2, 2])).toBe(0);
    expect(average([-3, -6])).toBe(-4.5);
  });

  // Checks a long list of values.
  test("works with many values", () => {
    const ratings = Array.from({ length: 1000 }, (_, i) => (i % 5) + 1);
    expect(average(ratings)).toBe(3);
  });

  // Checks that an empty list does not throw and gives NaN.
  test("does not throw for an empty list", () => {
    expect(() => average([])).not.toThrow();
  });

  test("returns NaN for an empty list", () => {
    expect(average([])).toBeNaN();
  });

  // Checks that the input array is not changed.
  test("does not modify the input array", () => {
    const ratings = [5, 3, 4];
    average(ratings);
    expect(ratings).toEqual([5, 3, 4]);
  });
});
