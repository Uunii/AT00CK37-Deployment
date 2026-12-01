// Unit tests for hasMinimumLength() and hasNumber() in src/validation/passwordValidationUtils.js.
// DingDong requires a password of at least 8 characters that contains a number
// (the seed accounts use "Seed1234!"), at sign-up and when the password is reset.

import { describe, test, expect } from "@jest/globals";
import { hasMinimumLength, hasNumber } from "../../src/validation/passwordValidationUtils.js";

describe("hasMinimumLength", () => {
  // Exactly the minimum length must be accepted: "at least 8" includes 8.
  test("accepts a password that is exactly the minimum length", () => {
    expect(hasMinimumLength("Seed1234", 8)).toBe(true);
  });

  test("accepts a password longer than the minimum", () => {
    expect(hasMinimumLength("Seed1234!", 8)).toBe(true);
    expect(hasMinimumLength("a-very-long-password-123", 8)).toBe(true);
  });

  test("rejects a password one character too short", () => {
    expect(hasMinimumLength("Seed123", 8)).toBe(false);
  });

  test("rejects an empty password", () => {
    expect(hasMinimumLength("", 8)).toBe(false);
  });

  // Edge values of the length parameter.
  test("accepts an empty string when the minimum is 0", () => {
    expect(hasMinimumLength("", 0)).toBe(true);
  });

  test("works with a minimum of 1", () => {
    expect(hasMinimumLength("a", 1)).toBe(true);
    expect(hasMinimumLength("", 1)).toBe(false);
  });

  // Spaces and special characters count as characters.
  test("counts spaces and special characters", () => {
    expect(hasMinimumLength("a b c d!", 8)).toBe(true);
  });

  // Finnish and Swedish letters (the app is in fi/sv/en) count as one character each.
  test("counts letters like ä, ö and å as one character", () => {
    expect(hasMinimumLength("äöåäöåäö", 8)).toBe(true);
  });

  test("always returns a boolean", () => {
    expect(typeof hasMinimumLength("Seed1234", 8)).toBe("boolean");
  });
});

describe("hasNumber", () => {
  test.each([
    "Seed1234!",
    "1password",
    "password9",
    "pass5word",
    "0"
  ])("returns true when the password contains a digit: %s", (password) => {
    expect(hasNumber(password)).toBe(true);
  });

  test.each([
    "Password!",
    "only letters",
    "!@#$%^&*",
    ""
  ])("returns false when there is no digit: '%s'", (password) => {
    expect(hasNumber(password)).toBe(false);
  });

  // Number words are not digits.
  test("does not count a written number word as a digit", () => {
    expect(hasNumber("onetwothree")).toBe(false);
  });

  // The result is used in "if (!hasNumber(pw))", so it must be true or false,
  // not a match array or null.
  test("returns a boolean, not a match result", () => {
    expect(typeof hasNumber("Seed1234!")).toBe("boolean");
    expect(typeof hasNumber("Password!")).toBe("boolean");
  });
});
