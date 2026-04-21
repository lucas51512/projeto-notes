import type { TTasksColumnModel } from "./tasks.types";

export function countCards(columns: TTasksColumnModel[]): number {
  return columns.reduce((total, column) => total + column.cards.length, 0);
}

export function findColumnById(
  columns: TTasksColumnModel[],
  columnId: string,
): TTasksColumnModel | undefined {
  return columns.find((column) => column.id === columnId);
}

export function refreshColumnCounts(
  columns: TTasksColumnModel[],
): TTasksColumnModel[] {
  return columns.map((column) => ({
    ...column,
    count: column.cards.length,
  }));
}
