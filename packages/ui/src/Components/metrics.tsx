import type { ReactNode } from "react";
import {
  Bell,
  Calendar,
  ChevronRight,
  Clock3,
  Folder,
  History,
  Play,
  Plus,
  Search,
  SlidersHorizontal,
  Square,
  Tag as TagIcon,
} from "lucide-react";
import { cn } from "../lib/utils";

export type MetricsProjectTone = "violet" | "pink" | "muted";

export type MetricsProjectRowModel = {
  id: string;
  name: string;
  totalLabel: string;
  percent: number;
  tone: MetricsProjectTone;
};

export type MetricsEntryTagTone = "research" | "project" | "study";

export type MetricsEntryModel = {
  id: string;
  title: string;
  tag: { label: string; tone: MetricsEntryTagTone };
  project: string;
  timeRange: string;
  duration: string;
};

export type MetricsDayGroupModel = {
  id: string;
  dayLabel: string;
  totalLabel: string;
  entries: MetricsEntryModel[];
};

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:min-h-full notes:flex-col notes:bg-slate-950 notes:text-slate-100">
      {children}
    </div>
  );
}

type TopBarProps = {
  title: string;
  searchPlaceholder?: string;
  onExport?: () => void;
  onQuickAdd?: () => void;
  exportLabel?: string;
  quickAddLabel?: string;
};

function TopBar({
  title,
  searchPlaceholder = "Search entries...",
  onExport,
  onQuickAdd,
  exportLabel = "Export",
  quickAddLabel = "Quick Add",
}: TopBarProps) {
  return (
    <header className="notes:sticky notes:top-0 notes:z-20 notes:flex notes:items-center notes:gap-6 notes:border-b notes:border-slate-800/60 notes:bg-slate-950/80 notes:px-6 notes:py-4 notes:backdrop-blur-xl">
      <h1 className="notes:font-heading notes:text-lg notes:font-bold notes:text-slate-100">
        {title}
      </h1>

      <div className="notes:mx-auto notes:flex notes:h-10 notes:w-80 notes:items-center notes:gap-3 notes:rounded-full notes:bg-slate-900 notes:px-4 notes:text-sm notes:text-slate-500">
        <Search className="notes:size-4" />
        <span className="notes:flex-1 notes:truncate">{searchPlaceholder}</span>
      </div>

      <div className="notes:flex notes:items-center notes:gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="notes:inline-flex notes:size-9 notes:items-center notes:justify-center notes:rounded-full notes:text-slate-400 notes:hover:bg-slate-900 notes:hover:text-slate-200"
        >
          <Bell className="notes:size-4" />
        </button>
        <button
          type="button"
          aria-label="History"
          className="notes:inline-flex notes:size-9 notes:items-center notes:justify-center notes:rounded-full notes:text-slate-400 notes:hover:bg-slate-900 notes:hover:text-slate-200"
        >
          <History className="notes:size-4" />
        </button>
        <button
          type="button"
          onClick={onExport}
          className="notes:text-sm notes:font-medium notes:text-slate-300 notes:transition-colors notes:hover:text-slate-100"
        >
          {exportLabel}
        </button>
        <button
          type="button"
          onClick={onQuickAdd}
          className="notes:inline-flex notes:h-9 notes:items-center notes:gap-2 notes:rounded-lg notes:bg-violet-500 notes:px-4 notes:text-sm notes:font-semibold notes:text-white notes:shadow-lg notes:shadow-violet-500/30 notes:transition-colors notes:hover:bg-violet-400"
        >
          <Plus className="notes:size-4" />
          {quickAddLabel}
        </button>
        <div className="notes:size-9 notes:rounded-full notes:bg-gradient-to-br notes:from-violet-400 notes:via-violet-500 notes:to-fuchsia-500" />
      </div>
    </header>
  );
}

function Body({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:min-w-0 notes:flex-1 notes:flex-col notes:gap-6 notes:px-10 notes:pb-24 notes:pt-8">
      {children}
    </div>
  );
}

type TimeTrackerProps = {
  task: string;
  onTaskChange?: (value: string) => void;
  taskPlaceholder?: string;
  projectLabel: string;
  tagLabel: string;
  elapsedLabel: string;
  isRunning?: boolean;
  onToggle?: () => void;
  startLabel?: string;
  stopLabel?: string;
  onProjectClick?: () => void;
  onTagClick?: () => void;
};

