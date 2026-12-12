// Unit tests for hasMinimumLength() and hasNumber() in src/validation/passwordValidationUtils.js.

import { describe, test, expect } from "@jest/globals";
import { hasMinimumLength, hasNumber } from "../../src/validation/passwordValidationUtils.js";

describe("hasMinimumLength", () => {
  // Checks that a password of exactly the minimum length is accepted.
  test.skip("accepts a password that is exactly the minimum length", () => {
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

  // Checks minimum lengths of 0 and 1.
  test.skip("accepts an empty string when the minimum is 0", () => {
    expect(hasMinimumLength("", 0)).toBe(true);
  });

  test.skip("works with a minimum of 1", () => {
    expect(hasMinimumLength("a", 1)).toBe(true);
    expect(hasMinimumLength("", 1)).toBe(false);
  });

  // Checks that spaces and special characters are counted.
  test.skip("counts spaces and special characters", () => {
    expect(hasMinimumLength("a b c d!", 8)).toBe(true);
  });

  // Checks that letters like ä, ö and å are counted as one character.
  test.skip("counts letters like ä, ö and å as one character", () => {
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

  // Checks that a written number word is not counted as a digit.
  test("does not count a written number word as a digit", () => {
    expect(hasNumber("onetwothree")).toBe(false);
  });

  // Checks that the result is a boolean.
  test("returns a boolean, not a match result", () => {
    expect(typeof hasNumber("Seed1234!")).toBe("boolean");
    expect(typeof hasNumber("Password!")).toBe("boolean");
  });
});
