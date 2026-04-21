import type { ReactNode } from "react";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  Command,
  Flag,
  Layers,
  Palette,
  Plus,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { cn } from "../lib/utils";

export type DashboardRoadmapStatus = "mastered" | "in-progress" | "up-next";

export type DashboardRoadmapStep = {
  id: string;
  icon: "flag" | "layers" | "target";
  title: string;
  caption: string;
  status: DashboardRoadmapStatus;
};

export type DashboardFocusBar = {
  label: string;
  value: number;
};

export type DashboardPriority = {
  id: string;
  title: string;
  caption: string;
  done?: boolean;
  subtle?: boolean;
};

export type DashboardNoteTagColor = "violet" | "pink" | "green" | "slate";

export type DashboardNoteTag = {
  label: string;
  color: DashboardNoteTagColor;
};

export type DashboardNote = {
  id: string;
  icon: "book" | "palette" | "sparkles";
  iconTone: DashboardNoteTagColor;
  timeAgo: string;
  title: string;
  description: string;
  tags: DashboardNoteTag[];
};

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:min-h-full notes:flex-col notes:bg-slate-950 notes:text-slate-100">
      {children}
    </div>
  );
}

type TopBarProps = {
  brand: string;
  activeTab: string;
  tabs: string[];
  searchPlaceholder?: string;
};

function TopBar({ brand, activeTab, tabs, searchPlaceholder }: TopBarProps) {
  return (
    <header className="notes:sticky notes:top-0 notes:z-20 notes:flex notes:items-center notes:gap-6 notes:border-b notes:border-slate-900 notes:bg-slate-950/80 notes:px-6 notes:py-4 notes:backdrop-blur-xl">
      <p className="notes:font-heading notes:text-lg notes:font-bold notes:text-violet-400">
        {brand}
      </p>
      <nav className="notes:flex notes:items-center notes:gap-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={cn(
              "notes:relative notes:pb-1 notes:text-sm notes:font-medium notes:transition-colors",
              tab === activeTab
                ? "notes:text-violet-400"
                : "notes:text-slate-400 notes:hover:text-slate-200",
            )}
          >
            {tab}
            {tab === activeTab ? (
              <span className="notes:absolute notes:inset-x-0 notes:-bottom-px notes:h-0.5 notes:rounded-full notes:bg-violet-400" />
            ) : null}
          </button>
        ))}
      </nav>

      <div className="notes:mx-auto notes:w-full notes:max-w-xl">
        <div className="notes:flex notes:h-10 notes:items-center notes:gap-3 notes:rounded-full notes:bg-slate-900 notes:px-4 notes:text-sm notes:text-slate-500">
          <Search className="notes:size-4" />
          <span className="notes:flex-1 notes:truncate">
            {searchPlaceholder ?? "Search..."}
          </span>
          <span className="notes:inline-flex notes:items-center notes:gap-1 notes:text-xs notes:text-slate-500">
            <Command className="notes:size-3" />K
          </span>
        </div>
      </div>

      <div className="notes:ml-auto notes:flex notes:items-center notes:gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="notes:inline-flex notes:size-9 notes:items-center notes:justify-center notes:rounded-full notes:text-slate-400 notes:hover:bg-slate-900 notes:hover:text-slate-200"
        >
          <Bell className="notes:size-4" />
        </button>
        <div className="notes:size-9 notes:rounded-full notes:bg-gradient-to-br notes:from-violet-400 notes:via-violet-500 notes:to-fuchsia-500" />
      </div>
    </header>
  );
}

function Canvas({ children }: { children: ReactNode }) {
  return (
    <main className="notes:flex notes:min-h-full notes:flex-col notes:gap-6 notes:px-6 notes:py-6">
      {children}
    </main>
  );
}

type HeroProps = {
  title: ReactNode;
  description: string;
};

function Hero({ title, description }: HeroProps) {
  return (
    <section className="notes:relative notes:overflow-hidden notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-8">
      <div
        aria-hidden
        className="notes:absolute notes:-right-20 notes:-top-24 notes:size-72 notes:rounded-full notes:bg-violet-900/20 notes:blur-3xl"
      />
      <div
        aria-hidden
        className="notes:absolute notes:-right-10 notes:top-10 notes:size-56 notes:rounded-full notes:bg-pink-900/10 notes:blur-3xl"
      />
      <div className="notes:relative">
        <h1 className="notes:font-heading notes:text-3xl notes:font-bold notes:leading-tight notes:text-slate-100 notes:md:text-4xl">
          {title}
        </h1>
        <p className="notes:mt-3 notes:max-w-2xl notes:text-sm notes:leading-relaxed notes:text-slate-400">
          {description}
        </p>
      </div>
    </section>
  );
}

