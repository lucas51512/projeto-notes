import type { TNotesDocument, TNotesSidebar } from "./notes.types";

export const currentNote: TNotesDocument = {
  id: "note-2026-02-18",
  title: "Reunião 18/02/2026",
  breadcrumbs: [
    { id: "workspaces", label: "Workspaces" },
    { id: "meetings", label: "Meetings" },
    { id: "current", label: "Current Note", active: true },
  ],
  tags: [{ id: "spiritual", label: "Spiritual", tone: "violet" }],
  meta: [
    { id: "date", icon: "calendar", label: "February 18, 2026" },
    { id: "team", icon: "users", label: "Team Alpha" },
  ],
  quote:
    "The goal of this session is to bridge the gap between architectural intent and user experience for the upcoming Q3 release.",
  objectivesHeading: "Core Objectives",
  objectivesDescription:
    "During today's discussion, we identified three critical pillars that will define the success of the Digital Curator project. These pillars are not just functional requirements but philosophical guides for our design decisions.",
  checklist: [
    {
      id: "layout",
      title: "Asymmetrical Layout Integrity",
      description:
        "Ensure the grid allows for breathing room mimicking physical notebooks.",
      done: true,
    },
    {
      id: "ai",
      title: "Contextual AI Suggestions",
      description:
        'Implement a listener that identifies keywords like "Spiritual" or "Tasks".',
      done: true,
    },
    {
      id: "graph",
      title: "Backlink Graph Visualization",
      description: "Render connections between notes using the Obsidian logic.",
      done: false,
    },
  ],
  summaryLabel: "SUMMARY",
  summaryBody:
    "Drafting the initial response for the Q3 roadmap. Priority given to mobile responsiveness and gesture-based navigation.",
  closingBody: "Finally, we touched upon the ",
  closingLinkLabel: "User Authentication flow",
  closingLinkHref: "#user-authentication",
  closingTail: ". It needs to feel invisible. No rigid boxes, just smooth transitions.",
};

export const notesSidebar: TNotesSidebar = {
  referencesTitle: "REFERENCES",
  references: [
    {
      id: "q2-performance",
      icon: "sparkles",
      title: "Q2 Performance Review",
      excerpt:
        '"The metrics indicate a 40% increase in retention when using the editorial layout..."',
    },
    {
      id: "design-principles",
      icon: "book",
      title: "Design Principles 2026",
      excerpt:
        '"Focus on the No-Line Rule for spatial separation in all UI components..."',
    },
  ],
  graphTitle: "GRAPH VIEW",
};

export const topBarTabs = ["Dashboard", "Analytics"] as const;
