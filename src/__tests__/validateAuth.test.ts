import { AuthApiError, AuthRetryableFetchError } from "@supabase/supabase-js";

import { getAuthErrorMessage } from "@/utils/getAuthErrorMessage";
import { validateLogin, validateRegister } from "@/utils/validateAuth";

describe("validateLogin", () => {
  it("accepts a valid email and password", () => {
    expect(
      validateLogin({ email: " ana@example.com ", password: "secret" })
    ).toEqual({});
  });

  it("reports a bad email and a short password", () => {
    expect(validateLogin({ email: "ana@", password: "12345" })).toEqual({
      email: "Enter a valid email address.",
      password: "A password has at least 6 characters.",
    });
  });
});

describe("validateRegister", () => {
  it("reports passwords that do not match", () => {
    expect(
      validateRegister({
        email: "ana@example.com",
        password: "secret",
        confirmPassword: "Secret",
      })
    ).toEqual({ confirmPassword: "The passwords do not match." });
  });
});

describe("getAuthErrorMessage", () => {
  it("never shows the raw error text", () => {
    const wrongPassword = new AuthApiError("raw", 400, "invalid_credentials");

    expect(getAuthErrorMessage(wrongPassword)).toBe(
      "Wrong email or password."
    );
    expect(getAuthErrorMessage(new AuthRetryableFetchError("raw", 0))).toBe(
      "Could not connect. Check your internet and try again."
    );
    expect(getAuthErrorMessage(new Error("raw"))).toBe(
      "Something went wrong. Please try again."
    );
  });
});
