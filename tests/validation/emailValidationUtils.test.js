// Unit tests for isEmail() in src/validation/emailValidationUtils.js.
// DingDong checks the email address at sign-up, login and password reset,
// so a wrong answer here either blocks real users or lets broken addresses in.

import { describe, test, expect } from "@jest/globals";
import { isEmail } from "../../src/validation/emailValidationUtils.js";

describe("isEmail", () => {
  // Normal addresses that a DingDong user could sign up with.
  test.each([
    "liisa@dingdong.test",
    "pekka.nieminen@example.com",
    "aino+jobs@mail.example.fi",
    "LEO@EXAMPLE.COM",
    "a1@b.io"
  ])("accepts a valid address: %s", (email) => {
    expect(isEmail(email)).toBe(true);
  });

  // Addresses that are missing a required part.
  test.each([
    ["no @ symbol", "liisa.dingdong.test"],
    ["nothing before @", "@dingdong.test"],
    ["nothing after @", "liisa@"],
    ["no dot in the domain", "liisa@dingdong"],
    ["domain ends with a dot", "liisa@dingdong."]
  ])("rejects an address with %s", (_case, email) => {
    expect(isEmail(email)).toBe(false);
  });

  // Typing mistakes that users make in sign-up forms.
  test.each([
    ["two @ symbols", "liisa@@dingdong.test"],
    ["a space inside", "liisa makinen@dingdong.test"],
    ["a space in the domain", "liisa@ding dong.test"]
  ])("rejects an address with %s", (_case, email) => {
    expect(isEmail(email)).toBe(false);
  });

  // Empty input and input that is only whitespace.
  test("rejects an empty string", () => {
    expect(isEmail("")).toBe(false);
  });

  test("rejects a string of spaces", () => {
    expect(isEmail("   ")).toBe(false);
  });

  // The function must return a real boolean, because DingDong compares the result with true/false.
  test("always returns a boolean", () => {
    expect(typeof isEmail("liisa@dingdong.test")).toBe("boolean");
    expect(typeof isEmail("not-an-email")).toBe("boolean");
  });
});
