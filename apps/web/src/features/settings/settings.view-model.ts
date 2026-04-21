import { useCallback, useMemo, useState } from "react";
import { settingsDocument } from "./settings.data";
import { isDirty, toggleNotification } from "./settings.model";
import type {
  TSettingsNotification,
  TSettingsThemeKind,
} from "./settings.types";

type SettingsFormState = {
  email: string;
  displayName: string;
  selectedTheme: TSettingsThemeKind;
  languageValue: string;
  notifications: TSettingsNotification[];
};

function buildInitialState(): SettingsFormState {
  return {
    email: settingsDocument.account.email,
    displayName: settingsDocument.account.displayName,
    selectedTheme: settingsDocument.preferences.selectedTheme,
    languageValue: settingsDocument.preferences.languageValue,
    notifications: settingsDocument.notifications,
  };
}

export function useSettingsViewModel() {
  const [initial, setInitial] = useState<SettingsFormState>(() =>
    buildInitialState(),
  );
  const [form, setForm] = useState<SettingsFormState>(() => buildInitialState());

  const handleEmailChange = useCallback((value: string) => {
    setForm((state) => ({ ...state, email: value }));
  }, []);

  const handleDisplayNameChange = useCallback((value: string) => {
    setForm((state) => ({ ...state, displayName: value }));
  }, []);

  const handleSelectTheme = useCallback((theme: TSettingsThemeKind) => {
    setForm((state) => ({ ...state, selectedTheme: theme }));
  }, []);

  const handleLanguageChange = useCallback((value: string) => {
    setForm((state) => ({ ...state, languageValue: value }));
  }, []);

  const handleToggleNotification = useCallback((id: string, next: boolean) => {
    setForm((state) => ({
      ...state,
      notifications: toggleNotification(state.notifications, id, next),
    }));
  }, []);

  const handleChangePassword = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("change password");
  }, []);

  const handleEnable2FA = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("enable 2FA");
  }, []);

  const handleActiveSessions = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("active sessions");
  }, []);

  const handleSeeHistory = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("see login history");
  }, []);

  const handleDiscard = useCallback(() => {
    setForm(initial);
  }, [initial]);

  const handleSave = useCallback(() => {
    // eslint-disable-next-line no-console
    console.info("save settings", form);
    setInitial(form);
  }, [form]);

  const dirty = useMemo(() => isDirty(initial, form), [initial, form]);

  return {
    document: settingsDocument,
    form,

    onEmailChange: handleEmailChange,
    onDisplayNameChange: handleDisplayNameChange,
    onSelectTheme: handleSelectTheme,
    onLanguageChange: handleLanguageChange,
    onToggleNotification: handleToggleNotification,
    onChangePassword: handleChangePassword,
    onEnable2FA: handleEnable2FA,
    onActiveSessions: handleActiveSessions,
    onSeeHistory: handleSeeHistory,
    onDiscard: handleDiscard,
    onSave: handleSave,

    dirty,
  };
}
