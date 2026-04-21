import type { TNotesChecklistItem } from "./notes.types";

export function toggleChecklistItem(
  items: TNotesChecklistItem[],
  id: string,
): TNotesChecklistItem[] {
  return items.map((item) =>
    item.id === id ? { ...item, done: !item.done } : item,
  );
}

export function countCompleted(items: TNotesChecklistItem[]): number {
  return items.reduce((total, item) => (item.done ? total + 1 : total), 0);
}

export function formatProgress(items: TNotesChecklistItem[]): string {
  const done = countCompleted(items);
  return `${done}/${items.length}`;
}