function TimeTracker({
  task,
  onTaskChange,
  taskPlaceholder = "What are you working on?",
  projectLabel,
  tagLabel,
  elapsedLabel,
  isRunning,
  onToggle,
  startLabel = "Start",
  stopLabel = "Stop",
  onProjectClick,
  onTagClick,
}: TimeTrackerProps) {
  return (
    <section className="notes:flex notes:flex-wrap notes:items-center notes:gap-4 notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-3 notes:shadow-lg notes:shadow-black/20">
      <input
        type="text"
        value={task}
        onChange={(event) => onTaskChange?.(event.target.value)}
        placeholder={taskPlaceholder}
        className="notes:min-w-0 notes:flex-1 notes:bg-transparent notes:px-3 notes:py-2 notes:text-sm notes:text-slate-100 notes:placeholder-slate-500 notes:outline-none"
      />

      <div className="notes:flex notes:items-center notes:gap-2 notes:border-l notes:border-slate-800 notes:pl-4">
        <TimeTrackerPill
          icon="project"
          label={projectLabel}
          onClick={onProjectClick}
          active
        />
        <TimeTrackerPill icon="tag" label={tagLabel} onClick={onTagClick} />
      </div>

      <span className="notes:px-4 notes:font-mono notes:text-2xl notes:font-semibold notes:tabular-nums notes:text-slate-100">
        {elapsedLabel}
      </span>

      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "notes:inline-flex notes:h-10 notes:items-center notes:gap-2 notes:rounded-lg notes:px-5 notes:text-sm notes:font-bold notes:uppercase notes:tracking-wider notes:text-white notes:shadow-lg notes:transition-colors",
          isRunning
            ? "notes:bg-violet-500 notes:shadow-violet-500/40 notes:hover:bg-violet-400"
            : "notes:bg-emerald-500 notes:shadow-emerald-500/40 notes:hover:bg-emerald-400",
        )}
      >
        {isRunning ? (
          <>
            <Square className="notes:size-4 notes:fill-current" />
            {stopLabel}
          </>
        ) : (
          <>
            <Play className="notes:size-4 notes:fill-current" />
            {startLabel}
          </>
        )}
      </button>
    </section>
  );
}

type TimeTrackerPillProps = {
  icon: "project" | "tag";
  label: string;
  onClick?: () => void;
  active?: boolean;
};

function TimeTrackerPill({ icon, label, onClick, active }: TimeTrackerPillProps) {
  const Icon = icon === "project" ? Folder : TagIcon;
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "notes:inline-flex notes:h-8 notes:items-center notes:gap-2 notes:rounded-lg notes:border notes:px-3 notes:text-xs notes:font-semibold notes:transition-colors",
        active
          ? "notes:border-violet-500/40 notes:bg-violet-500/10 notes:text-violet-300"
          : "notes:border-slate-800 notes:bg-slate-950 notes:text-slate-400 notes:hover:text-slate-200",
      )}
    >
      <Icon className="notes:size-3.5" />
      {label}
    </button>
  );
}

type SectionCardProps = {
  children: ReactNode;
};

function SectionCard({ children }: SectionCardProps) {
  return (
    <section className="notes:flex notes:flex-col notes:gap-5 notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-6">
      {children}
    </section>
  );
}

type SectionHeadingProps = {
  children: ReactNode;
  action?: ReactNode;
};

function SectionHeading({ children, action }: SectionHeadingProps) {
  return (
    <header className="notes:flex notes:items-center notes:justify-between notes:gap-4">
      <h2 className="notes:font-heading notes:text-lg notes:font-bold notes:text-slate-100">
        {children}
      </h2>
      {action ? (
        <div className="notes:flex notes:items-center notes:gap-2">{action}</div>
      ) : null}
    </header>
  );
}

type ProjectsListProps = {
  children: ReactNode;
};

function ProjectsList({ children }: ProjectsListProps) {
  return (
    <ul className="notes:flex notes:flex-col notes:gap-4">{children}</ul>
  );
}

function projectToneClasses(tone: MetricsProjectTone) {
  if (tone === "pink")
    return "notes:bg-gradient-to-r notes:from-pink-500 notes:to-fuchsia-500";
  if (tone === "muted")
    return "notes:bg-gradient-to-r notes:from-violet-700 notes:to-violet-500";
  return "notes:bg-gradient-to-r notes:from-indigo-500 notes:via-violet-500 notes:to-violet-400";
}

type ProjectRowProps = {
  project: MetricsProjectRowModel;
};

function ProjectRow({ project }: ProjectRowProps) {
  const pct = Math.min(100, Math.max(0, project.percent));
  return (
    <li className="notes:flex notes:flex-col notes:gap-2">
      <div className="notes:flex notes:items-baseline notes:justify-between">
        <span className="notes:text-sm notes:font-medium notes:text-slate-200">
          {project.name}
        </span>
        <span className="notes:text-xs notes:font-semibold notes:text-slate-400">
          {project.totalLabel}
        </span>
      </div>
      <div className="notes:h-2 notes:w-full notes:overflow-hidden notes:rounded-full notes:bg-slate-800">
        <div
          className={cn("notes:h-full notes:rounded-full", projectToneClasses(project.tone))}
          style={{ width: `${pct}%` }}
        />
      </div>
    </li>
  );
}

type ViewAllLinkProps = {
  children: ReactNode;
  onClick?: () => void;
};

function ViewAllLink({ children, onClick }: ViewAllLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:mx-auto notes:inline-flex notes:items-center notes:gap-1 notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-violet-400 notes:transition-colors notes:hover:text-violet-300"
    >
      {children}
      <ChevronRight className="notes:size-3.5" />
    </button>
  );
}

