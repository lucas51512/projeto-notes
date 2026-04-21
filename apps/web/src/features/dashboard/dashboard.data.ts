import type {
  FocusHoursSummary,
  PrioritiesSummary,
  RecentNotesSummary,
  Roadmap,
} from "./dashboard.types";

export const greetingMock = {
  user: "Alex",
  streakDays: 5,
};

export const roadmapMock: Roadmap = {
  eyebrow: "ACTIVE ROADMAP",
  title: "Clean Architecture - Ch 3",
  percent: 68,
  steps: [
    {
      id: "dependency-rule",
      icon: "flag",
      title: "Dependency Rule",
      caption: "Mastered • 2 days ago",
      status: "mastered",
    },
    {
      id: "entity-mapping",
      icon: "layers",
      title: "Entity Mapping",
      caption: "In Progress • Today",
      status: "in-progress",
    },
    {
      id: "interface-adapters",
      icon: "target",
      title: "Interface Adapters",
      caption: "Next Up",
      status: "up-next",
    },
  ],
};

export const focusHoursMock: FocusHoursSummary = {
  title: "Focus Hours",
  periodLabel: "THIS WEEK",
  bars: [
    { label: "M", value: 0.35 },
    { label: "T", value: 0.4 },
    { label: "W", value: 0.95 },
    { label: "T", value: 0.3 },
    { label: "F", value: 0.25 },
    { label: "S", value: 0.25 },
    { label: "S", value: 0.35 },
  ],
  highlightIndex: 2,
  totalHours: 18.5,
  avgHours: 2.6,
};

export const prioritiesMock: PrioritiesSummary = {
  items: [
    {
      id: "refactor-auth",
      title: "Refactor Auth Middleware",
      caption: "Due: 5:00 PM",
      done: false,
    },
    {
      id: "study-solid",
      title: "Study SOLID Principles",
      caption: "Chapter 4 Summary",
      done: false,
    },
    {
      id: "update-portfolio",
      title: "Update Portfolio Docs",
      caption: "GitHub Readme",
      done: false,
      subtle: true,
    },
  ],
};

export const recentNotesMock: RecentNotesSummary = {
  notes: [
    {
      id: "microservices-auth",
      icon: "book",
      iconTone: "violet",
      timeAgo: "14m ago",
      title: "Microservices Auth Patterns",
      description: "Discussion on JWT vs Session based auth in…",
      tags: [
        { label: "TECH", color: "violet" },
        { label: "SYSTEM", color: "slate" },
      ],
    },
    {
      id: "color-theory-saas",
      icon: "palette",
      iconTone: "pink",
      timeAgo: "2h ago",
      title: "Color Theory in SaaS",
      description: "Using primary-fixed and surface-container",
      tags: [
        { label: "DESIGN", color: "pink" },
        { label: "UI", color: "slate" },
      ],
    },
    {
      id: "reading-list-q4",
      icon: "sparkles",
      iconTone: "green",
      timeAgo: "Yesterday",
      title: "Reading List: Q4",
      description: "A curated list of engineering…",
      tags: [{ label: "STUDY", color: "green" }],
    },
  ],
};
