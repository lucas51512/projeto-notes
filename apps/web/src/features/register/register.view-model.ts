import { useCallback, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { initialRegisterForm, registerDocument } from "./register.data";
import { hasErrors, validateRegister } from "./register.model";
import type { TRegisterErrors, TRegisterForm } from "./register.types";

export function useRegisterViewModel() {
  const [form, setForm] = useState<TRegisterForm>(initialRegisterForm);
  const [errors, setErrors] = useState<TRegisterErrors>({});
  const [submitting, setSubmitting] = useState<boolean>(false);

  const updateField = useCallback(
    <K extends keyof TRegisterForm>(field: K, value: TRegisterForm[K]) => {
      setForm((state) => ({ ...state, [field]: value }));
    },
    [],
  );

  const handleFullNameChange = useCallback(
    (value: string) => updateField("fullName", value),
    [updateField],
  );

  const handleEmailChange = useCallback(
    (value: string) => updateField("email", value),
    [updateField],
  );

  const handlePasswordChange = useCallback(
    (value: string) => updateField("password", value),
    [updateField],
  );

  const handleConfirmPasswordChange = useCallback(
    (value: string) => updateField("confirmPassword", value),
    [updateField],
  );

  const handleAcceptedTermsChange = useCallback(
    (value: boolean) => updateField("acceptedTerms", value),
    [updateField],
  );

  const handleOpenTerms = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("open terms");
  }, []);

  const handleOpenPrivacy = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("open privacy");
  }, []);

  const handleGoToSignIn = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("go to sign in");
  }, []);

  const handleHelp = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("help");
  }, []);

  const handleBrand = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("brand click");
  }, []);

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const nextErrors = validateRegister(form);
      setErrors(nextErrors);
      if (hasErrors(nextErrors)) return;
      setSubmitting(true);
      // eslint-disable-next-line no-console
      console.info("create account", form);
      window.setTimeout(() => {
        setSubmitting(false);
      }, 600);
    },
    [form],
  );

  const canSubmit = useMemo(
    () =>
      form.fullName.trim().length > 0 &&
      form.email.trim().length > 0 &&
      form.password.length > 0 &&
      form.confirmPassword.length > 0 &&
      form.acceptedTerms,
    [form],
  );

  return {
    document: registerDocument,
    form,
    errors,
    submitting,
    canSubmit,

    onFullNameChange: handleFullNameChange,
    onEmailChange: handleEmailChange,
    onPasswordChange: handlePasswordChange,
    onConfirmPasswordChange: handleConfirmPasswordChange,
    onAcceptedTermsChange: handleAcceptedTermsChange,
    onOpenTerms: handleOpenTerms,
    onOpenPrivacy: handleOpenPrivacy,
    onGoToSignIn: handleGoToSignIn,
    onHelp: handleHelp,
    onBrand: handleBrand,
    onSubmit: handleSubmit,
  };
}
