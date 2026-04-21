import z from "zod";
import type { pomodoroFormSchema } from "./pomodoro.schema";

export type PomodoroMode = "focus" | "shortBreak" | "longBreak";

export type TPomodoroFormSchema = z.infer<typeof pomodoroFormSchema>;