function BentoGrid({ children }: { children: ReactNode }) {
  return (
    <section className="notes:grid notes:grid-cols-1 notes:gap-4 notes:lg:grid-cols-3">
      {children}
    </section>
  );
}

function roadmapIcon(icon: DashboardRoadmapStep["icon"]) {
  if (icon === "flag") return Flag;
  if (icon === "layers") return Layers;
  return Target;
}

function roadmapToneClasses(status: DashboardRoadmapStatus) {
  if (status === "in-progress") {
    return {
      wrapper: "notes:border-violet-500/40 notes:bg-violet-900/20",
      icon: "notes:text-violet-300",
      caption: "notes:text-slate-400",
    };
  }
  if (status === "up-next") {
    return {
      wrapper: "notes:border-slate-800 notes:bg-slate-950/50 notes:opacity-60",
      icon: "notes:text-slate-500",
      caption: "notes:text-slate-600",
    };
  }
  return {
    wrapper: "notes:border-slate-700/50 notes:bg-slate-800/60",
    icon: "notes:text-violet-400",
    caption: "notes:text-slate-500",
  };
}

type LearningProgressProps = {
  eyebrow: string;
  title: string;
  percentLabel: string;
  percent: number;
  steps: DashboardRoadmapStep[];
};

function LearningProgress({
  eyebrow,
  title,
  percentLabel,
  percent,
  steps,
}: LearningProgressProps) {
  return (
    <article className="notes:relative notes:col-span-1 notes:overflow-hidden notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-6 notes:lg:col-span-2">
      <div className="notes:flex notes:items-start notes:justify-between notes:gap-6">
        <div>
          <p className="notes:text-xs notes:font-bold notes:tracking-wider notes:text-violet-400">
            {eyebrow}
          </p>
          <h3 className="notes:mt-2 notes:font-heading notes:text-2xl notes:font-bold notes:text-slate-100">
            {title}
          </h3>
        </div>
        <span className="notes:text-sm notes:font-medium notes:text-slate-400">
          {percentLabel}
        </span>
      </div>

      <div className="notes:mt-4 notes:h-1.5 notes:w-full notes:overflow-hidden notes:rounded-full notes:bg-slate-800">
        <div
          className="notes:h-full notes:rounded-full notes:bg-gradient-to-r notes:from-violet-500 notes:to-fuchsia-500"
          style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
        />
      </div>

      <div className="notes:mt-6 notes:grid notes:grid-cols-1 notes:gap-3 notes:sm:grid-cols-3">
        {steps.map((step) => {
          const Icon = roadmapIcon(step.icon);
          const tone = roadmapToneClasses(step.status);
          return (
            <div
              key={step.id}
              className={cn(
                "notes:flex notes:flex-col notes:gap-2 notes:rounded-xl notes:border notes:p-4",
                tone.wrapper,
              )}
            >
              <Icon className={cn("notes:size-4", tone.icon)} />
              <p className="notes:text-sm notes:font-semibold notes:text-slate-200">
                {step.title}
              </p>
              <p className={cn("notes:text-xs", tone.caption)}>{step.caption}</p>
            </div>
          );
        })}
      </div>
    </article>
  );
}

type FocusHoursProps = {
  title: string;
  periodLabel: string;
  bars: DashboardFocusBar[];
  highlightIndex?: number;
  totalLabel: string;
  totalValue: string;
  avgLabel: string;
  avgValue: string;
};

