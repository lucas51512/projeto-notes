import type { TMetricsDocument } from "./metrics.types";

export const topBarTabs = ["Overview", "Projects", "Entries", "Insights"] as const;

export const metricsDocument: TMetricsDocument = {
  timer: {
    task: "",
    projectLabel: "Project",
    tagLabel: "Tag",
    elapsedSeconds: 45 * 60 + 12,
    isRunning: true,
  },
  projects: [
    {
      id: "deep-learning",
      name: "Deep Learning Research",
      totalLabel: "12h 45m",
      percent: 100,
      tone: "violet",
    },
    {
      id: "violet-ledger",
      name: "Violet Ledger UI Kit",
      totalLabel: "8h 20m",
      percent: 65,
      tone: "pink",
    },
    {
      id: "thesis",
      name: "Thesis Writing",
      totalLabel: "6h 15m",
      percent: 48,
      tone: "muted",
    },
  ],
  groups: [
    {
      id: "today",
      dayLabel: "Today, 18 Aug",
      totalLabel: "Total: 4h 12m",
      entries: [
        {
          id: "neural",
          title: "Neural Network Architecture Design",
          tag: { label: "Research", tone: "research" },
          project: "Deep Learning Project",
          timeRange: "09:15 AM - 11:45 AM",
          duration: "02:30:00",
        },
        {
          id: "docs",
          title: "Documentation & UI Refinements",
          tag: { label: "Project", tone: "project" },
          project: "Violet Ledger UI",
          timeRange: "01:30 PM - 03:12 PM",
          duration: "01:42:00",
        },
      ],
    },
    {
      id: "yesterday",
      dayLabel: "Yesterday, 17 Aug",
      totalLabel: "Total: 6h 30m",
      entries: [
        {
          id: "textbook",
          title: "Textbook Reading: Chapter 4",
          tag: { label: "Study", tone: "study" },
          project: "Quantum Computing",
          timeRange: "10:00 AM - 01:15 PM",
          duration: "03:15:00",
        },
      ],
    },
  ],
};
