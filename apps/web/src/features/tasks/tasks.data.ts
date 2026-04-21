import type { TTasksColumnModel } from "./tasks.types";

export const initialColumns: TTasksColumnModel[] = [
  {
    id: "pending",
    title: "Pending",
    tone: "amber",
    count: 3,
    cards: [
      {
        id: "website-redesign",
        category: "Design",
        categoryTone: "design",
        title: "Website Redesign - Editorial Layout",
        priority: { label: "High", tone: "high" },
        dueDate: "Oct 24",
        meta: [{ id: "comments", kind: "comment" }],
      },
      {
        id: "q4-strategy",
        category: "Tasks",
        categoryTone: "tasks",
        title: "Prepare Q4 Strategy Presentation",
        priority: { label: "Medium", tone: "medium" },
        dueDate: "Oct 28",
        meta: [{ id: "attachments", kind: "attachment" }],
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    tone: "violet",
    count: 2,
    cards: [
      {
        id: "css-animations",
        category: "Study",
        categoryTone: "study",
        title: "Advanced CSS Animations Course - Module 4",
        priority: { label: "High", tone: "high" },
        dueDate: "Today",
        progress: 55,
        meta: [{ id: "time-left", kind: "time", label: "2h left" }],
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    tone: "emerald",
    count: 12,
    cards: [
      {
        id: "autumn-newsletter",
        category: "Marketing",
        categoryTone: "marketing",
        title: "Launch Newsletter Autumn Edition",
        priority: { label: "Low", tone: "low" },
        dueDate: "Oct 12",
        completed: true,
        dimmed: true,
      },
    ],
  },
];

export const topBarTabs = ["Dashboard", "Tasks", "Analytics"] as const;