function FocusHours({
  title,
  periodLabel,
  bars,
  highlightIndex,
  totalLabel,
  totalValue,
  avgLabel,
  avgValue,
}: FocusHoursProps) {
  return (
    <article className="notes:flex notes:flex-col notes:gap-5 notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-6">
      <header className="notes:flex notes:items-center notes:justify-between">
        <h3 className="notes:font-heading notes:text-lg notes:font-bold notes:text-slate-100">
          {title}
        </h3>
        <span className="notes:text-xs notes:font-semibold notes:tracking-wider notes:text-violet-400">
          {periodLabel}
        </span>
      </header>

      <div className="notes:flex notes:h-32 notes:items-end notes:justify-between notes:gap-2">
        {bars.map((bar, i) => {
          const isHighlight = highlightIndex === i;
          const sizeClass =
            bar.value > 0.8
              ? "notes:h-28"
              : bar.value > 0.6
                ? "notes:h-24"
                : bar.value > 0.45
                  ? "notes:h-16"
                  : bar.value > 0.3
                    ? "notes:h-10"
                    : "notes:h-6";
          return (
            <div
              key={`${bar.label}-${i}`}
              className="notes:flex notes:h-full notes:flex-1 notes:flex-col notes:items-center notes:justify-end notes:gap-2"
            >
              <div
                className={cn(
                  "notes:w-3 notes:rounded-t-md",
                  sizeClass,
                  isHighlight
                    ? "notes:bg-gradient-to-t notes:from-violet-600 notes:to-violet-400"
                    : "notes:bg-slate-800",
                )}
              />
              <span
                className={cn(
                  "notes:text-xs notes:font-bold",
                  isHighlight ? "notes:text-violet-400" : "notes:text-slate-500",
                )}
              >
                {bar.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="notes:grid notes:grid-cols-2 notes:border-t notes:border-slate-800 notes:pt-4">
        <div>
          <p className="notes:text-xs notes:font-semibold notes:tracking-wider notes:text-slate-500">
            {totalLabel}
          </p>
          <p className="notes:mt-1 notes:font-heading notes:text-lg notes:font-bold notes:text-slate-100">
            {totalValue}
          </p>
        </div>
        <div className="notes:text-right">
          <p className="notes:text-xs notes:font-semibold notes:tracking-wider notes:text-slate-500">
            {avgLabel}
          </p>
          <p className="notes:mt-1 notes:font-heading notes:text-lg notes:font-bold notes:text-slate-100">
            {avgValue}
          </p>
        </div>
      </div>
    </article>
  );
}

type TopPrioritiesProps = {
  title: string;
  countLabel: string;
  items: DashboardPriority[];
  addLabel: string;
  onAddTask?: () => void;
  onToggle?: (id: string) => void;
};

function TopPriorities({
  title,
  countLabel,
  items,
  addLabel,
  onAddTask,
  onToggle,
}: TopPrioritiesProps) {
  return (
    <article className="notes:flex notes:flex-col notes:gap-4 notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900/60 notes:p-6">
      <header className="notes:flex notes:items-center notes:justify-between">
        <h3 className="notes:font-heading notes:text-lg notes:font-bold notes:text-slate-100">
          {title}
        </h3>
        <span className="notes:rounded notes:bg-violet-900/30 notes:px-2 notes:py-1 notes:text-xs notes:font-bold notes:tracking-wider notes:text-violet-300">
          {countLabel}
        </span>
      </header>

      <ul className="notes:flex notes:flex-col notes:gap-3">
        {items.map((item) => (
          <li
            key={item.id}
            className={cn(
              "notes:flex notes:items-center notes:gap-3 notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:px-3 notes:py-3 notes:shadow-lg notes:shadow-black/20",
              item.subtle ? "notes:opacity-60" : undefined,
            )}
          >
            <button
              type="button"
              onClick={() => onToggle?.(item.id)}
              aria-label={item.done ? "Mark as not done" : "Mark as done"}
              className={cn(
                "notes:flex notes:size-5 notes:shrink-0 notes:items-center notes:justify-center notes:rounded notes:border-2 notes:border-slate-600 notes:text-transparent notes:transition-colors",
                item.done
                  ? "notes:border-violet-500 notes:bg-violet-500 notes:text-white"
                  : "notes:hover:border-slate-400",
              )}
            >
              {item.done ? <Check className="notes:size-3" /> : null}
            </button>
            <div className="notes:min-w-0 notes:flex-1">
              <p className="notes:truncate notes:text-sm notes:font-semibold notes:text-slate-100">
                {item.title}
              </p>
              <p className="notes:truncate notes:text-xs notes:text-slate-500">
                {item.caption}
              </p>
            </div>
            <Flag className="notes:size-4 notes:text-slate-600" />
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onAddTask}
        className="notes:inline-flex notes:w-full notes:items-center notes:justify-center notes:gap-2 notes:rounded-xl notes:border-2 notes:border-dashed notes:border-slate-700 notes:px-4 notes:py-3 notes:text-sm notes:font-semibold notes:text-slate-500 notes:transition-colors notes:hover:border-slate-500 notes:hover:text-slate-300"
      >
        <Plus className="notes:size-4" />
        {addLabel}
      </button>
    </article>
  );
}

function noteIcon(icon: DashboardNote["icon"]) {
  if (icon === "book") return BookOpen;
  if (icon === "palette") return Palette;
  return Sparkles;
}

function iconToneClasses(tone: DashboardNoteTagColor) {
  if (tone === "violet") return "notes:bg-violet-900/30 notes:text-violet-300";
  if (tone === "pink") return "notes:bg-pink-900/30 notes:text-pink-300";
  if (tone === "green") return "notes:bg-green-900/30 notes:text-green-300";
  return "notes:bg-slate-800 notes:text-slate-400";
}

function tagToneClasses(tone: DashboardNoteTagColor) {
  if (tone === "violet") return "notes:bg-violet-900/30 notes:text-violet-300";
  if (tone === "pink") return "notes:bg-pink-900/30 notes:text-pink-300";
  if (tone === "green") return "notes:bg-green-900/30 notes:text-green-300";
  return "notes:bg-slate-800 notes:text-slate-400";
}

function NoteCard({ note }: { note: DashboardNote }) {
  const Icon = noteIcon(note.icon);
  return (
    <article className="notes:flex notes:h-full notes:flex-col notes:gap-3 notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-5 notes:shadow-xl notes:shadow-black/20 notes:transition-colors notes:hover:border-slate-700">
      <header className="notes:flex notes:items-center notes:justify-between">
        <span
          className={cn(
            "notes:inline-flex notes:size-8 notes:items-center notes:justify-center notes:rounded-lg",
            iconToneClasses(note.iconTone),
          )}
        >
          <Icon className="notes:size-4" />
        </span>
        <span className="notes:text-xs notes:font-semibold notes:text-slate-500">
          {note.timeAgo}
        </span>
      </header>
      <h4 className="notes:font-heading notes:text-base notes:font-bold notes:leading-snug notes:text-slate-100">
        {note.title}
      </h4>
      <p className="notes:text-sm notes:leading-relaxed notes:text-slate-400">
        {note.description}
      </p>
      <footer className="notes:mt-auto notes:flex notes:flex-wrap notes:items-center notes:gap-1.5 notes:pt-2">
        {note.tags.map((tag) => (
          <span
            key={tag.label}
            className={cn(
              "notes:rounded notes:px-1.5 notes:py-0.5 notes:text-xs notes:font-bold notes:uppercase notes:tracking-wider",
              tagToneClasses(tag.color),
            )}
          >
            {tag.label}
          </span>
        ))}
      </footer>
    </article>
  );
}

type RecentNotesProps = {
  title: string;
  viewAllLabel: string;
  notes: DashboardNote[];
  onViewAll?: () => void;
};

function RecentNotes({
  title,
  viewAllLabel,
  notes,
  onViewAll,
}: RecentNotesProps) {
  return (
    <section className="notes:flex notes:flex-col notes:gap-4">
      <header className="notes:flex notes:items-end notes:justify-between">
        <h3 className="notes:font-heading notes:text-lg notes:font-bold notes:text-slate-100">
          {title}
        </h3>
        <button
          type="button"
          onClick={onViewAll}
          className="notes:inline-flex notes:items-center notes:gap-1 notes:text-sm notes:font-semibold notes:text-violet-400 notes:hover:text-violet-300"
        >
          {viewAllLabel}
          <ArrowRight className="notes:size-3.5" />
        </button>
      </header>
      <div className="notes:grid notes:grid-cols-1 notes:gap-4 notes:md:grid-cols-2 notes:lg:grid-cols-3">
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>
    </section>
  );
}

function LowerGrid({ children }: { children: ReactNode }) {
  return (
    <section className="notes:grid notes:grid-cols-1 notes:gap-6 notes:lg:grid-cols-3">
      {children}
    </section>
  );
}

export const Dashboard = {
  Shell,
  TopBar,
  Canvas,
  Hero,
  BentoGrid,
  LearningProgress,
  FocusHours,
  TopPriorities,
  RecentNotes,
  NoteCard,
  LowerGrid,
} as const;
