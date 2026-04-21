import type { TSettingsNotification } from "./settings.types";

export function toggleNotification(
  notifications: TSettingsNotification[],
  id: string,
  next: boolean,
): TSettingsNotification[] {
  return notifications.map((item) =>
    item.id === id ? { ...item, enabled: next } : item,
  );
}

export function isValidEmail(value: string): boolean {
  return /.+@.+\..+/.test(value.trim());
}

export function isDirty<T>(initial: T, current: T): boolean {
  return JSON.stringify(initial) !== JSON.stringify(current);
}
