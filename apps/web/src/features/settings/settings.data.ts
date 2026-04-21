import type { TSettingsDocument } from "./settings.types";

export const settingsDocument: TSettingsDocument = {
  account: {
    email: "alex.v@ledger.io",
    displayName: "Alex Vanguard",
    passwordChangedMeta: "Last changed 3 months ago",
  },
  preferences: {
    themes: [
      { id: "violet-dark", label: "Violet Dark" },
      { id: "light-silk", label: "Light Silk" },
      { id: "onyx-black", label: "Onyx Black" },
    ],
    selectedTheme: "violet-dark",
    languageValue: "en-US",
    languageOptions: [
      { value: "en-US", label: "English (US)" },
      { value: "en-GB", label: "English (UK)" },
      { value: "pt-BR", label: "Português (BR)" },
      { value: "es-ES", label: "Español" },
    ],
    languageCaption:
      "Regional settings like currency will update automatically.",
  },
  notifications: [
    {
      id: "email",
      icon: "mail",
      label: "Email alerts",
      enabled: true,
    },
    {
      id: "push",
      icon: "smartphone",
      label: "Push notifications",
      enabled: true,
    },
    {
      id: "sms",
      icon: "message",
      label: "SMS updates",
      enabled: false,
      disabled: true,
    },
  ],
  security: {
    twoFactorTitle: "Two-Factor Auth",
    twoFactorDescription:
      "Add an extra layer of security to your wallet and ledger data.",
    twoFactorCta: "Enable 2FA",
    activeSessionsLabel: "Active Sessions",
  },
  profile: {
    name: "Alex Vanguard",
    role: "Premium Ledger Member",
    avatarColor: "#334155",
    online: true,
    trustLabel: "High",
    storageLabel: "82%",
  },
  lastLoginLabel: "Last login from London, UK.",
  lastLoginLinkLabel: "See history.",
};
