import type { TLoginForm } from "./login.types";

export const loginDocument = {
  brandName: "Lumina Learning",
  title: "Welcome Back",
  subtitle: "Access your digital ledger and insights.",
  sso: [
    { id: "google" as const, label: "Google" },
    { id: "apple" as const, label: "Apple" },
  ],
  orLabel: "Or Email",
  emailLabel: "Email Address",
  emailPlaceholder: "name@company.com",
  passwordLabel: "Password",
  forgotPasswordLabel: "Forgot password?",
  keepLoggedInLabel: "Keep me logged in for 30 days",
  submitLabel: "Sign In to Ledger",
  signupPrefix: "New to Lumina?",
  signupLinkLabel: "Create an account",
  footerLinks: [
    { id: "terms", label: "Terms of Service" },
    { id: "privacy", label: "Privacy Policy" },
    { id: "status", label: "System Status" },
  ],
  headerLinks: [
    { id: "help", label: "Help" },
    { id: "privacy", label: "Privacy" },
  ],
};

export const initialLoginForm: TLoginForm = {
  email: "",
  password: "",
  keepLoggedIn: false,
};
