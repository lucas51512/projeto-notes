import type { TRegisterForm, TRegisterTestimonial } from "./register.types";

export const registerDocument = {
  brandName: "Violet Ledger",
  hero: {
    heading: "Master your finances with surgical precision.",
    description:
      "Join over 10,000 professionals using Violet Ledger to track, analyze, and grow their wealth with ease.",
  },
  testimonial: {
    quote: "The most intuitive ledger I've ever used. The visual depth makes accounting feel like art.",
    author: "James Monovan",
    role: "CEO at Lumina",
    avatarColor: "#10b981",
  } as TRegisterTestimonial,
  form: {
    title: "Create Account",
    subtitle: "Start your journey toward financial clarity today.",
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "John Doe",
    emailLabel: "Email Address",
    emailPlaceholder: "name@company.com",
    passwordLabel: "Password",
    confirmPasswordLabel: "Confirm Password",
    submitLabel: "Create Account",
    signInPrefix: "Already have an account?",
    signInLabel: "Sign In",
    termsPrefix: "I agree to the",
    termsLabel: "Terms of Service",
    privacyLabel: "Privacy Policy",
    termsMid: "and",
  },
  footerNote: "© 2024 Violet Ledger Inc. All rights reserved.",
};

export const initialRegisterForm: TRegisterForm = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptedTerms: false,
};
