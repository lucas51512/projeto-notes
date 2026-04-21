import type {
  TasksCardModel,
  TasksCardMeta,
  TasksCategoryTone,
  TasksColumnModel,
  TasksColumnTone,
  TasksPriorityTone,
} from "@repo/ui/Components/tasks";

export type TTasksCardModel = TasksCardModel;
export type TTasksCardMeta = TasksCardMeta;
export type TTasksCategoryTone = TasksCategoryTone;
export type TTasksColumnModel = TasksColumnModel;
export type TTasksColumnTone = TasksColumnTone;
export type TTasksPriorityTone = TasksPriorityTone;

export type TTasksStatus = "pending" | "in-progress" | "done";

export type TTasksState = {
  columns: TTasksColumnModel[];
};
