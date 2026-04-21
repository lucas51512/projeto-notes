import type { LoginSSOProvider } from "@repo/ui/Components/login";

export type TLoginSSOProvider = LoginSSOProvider;

export type TLoginForm = {
  email: string;
  password: string;
  keepLoggedIn: boolean;
};

export type TLoginErrors = {
  email?: string;
  password?: string;
};
