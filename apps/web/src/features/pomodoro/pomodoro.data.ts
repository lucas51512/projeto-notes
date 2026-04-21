export type SessionTag = "study" | "tasks" | "creative";

export type SessionHistoryItem = {
  id: string;
  title: string;
  timeRange: string;
  tag: SessionTag;
  tagLabel: string;
  durationLabel: string;
};

export const sessionHistoryMock: SessionHistoryItem[] = [
  {
    id: "1",
    title: "Advanced Algorithms Review",
    timeRange: "09:00 AM — 09:45 AM",
    tag: "study",
    tagLabel: "STUDY",
    durationLabel: "45m",
  },
  {
    id: "2",
    title: "Drafting Project Proposal",
    timeRange: "10:30 AM — 11:30 AM",
    tag: "tasks",
    tagLabel: "TASKS",
    durationLabel: "60m",
  },
  {
    id: "3",
    title: "Creative Brainstorming",
    timeRange: "01:15 PM — 01:40 PM",
    tag: "creative",
    tagLabel: "CREATIVE",
    durationLabel: "25m",
  },
];

/** Relative bar heights for the weekly chart (Mon–Sun). */
export const weeklyActivityLevels = [0.45, 0.62, 0.38, 0.55, 0.72, 0.5, 0.33];
