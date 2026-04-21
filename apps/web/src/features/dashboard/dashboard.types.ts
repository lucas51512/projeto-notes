import type {
  DashboardFocusBar,
  DashboardNote,
  DashboardPriority,
  DashboardRoadmapStep,
} from "@repo/ui/Components/dashboard";

export type DashboardGreeting = {
  user: string;
  streakDays: number;
};

export type Roadmap = {
  eyebrow: string;
  title: string;
  percent: number;
  steps: DashboardRoadmapStep[];
};

export type FocusHoursSummary = {
  title: string;
  periodLabel: string;
  bars: DashboardFocusBar[];
  highlightIndex: number;
  totalHours: number;
  avgHours: number;
};

export type PrioritiesSummary = {
  items: DashboardPriority[];
};

export type RecentNotesSummary = {
  notes: DashboardNote[];
};
