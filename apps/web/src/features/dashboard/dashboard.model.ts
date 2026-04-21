import type { DashboardGreeting } from "./dashboard.types";

export function greetingHeadline({ user, streakDays }: DashboardGreeting): {
  lineOne: string;
  lineTwo: string;
  emoji: string;
} {
  return {
    lineOne: `Good morning, ${user}!`,
    lineTwo: `You've maintained your ${streakDays}-day streak.`,
    emoji: "🏆",
  };
}

export function formatPercent(value: number): string {
  const safe = Math.round(value);
  return `${safe}% Complete`;
}

export function formatHours(value: number): string {
  return `${value.toFixed(1).replace(/\.0$/, "")}h`;
}

export function tasksCountLabel(count: number): string {
  if (count === 1) return "1 TASK";
  return `${count} TASKS`;
}
