import type { TLoginErrors, TLoginForm } from "./login.types";

export function isValidEmail(value: string): boolean {
  return /.+@.+\..+/.test(value.trim());
}

export function validateLogin(form: TLoginForm): TLoginErrors {
  const errors: TLoginErrors = {};
  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!isValidEmail(form.email)) errors.email = "Enter a valid email.";
  if (!form.password) errors.password = "Password is required.";
  else if (form.password.length < 6)
    errors.password = "Password must have at least 6 characters.";
  return errors;
}

export function hasErrors(errors: TLoginErrors): boolean {
  return Object.values(errors).some((value) => typeof value === "string");
}
