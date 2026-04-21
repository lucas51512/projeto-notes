import type { TRegisterErrors, TRegisterForm } from "./register.types";

export function isValidEmail(value: string): boolean {
  return /.+@.+\..+/.test(value.trim());
}

export function validateRegister(form: TRegisterForm): TRegisterErrors {
  const errors: TRegisterErrors = {};
  if (!form.fullName.trim()) errors.fullName = "Full name is required.";
  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!isValidEmail(form.email)) errors.email = "Enter a valid email.";
  if (!form.password) errors.password = "Password is required.";
  else if (form.password.length < 8)
    errors.password = "Password must have at least 8 characters.";
  if (!form.confirmPassword)
    errors.confirmPassword = "Please confirm your password.";
  else if (form.password && form.confirmPassword !== form.password)
    errors.confirmPassword = "Passwords do not match.";
  if (!form.acceptedTerms)
    errors.acceptedTerms = "You must accept the Terms and Privacy Policy.";
  return errors;
}

export function hasErrors(errors: TRegisterErrors): boolean {
  return Object.values(errors).some((value) => typeof value === "string");
}
