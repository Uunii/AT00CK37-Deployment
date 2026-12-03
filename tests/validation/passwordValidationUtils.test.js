// Unit tests for hasMinimumLength() and hasNumber() in src/validation/passwordValidationUtils.js.

import { describe, test, expect } from "@jest/globals";
import { hasMinimumLength, hasNumber } from "../../src/validation/passwordValidationUtils.js";

describe("hasMinimumLength", () => {
  // Checks that a password of exactly the minimum length is accepted.
  test("accepts a password that is exactly the minimum length", () => {
    expect(hasMinimumLength("Seed1234", 8)).toBe(true);
  });

  test("accepts a password longer than the minimum", () => {
    expect(hasMinimumLength("Seed1234!", 8)).toBe(true);
    expect(hasMinimumLength("a-very-long-password-123", 8)).toBe(true);
  });
});
