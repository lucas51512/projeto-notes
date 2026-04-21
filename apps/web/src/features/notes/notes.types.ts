import type {
  NotesBreadcrumbItem,
  NotesChecklistItem,
  NotesReference,
  NotesTagTone,
} from "@repo/ui/Components/notes";

export type TNotesBreadcrumbItem = NotesBreadcrumbItem;
export type TNotesChecklistItem = NotesChecklistItem;
export type TNotesReference = NotesReference;
export type TNotesTagTone = NotesTagTone;

export type TNotesTag = {
  id: string;
  label: string;
  tone: TNotesTagTone;
};

export type TNotesMeta = {
  id: string;
  icon?: "calendar" | "users";
  label: string;
};

export type TNotesDocument = {
  id: string;
  title: string;
  breadcrumbs: TNotesBreadcrumbItem[];
  tags: TNotesTag[];
  meta: TNotesMeta[];
  quote: string;
  objectivesHeading: string;
  objectivesDescription: string;
  checklist: TNotesChecklistItem[];
  summaryLabel: string;
  summaryBody: string;
  heroImage?: string;
  closingBody: string;
  closingLinkLabel: string;
  closingLinkHref: string;
  closingTail: string;
};

export type TNotesSidebar = {
  referencesTitle: string;
  references: TNotesReference[];
  graphTitle: string;
};
