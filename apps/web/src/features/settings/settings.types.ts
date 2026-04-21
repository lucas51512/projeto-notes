import type {
  SettingsNotificationIcon,
  SettingsNotificationModel,
  SettingsThemeOption,
  SettingsThemeTileKind,
} from "@repo/ui/Components/settings";

export type TSettingsNotificationIcon = SettingsNotificationIcon;
export type TSettingsNotification = SettingsNotificationModel;
export type TSettingsTheme = SettingsThemeOption;
export type TSettingsThemeKind = SettingsThemeTileKind;

export type TSettingsAccount = {
  email: string;
  displayName: string;
  passwordChangedMeta: string;
};

export type TSettingsPreferences = {
  themes: TSettingsTheme[];
  selectedTheme: TSettingsThemeKind;
  languageValue: string;
  languageOptions: Array<{ value: string; label: string }>;
  languageCaption: string;
};

export type TSettingsSecurity = {
  twoFactorTitle: string;
  twoFactorDescription: string;
  twoFactorCta: string;
  activeSessionsLabel: string;
};

export type TSettingsProfile = {
  name: string;
  role: string;
  avatarColor: string;
  online: boolean;
  trustLabel: string;
  storageLabel: string;
};

export type TSettingsDocument = {
  account: TSettingsAccount;
  preferences: TSettingsPreferences;
  notifications: TSettingsNotification[];
  security: TSettingsSecurity;
  profile: TSettingsProfile;
  lastLoginLabel: string;
  lastLoginLinkLabel: string;
};
