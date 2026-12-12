// Unit tests for isBefore() and differenceInDays() in src/dates/compareDateUtils.js.

import { describe, test, expect } from "@jest/globals";
import { isBefore, differenceInDays } from "../../src/dates/compareDateUtils.js";

describe("isBefore", () => {
  const morning = new Date(Date.UTC(2026, 11, 1, 9, 0, 0));
  const evening = new Date(Date.UTC(2026, 11, 1, 18, 0, 0));

  // Checks an earlier, a later and an equal date.
  test("returns true when the first date is earlier", () => {
    expect(isBefore(morning, evening)).toBe(true);
  });

  test("returns false when the first date is later", () => {
    expect(isBefore(evening, morning)).toBe(false);
  });

  test("returns false when the dates are equal", () => {
    expect(isBefore(morning, new Date(morning.getTime()))).toBe(false);
  });

  // Checks a difference of one millisecond.
  test("detects a difference of one millisecond", () => {
    const later = new Date(morning.getTime() + 1);
    expect(isBefore(morning, later)).toBe(true);
    expect(isBefore(later, morning)).toBe(false);
  });

  // Checks dates in different years.
  test("compares dates in different years", () => {
    expect(isBefore(new Date(Date.UTC(2025, 11, 31)), new Date(Date.UTC(2026, 0, 1)))).toBe(true);
  });

  // Checks a code before and after its expiry time.
  test("code is valid before it expires and invalid after", () => {
    const expiresAt = new Date(Date.UTC(2026, 11, 1, 10, 10, 0));
    expect(isBefore(new Date(Date.UTC(2026, 11, 1, 10, 5, 0)), expiresAt)).toBe(true);
    expect(isBefore(new Date(Date.UTC(2026, 11, 1, 10, 15, 0)), expiresAt)).toBe(false);
  });

  // Checks that the dates are not changed.
  test("does not modify the dates", () => {
    const a = new Date(morning.getTime());
    const b = new Date(evening.getTime());
    isBefore(a, b);
    expect(a.getTime()).toBe(morning.getTime());
    expect(b.getTime()).toBe(evening.getTime());
  });
});

describe("differenceInDays", () => {
  // Checks the same moment, one day and one week.
  test("returns 0 for the same moment", () => {
    const date = new Date(Date.UTC(2026, 11, 1));
    expect(differenceInDays(date, new Date(date.getTime()))).toBe(0);
  });

  test("returns 1 for one day apart", () => {
    expect(differenceInDays(new Date(Date.UTC(2026, 11, 2)), new Date(Date.UTC(2026, 11, 1)))).toBe(1);
  });

  test("returns 7 for one week apart", () => {
    expect(differenceInDays(new Date(Date.UTC(2026, 11, 8)), new Date(Date.UTC(2026, 11, 1)))).toBe(7);
  });

  // Checks a negative difference and part of a day.
  test("returns a negative number when the first date is earlier", () => {
    expect(differenceInDays(new Date(Date.UTC(2026, 11, 1)), new Date(Date.UTC(2026, 11, 8)))).toBe(-7);
  });

  test("returns a fraction for part of a day", () => {
    const start = new Date(Date.UTC(2026, 11, 1, 0, 0, 0));
    const halfDayLater = new Date(Date.UTC(2026, 11, 1, 12, 0, 0));
    expect(differenceInDays(halfDayLater, start)).toBe(0.5);
  });

  // Checks a month boundary and leap years.
  test("counts across a month boundary", () => {
    expect(differenceInDays(new Date(Date.UTC(2027, 0, 1)), new Date(Date.UTC(2026, 11, 1)))).toBe(31);
  });

  test("counts the leap day in a leap year", () => {
    expect(differenceInDays(new Date(Date.UTC(2028, 2, 1)), new Date(Date.UTC(2028, 1, 1)))).toBe(29);
    expect(differenceInDays(new Date(Date.UTC(2028, 0, 1)), new Date(Date.UTC(2027, 0, 1)))).toBe(365);
    expect(differenceInDays(new Date(Date.UTC(2029, 0, 1)), new Date(Date.UTC(2028, 0, 1)))).toBe(366);
  });

  // Checks the number of days in 18 years (6574 days including 4 leap days).
  test("gives the right number of days for an 18-year-old", () => {
    const birthDate = new Date(Date.UTC(2008, 11, 1));
    const today = new Date(Date.UTC(2026, 11, 1));
    expect(differenceInDays(today, birthDate)).toBe(6574);
  });
});
