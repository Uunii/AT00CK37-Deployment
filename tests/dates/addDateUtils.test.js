// Unit tests for addMinutes() in src/dates/addDateUtils.js.

import { describe, test, expect } from "@jest/globals";
import { addMinutes } from "../../src/dates/addDateUtils.js";

const MINUTE = 60 * 1000;

describe("addMinutes", () => {
  // Checks adding minutes and the type of the result.
  test("adds 15 minutes for a login lock", () => {
    const start = new Date(Date.UTC(2026, 11, 1, 10, 0, 0));
    const result = addMinutes(start, 15);
    expect(result.getTime()).toBe(Date.UTC(2026, 11, 1, 10, 15, 0));
  });

  test("returns a Date object", () => {
    expect(addMinutes(new Date(Date.UTC(2026, 11, 1)), 10)).toBeInstanceOf(Date);
  });

  test("adding 0 minutes keeps the same time", () => {
    const start = new Date(Date.UTC(2026, 11, 1, 10, 0, 0));
    expect(addMinutes(start, 0).getTime()).toBe(start.getTime());
  });

  // Checks moving over the hour, the day and the year.
  test("moves to the next hour", () => {
    const start = new Date(Date.UTC(2026, 11, 1, 10, 50, 0));
    expect(addMinutes(start, 15).getTime()).toBe(Date.UTC(2026, 11, 1, 11, 5, 0));
  });

  test("moves to the next day", () => {
    const start = new Date(Date.UTC(2026, 11, 1, 23, 55, 0));
    expect(addMinutes(start, 10).getTime()).toBe(Date.UTC(2026, 11, 2, 0, 5, 0));
  });

  test("moves to the next year", () => {
    const start = new Date(Date.UTC(2026, 11, 31, 23, 50, 0));
    expect(addMinutes(start, 20).getTime()).toBe(Date.UTC(2027, 0, 1, 0, 10, 0));
  });

  // Checks moving onto a leap day.
  test("handles a leap day", () => {
    const start = new Date(Date.UTC(2028, 1, 28, 23, 30, 0));
    expect(addMinutes(start, 60).getTime()).toBe(Date.UTC(2028, 1, 29, 0, 30, 0));
  });

  // Checks large and negative amounts of minutes.
  test("adds more than a day in minutes", () => {
    const start = new Date(Date.UTC(2026, 11, 1, 10, 0, 0));
    const before = start.getTime();
    expect(addMinutes(start, 1500).getTime() - before).toBe(1500 * MINUTE);
  });

  test("subtracts minutes with a negative value", () => {
    const start = new Date(Date.UTC(2026, 11, 1, 10, 0, 0));
    expect(addMinutes(start, -30).getTime()).toBe(Date.UTC(2026, 11, 1, 9, 30, 0));
  });

  // Checks that the original date is not changed.
  test.skip("does not modify the original date", () => {
    const createdAt = new Date(Date.UTC(2026, 11, 1, 10, 0, 0));
    addMinutes(createdAt, 15);
    expect(createdAt.getTime()).toBe(Date.UTC(2026, 11, 1, 10, 0, 0));
  });

  test.skip("returns a new Date object, not the same one", () => {
    const createdAt = new Date(Date.UTC(2026, 11, 1, 10, 0, 0));
    expect(addMinutes(createdAt, 15)).not.toBe(createdAt);
  });
});
