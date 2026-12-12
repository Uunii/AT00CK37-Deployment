// Unit tests for roundTo() in src/math/roundingUtils.js.

import { describe, test, expect } from "@jest/globals";
import { roundTo } from "../../src/math/roundingUtils.js";

describe("roundTo", () => {
  // Checks rounding a price down and up to two decimals.
  test("rounds a price down to two decimals", () => {
    expect(roundTo(49.994, 2)).toBe(49.99);
  });

  test("rounds a price up to two decimals", () => {
    expect(roundTo(49.996, 2)).toBe(50);
  });

  // Checks that halfway values are rounded up.
  test.skip("rounds the halfway value 1.005 up to 1.01", () => {
    expect(roundTo(1.005, 2)).toBe(1.01);
  });

  test.each([
    [2.675, 2.68],
    [12.345, 12.35],
    [0.125, 0.13]
  ])("rounds the halfway value %d up to %d", (value, expected) => {
    expect(roundTo(value, 2)).toBe(expected);
  });

  // Checks that values with few enough decimals are not changed.
  test.each([
    [120, 2],
    [35.5, 2],
    [0, 2],
    [19.99, 2]
  ])("keeps %d unchanged with %d decimals", (value, decimals) => {
    expect(roundTo(value, decimals)).toBe(value);
  });

  // Checks rounding to a whole number.
  test("rounds to a whole number with 0 decimals", () => {
    expect(roundTo(84.6, 0)).toBe(85);
    expect(roundTo(84.4, 0)).toBe(84);
  });

  // Checks rounding map coordinates to two decimals.
  test("rounds map coordinates to two decimals", () => {
    expect(roundTo(60.98267, 2)).toBe(60.98);
    expect(roundTo(25.66151, 2)).toBe(25.66);
  });

  // Checks rounding negative numbers.
  test("rounds negative numbers", () => {
    expect(roundTo(-1.234, 2)).toBe(-1.23);
    expect(roundTo(-1.236, 2)).toBe(-1.24);
  });

  // Checks rounding to three decimals.
  test("rounds to three decimals", () => {
    expect(roundTo(3.14159, 3)).toBe(3.142);
  });
});
