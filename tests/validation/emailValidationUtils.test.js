// Unit tests for isEmail() in src/validation/emailValidationUtils.js.

import { describe, test, expect } from "@jest/globals";
import { isEmail } from "../../src/validation/emailValidationUtils.js";

describe("isEmail", () => {
  // Checks that valid email addresses are accepted.
  test.each([
    "liisa@dingdong.test",
    "pekka.nieminen@example.com",
    "aino+jobs@mail.example.fi",
    "LEO@EXAMPLE.COM",
    "a1@b.io"
  ])("accepts a valid address: %s", (email) => {
    expect(isEmail(email)).toBe(true);
  });

  // Checks that addresses missing a required part are rejected.
  test.each([
    ["no @ symbol", "liisa.dingdong.test"],
    ["nothing before @", "@dingdong.test"],
    ["nothing after @", "liisa@"],
    ["no dot in the domain", "liisa@dingdong"],
    ["domain ends with a dot", "liisa@dingdong."]
  ])("rejects an address with %s", (_case, email) => {
    expect(isEmail(email)).toBe(false);
  });

  // Checks that addresses with typing mistakes are rejected.
  test.each([
    ["two @ symbols", "liisa@@dingdong.test"],
    ["a space inside", "liisa makinen@dingdong.test"],
    ["a space in the domain", "liisa@ding dong.test"]
  ])("rejects an address with %s", (_case, email) => {
    expect(isEmail(email)).toBe(false);
  });

  // Checks that empty and whitespace-only input is rejected.
  test("rejects an empty string", () => {
    expect(isEmail("")).toBe(false);
  });

  test("rejects a string of spaces", () => {
    expect(isEmail("   ")).toBe(false);
  });

  // Checks that the result is a boolean.
  test("always returns a boolean", () => {
    expect(typeof isEmail("liisa@dingdong.test")).toBe("boolean");
    expect(typeof isEmail("not-an-email")).toBe("boolean");
  });
});
