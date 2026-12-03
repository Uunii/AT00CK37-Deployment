// Unit tests for isEmail() in src/validation/emailValidationUtils.js.

import { describe, test, expect } from "@jest/globals";
import { isEmail } from "../../src/validation/emailValidationUtils.js";

describe("isEmail", () => {
  // Checks that valid email addresses are accepted.
  test.each([
    "liisa@dingdong.test",
    "pekka.nieminen@example.com",
    "a1@b.io"
  ])("accepts a valid address: %s", (email) => {
    expect(isEmail(email)).toBe(true);
  });
});