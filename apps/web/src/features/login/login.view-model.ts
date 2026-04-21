import { useCallback, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { initialLoginForm, loginDocument } from "./login.data";
import { hasErrors, validateLogin } from "./login.model";
import type {
  TLoginErrors,
  TLoginForm,
  TLoginSSOProvider,
} from "./login.types";

export function useLoginViewModel() {
  const [form, setForm] = useState<TLoginForm>(initialLoginForm);
  const [errors, setErrors] = useState<TLoginErrors>({});
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleEmailChange = useCallback((value: string) => {
    setForm((state) => ({ ...state, email: value }));
  }, []);

  const handlePasswordChange = useCallback((value: string) => {
    setForm((state) => ({ ...state, password: value }));
  }, []);

  const handleKeepLoggedInChange = useCallback((next: boolean) => {
    setForm((state) => ({ ...state, keepLoggedIn: next }));
  }, []);

  const handleSSO = useCallback((provider: TLoginSSOProvider) => {
    // eslint-disable-next-line no-console
    console.info("sso login", provider);
  }, []);

  const handleForgotPassword = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("forgot password");
  }, []);

  const handleCreateAccount = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("create account");
  }, []);

  const handleFooterLink = useCallback((id: string) => {
    // eslint-disable-next-line no-console
    console.info("footer link", id);
  }, []);

  const handleHeaderLink = useCallback((id: string) => {
    // eslint-disable-next-line no-console
    console.info("header link", id);
  }, []);

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const nextErrors = validateLogin(form);
      setErrors(nextErrors);
      if (hasErrors(nextErrors)) return;
      setSubmitting(true);
      // eslint-disable-next-line no-console
      console.info("sign in", form);
      window.setTimeout(() => {
        setSubmitting(false);
      }, 600);
    },
    [form],
  );

  const canSubmit = useMemo(
    () => form.email.trim().length > 0 && form.password.length > 0,
    [form],
  );

  return {
    document: loginDocument,
    form,
    errors,
    submitting,
    canSubmit,

    onEmailChange: handleEmailChange,
    onPasswordChange: handlePasswordChange,
    onKeepLoggedInChange: handleKeepLoggedInChange,
    onSSO: handleSSO,
    onForgotPassword: handleForgotPassword,
    onCreateAccount: handleCreateAccount,
    onFooterLink: handleFooterLink,
    onHeaderLink: handleHeaderLink,
    onSubmit: handleSubmit,
  };
}