function IconButton({
  icon: Icon,
  label,
  onClick,
}: {
  icon: typeof Bell;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="notes:inline-flex notes:size-9 notes:items-center notes:justify-center notes:rounded-lg notes:border notes:border-slate-800 notes:bg-slate-900 notes:text-slate-400 notes:transition-colors notes:hover:border-slate-700 notes:hover:text-slate-200"
    >
      <Icon className="notes:size-4" />
    </button>
  );
}

function EntriesSection({ children }: { children: ReactNode }) {
  return (
    <section className="notes:flex notes:flex-col notes:gap-4">{children}</section>
  );
}

function EntriesToolbar({
  onFilter,
  onCalendar,
}: {
  onFilter?: () => void;
  onCalendar?: () => void;
}) {
  return (
    <div className="notes:flex notes:items-center notes:gap-2">
      <IconButton icon={SlidersHorizontal} label="Filter" onClick={onFilter} />
      <IconButton icon={Calendar} label="Calendar" onClick={onCalendar} />
    </div>
  );
}

function EntriesTable({ children }: { children: ReactNode }) {
  return (
    <div className="notes:overflow-hidden notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900">
      {children}
    </div>
  );
}

type DayHeaderProps = {
  day: string;
  total: string;
};

function DayHeader({ day, total }: DayHeaderProps) {
  return (
    <div className="notes:flex notes:items-center notes:justify-between notes:border-b notes:border-slate-800 notes:bg-slate-900/60 notes:px-5 notes:py-2.5 notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-slate-500">
      <span>{day}</span>
      <span>{total}</span>
    </div>
  );
}

function entryTagToneClasses(tone: MetricsEntryTagTone) {
  if (tone === "research")
    return "notes:border-violet-500/40 notes:bg-violet-500/10 notes:text-violet-300";
  if (tone === "project")
    return "notes:border-amber-500/40 notes:bg-amber-500/10 notes:text-amber-300";
  return "notes:border-slate-700 notes:bg-slate-900 notes:text-slate-300";
}

type EntryTagProps = {
  label: string;
  tone: MetricsEntryTagTone;
};

function EntryTag({ label, tone }: EntryTagProps) {
  return (
    <span
      className={cn(
        "notes:inline-flex notes:items-center notes:rounded notes:border notes:px-2 notes:py-0.5 notes:text-xs notes:font-bold notes:uppercase notes:tracking-wider",
        entryTagToneClasses(tone),
      )}
    >
      {label}
    </span>
  );
}

type EntryRowProps = {
  entry: MetricsEntryModel;
  divider?: boolean;
  onOpen?: (id: string) => void;
};

function EntryRow({ entry, divider, onOpen }: EntryRowProps) {
  return (
    <div
      className={cn(
        "notes:flex notes:items-center notes:justify-between notes:gap-6 notes:px-5 notes:py-4",
        divider ? "notes:border-t notes:border-slate-800" : null,
      )}
    >
      <button
        type="button"
        onClick={() => onOpen?.(entry.id)}
        className="notes:flex notes:min-w-0 notes:flex-1 notes:flex-col notes:gap-1.5 notes:text-left"
      >
        <div className="notes:flex notes:flex-wrap notes:items-center notes:gap-2">
          <span className="notes:text-sm notes:font-semibold notes:text-slate-100">
            {entry.title}
          </span>
          <EntryTag label={entry.tag.label} tone={entry.tag.tone} />
        </div>
        <div className="notes:flex notes:items-center notes:gap-3 notes:text-xs notes:text-slate-500">
          <span className="notes:inline-flex notes:items-center notes:gap-1">
            <Folder className="notes:size-3.5" />
            {entry.project}
          </span>
          <span className="notes:inline-flex notes:items-center notes:gap-1">
            <Clock3 className="notes:size-3.5" />
            {entry.timeRange}
          </span>
        </div>
      </button>
      <span className="notes:font-mono notes:text-sm notes:font-semibold notes:tabular-nums notes:text-slate-400">
        {entry.duration}
      </span>
    </div>
  );
}

type FABProps = {
  onClick?: () => void;
  label?: string;
};

function FAB({ onClick, label = "Add entry" }: FABProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="notes:fixed notes:bottom-8 notes:right-8 notes:z-30 notes:inline-flex notes:size-12 notes:items-center notes:justify-center notes:rounded-full notes:bg-violet-500 notes:text-white notes:shadow-xl notes:shadow-violet-500/40 notes:transition-transform notes:hover:scale-105 notes:hover:bg-violet-400"
    >
      <Plus className="notes:size-5" />
    </button>
  );
}

export const Metrics = {
  Shell,
  TopBar,
  Body,
  TimeTracker,
  TimeTrackerPill,
  SectionCard,
  SectionHeading,
  ProjectsList,
  ProjectRow,
  ViewAllLink,
  EntriesSection,
  EntriesToolbar,
  EntriesTable,
  DayHeader,
  EntryRow,
  EntryTag,
  FAB,
} as const;
