import type { PomodoroMode, TPomodoroFormSchema } from "./pomodoro.types";

type TimingInput = Pick<TPomodoroFormSchema, "workDuration" | "breakDuration">;

export function modeSeconds(mode: PomodoroMode, timing: TimingInput): number {
  if (mode === "focus") return timing.workDuration * 60;
  if (mode === "shortBreak") return Math.max(60, timing.breakDuration * 60);
  return Math.max(300, timing.breakDuration * 60 * 3);
}

export function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function modeSubtitle(mode: PomodoroMode): string {
  if (mode === "focus") return "DEEP WORK IN PROGRESS";
  if (mode === "shortBreak") return "SHORT BREAK";
  return "LONG BREAK";
}

export function primaryCtaLabel(mode: PomodoroMode): string {
  if (mode === "focus") return "Start Focus Session";
  if (mode === "shortBreak") return "Start Short Break";
  return "Start Long Break";
}

export const MODE_OPTIONS = [
  { id: "focus" as const, label: "Focus" },
  { id: "shortBreak" as const, label: "Short Break" },
  { id: "longBreak" as const, label: "Long Break" },
];

export const WEEKDAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"] as const;

export function formatSessionHistoryHeadingDate(
  date: Date,
  locale = "en-US",
): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(date);
}
