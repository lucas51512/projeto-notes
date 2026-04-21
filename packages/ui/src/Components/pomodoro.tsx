import type { ReactNode } from "react";
import { ChevronDown, Flame, Sparkles } from "lucide-react";
import { cn } from "../lib/utils";

export type PomodoroModeId = "focus" | "shortBreak" | "longBreak";

export type PomodoroModeOption = {
  id: PomodoroModeId;
  label: string;
};

export type PomodoroSessionTag = "study" | "tasks" | "creative";

export type PomodoroSessionItem = {
  id: string;
  title: string;
  timeRange: string;
  tag: PomodoroSessionTag;
  tagLabel: string;
  durationLabel: string;
};

function Canvas({ children }: { children: ReactNode }) {
  return (
    <div className="notes:min-h-full notes:bg-slate-950 notes:px-6 notes:pb-10 notes:pt-8 notes:text-slate-100">
      {children}
    </div>
  );
}

function Grid({ children }: { children: ReactNode }) {
  return (
    <div className="notes:mx-auto notes:flex notes:max-w-6xl notes:flex-col notes:gap-8 notes:lg:flex-row">
      {children}
    </div>
  );
}

function MainColumn({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:min-w-0 notes:flex-1 notes:flex-col notes:gap-8">
      {children}
    </div>
  );
}

function SideColumn({ children }: { children: ReactNode }) {
  return (
    <aside className="notes:flex notes:w-full notes:shrink-0 notes:flex-col notes:gap-6 notes:lg:w-80">
      {children}
    </aside>
  );
}

type TimerCardProps = {
  modes: PomodoroModeOption[];
  activeMode: PomodoroModeId;
  onSelectMode: (id: PomodoroModeId) => void;
  clockDisplay: string;
  subtitle: string;
  startPauseLabel: string;
  onToggleRunning: () => void;
  children?: ReactNode;
};

function TimerCard({
  modes,
  activeMode,
  onSelectMode,
  clockDisplay,
  subtitle,
  startPauseLabel,
  onToggleRunning,
  children,
}: TimerCardProps) {
  return (
    <section className="notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-10 notes:md:p-12">
      <div className="notes:flex notes:flex-wrap notes:items-center notes:justify-center notes:gap-2 notes:md:gap-4">
        {modes.map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => onSelectMode(pill.id)}
            className={cn(
              "notes:rounded-full notes:px-6 notes:py-2 notes:text-sm notes:font-medium notes:transition-colors",
              activeMode === pill.id
                ? "notes:border notes:border-violet-500/40 notes:bg-violet-500/10 notes:text-violet-400"
                : "notes:text-slate-400 notes:hover:text-slate-200",
            )}
          >
            {pill.label}
          </button>
        ))}
      </div>

      <div className="notes:relative notes:mt-10 notes:flex notes:flex-col notes:items-center notes:gap-4">
        <h2 className="notes:text-center notes:font-heading notes:text-6xl notes:font-extrabold notes:tracking-tight notes:drop-shadow-[0_0_40px_rgba(99,91,255,0.3)] notes:md:text-8xl">
          {clockDisplay}
        </h2>
        <p className="notes:text-center notes:text-sm notes:font-semibold notes:tracking-widest notes:text-violet-400">
          {subtitle}
        </p>

        <div
          aria-hidden
          className="notes:pointer-events-none notes:absolute notes:inset-x-0 notes:top-1/2 notes:flex notes:-translate-y-1/2 notes:justify-center notes:opacity-40"
        >
          <div className="notes:size-48 notes:rounded-full notes:border notes:border-dashed notes:border-slate-700" />
        </div>
      </div>

      <div className="notes:relative notes:z-10 notes:mt-10 notes:flex notes:flex-col notes:items-center notes:gap-6">
        <button
          type="button"
          onClick={onToggleRunning}
          className="notes:inline-flex notes:h-12 notes:items-center notes:justify-center notes:rounded-xl notes:bg-violet-500 notes:px-8 notes:text-base notes:font-semibold notes:text-white notes:shadow-lg notes:shadow-violet-500/30 notes:transition-colors notes:hover:bg-violet-400"
        >
          {startPauseLabel}
        </button>

        {children}
      </div>
    </section>
  );
}

type MiniSettingsProps = {
  timerValue: string;
  alarmValue: string;
  autoStartEnabled: boolean;
  onToggleAutoStart: () => void;
};

function MiniSettings({
  timerValue,
  alarmValue,
  autoStartEnabled,
  onToggleAutoStart,
}: MiniSettingsProps) {
  return (
    <div className="notes:w-full notes:max-w-md notes:border-t notes:border-slate-800 notes:pt-8">
      <div className="notes:flex notes:flex-col notes:gap-6">
        <button
          type="button"
          className="notes:flex notes:w-full notes:items-center notes:justify-between notes:text-left"
        >
          <div>
            <p className="notes:text-xs notes:font-semibold notes:tracking-wider notes:text-slate-500">
              TIMER
            </p>
            <p className="notes:mt-1 notes:text-sm notes:font-medium notes:text-slate-100">
              {timerValue}
            </p>
          </div>
          <ChevronDown className="notes:size-4 notes:text-slate-500" />
        </button>
        <button
          type="button"
          className="notes:flex notes:w-full notes:items-center notes:justify-between notes:text-left"
        >
          <div>
            <p className="notes:text-xs notes:font-semibold notes:tracking-wider notes:text-slate-500">
              ALARM
            </p>
            <p className="notes:mt-1 notes:text-sm notes:font-medium notes:text-slate-100">
              {alarmValue}
            </p>
          </div>
          <ChevronDown className="notes:size-4 notes:text-slate-500" />
        </button>
        <button
          type="button"
          onClick={onToggleAutoStart}
          className="notes:flex notes:w-full notes:items-center notes:justify-between notes:text-left"
        >
          <div>
            <p className="notes:text-xs notes:font-semibold notes:tracking-wider notes:text-slate-500">
              AUTO-START
            </p>
            <p
              className={cn(
                "notes:mt-1 notes:text-sm notes:font-medium",
                autoStartEnabled ? "notes:text-violet-400" : "notes:text-slate-100",
              )}
            >
              {autoStartEnabled ? "Enabled" : "Disabled"}
            </p>
          </div>
          <ChevronDown className="notes:size-4 notes:text-slate-500" />
        </button>
      </div>
    </div>
  );
}

function tagThumbClass(tag: PomodoroSessionTag): string {
  if (tag === "study") return "notes:bg-pink-300";
  if (tag === "tasks") return "notes:bg-violet-500/10";
  return "notes:bg-slate-800";
}

function tagBadgeClass(tag: PomodoroSessionTag): string {
  if (tag === "study") return "notes:bg-pink-300 notes:text-pink-950";
  if (tag === "tasks") return "notes:bg-violet-500/10 notes:text-violet-400";
  return "notes:bg-slate-800 notes:text-slate-400";
}

function SessionHistoryRow({ row }: { row: PomodoroSessionItem }) {
  return (
    <li className="notes:flex notes:items-center notes:justify-between notes:gap-4 notes:rounded-lg notes:bg-slate-900 notes:px-4 notes:py-4">
      <div className="notes:flex notes:min-w-0 notes:items-center notes:gap-3">
        <div
          className={cn(
            "notes:size-10 notes:shrink-0 notes:rounded-lg",
            tagThumbClass(row.tag),
          )}
        />
        <div className="notes:min-w-0">
          <p className="notes:truncate notes:text-sm notes:font-medium notes:text-slate-100">
            {row.title}
          </p>
          <p className="notes:text-xs notes:text-slate-500">{row.timeRange}</p>
        </div>
      </div>
      <div className="notes:flex notes:shrink-0 notes:items-center notes:gap-2">
        <span
          className={cn(
            "notes:rounded notes:px-1.5 notes:py-0.5 notes:text-xs notes:font-bold notes:uppercase",
            tagBadgeClass(row.tag),
          )}
        >
          {row.tagLabel}
        </span>
        <span className="notes:text-sm notes:font-bold notes:text-slate-100">
          {row.durationLabel}
        </span>
      </div>
    </li>
  );
}

type SessionHistoryProps = {
  heading: string;
  subheading: string;
  items: PomodoroSessionItem[];
  onViewAll?: () => void;
};

function SessionHistory({
  heading,
  subheading,
  items,
  onViewAll,
}: SessionHistoryProps) {
  return (
    <section className="notes:flex notes:flex-col notes:gap-4">
      <div className="notes:flex notes:items-start notes:justify-between notes:gap-4">
        <div>
          <h3 className="notes:font-heading notes:text-lg notes:font-bold notes:text-slate-100">
            {heading}
          </h3>
          <p className="notes:mt-1 notes:text-sm notes:text-slate-500">
            {subheading}
          </p>
        </div>
        <button
          type="button"
          onClick={onViewAll}
          className="notes:text-sm notes:font-semibold notes:text-violet-400 notes:hover:text-violet-300"
        >
          View All
        </button>
      </div>

      <div className="notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-800 notes:p-1">
        <ul className="notes:flex notes:flex-col notes:gap-0.5">
          {items.map((row) => (
            <SessionHistoryRow key={row.id} row={row} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function DailyGoalRing({ percent }: { percent: number }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const dash = (percent / 100) * c;
  return (
    <svg viewBox="0 0 120 120" className="notes:size-28 notes:shrink-0" aria-hidden>
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        className="notes:stroke-slate-800"
        strokeWidth="8"
      />
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        className="notes:stroke-violet-500"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c}`}
        transform="rotate(-90 60 60)"
      />
    </svg>
  );
}

type DailyGoalPanelProps = {
  title?: string;
  focused: string;
  message: string;
  percent: number;
  onAdjust?: () => void;
};

function DailyGoalPanel({
  title = "Daily Goal",
  focused,
  message,
  percent,
  onAdjust,
}: DailyGoalPanelProps) {
  return (
    <section className="notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-8">
      <h3 className="notes:font-heading notes:text-base notes:font-bold notes:text-slate-100">
        {title}
      </h3>
      <div className="notes:mt-6 notes:flex notes:flex-col notes:items-center notes:gap-2">
        <p className="notes:text-center notes:font-heading notes:text-xl notes:font-bold notes:text-slate-100">
          {focused}
        </p>
        <p className="notes:text-center notes:text-sm notes:leading-relaxed notes:text-slate-500">
          {message}
        </p>
      </div>
      <button
        type="button"
        onClick={onAdjust}
        className="notes:mt-6 notes:w-full notes:rounded-lg notes:border notes:border-slate-700 notes:bg-transparent notes:px-4 notes:py-2 notes:text-sm notes:font-semibold notes:text-violet-400 notes:hover:bg-slate-800"
      >
        Adjust Goals
      </button>
      <div className="notes:relative notes:mt-8 notes:flex notes:items-center notes:justify-center">
        <DailyGoalRing percent={percent} />
        <div className="notes:absolute notes:flex notes:flex-col notes:items-center">
          <span className="notes:font-heading notes:text-2xl notes:font-extrabold notes:text-slate-100">
            {percent}%
          </span>
          <span className="notes:text-xs notes:font-semibold notes:tracking-wider notes:text-slate-500">
            COMPLETE
          </span>
        </div>
      </div>
    </section>
  );
}

type InsightBentoProps = {
  streak: number | string;
  focusRating: string;
};

function InsightBento({ streak, focusRating }: InsightBentoProps) {
  return (
    <div className="notes:grid notes:grid-cols-2 notes:gap-3">
      <div className="notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-5">
        <div className="notes:mb-3 notes:flex notes:justify-center notes:text-violet-400">
          <Flame className="notes:size-5" />
        </div>
        <p className="notes:font-heading notes:text-2xl notes:font-extrabold notes:text-slate-100">
          {streak}
        </p>
        <p className="notes:text-xs notes:font-medium notes:text-slate-500">Day Streak</p>
      </div>
      <div className="notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-5">
        <div className="notes:mb-3 notes:flex notes:justify-center notes:text-violet-400">
          <Sparkles className="notes:size-5" />
        </div>
        <p className="notes:font-heading notes:text-2xl notes:font-extrabold notes:text-slate-100">
          {focusRating}
        </p>
        <p className="notes:text-xs notes:font-medium notes:text-slate-500">Focus Rating</p>
      </div>
    </div>
  );
}

type WeeklyActivityProps = {
  title?: string;
  labels: readonly string[];
  levels: number[];
  highlightIndex?: number;
};

function WeeklyActivity({
  title = "WEEKLY ACTIVITY",
  labels,
  levels,
  highlightIndex,
}: WeeklyActivityProps) {
  return (
    <section className="notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-8">
      <h3 className="notes:mb-4 notes:text-xs notes:font-bold notes:tracking-wider notes:text-slate-500">
        {title}
      </h3>
      <div className="notes:flex notes:h-28 notes:items-end notes:justify-between notes:gap-1 notes:px-1">
        {levels.map((level, i) => {
          const isHighlight = highlightIndex === i;
          const sizeClass =
            level > 0.65
              ? "notes:h-20"
              : level > 0.5
                ? "notes:h-16"
                : level > 0.35
                  ? "notes:h-12"
                  : "notes:h-8";
          return (
            <div
              key={`${labels[i]}-${i}`}
              className="notes:flex notes:h-full notes:flex-1 notes:flex-col notes:items-center notes:justify-end notes:gap-2"
            >
              <div
                className={cn(
                  "notes:w-2 notes:rounded-sm",
                  sizeClass,
                  isHighlight ? "notes:bg-violet-500" : "notes:bg-slate-700",
                )}
              />
              <span
                className={cn(
                  "notes:text-xs notes:font-bold",
                  isHighlight ? "notes:text-violet-400" : "notes:text-slate-500",
                )}
              >
                {labels[i]}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export const Pomodoro = {
  Canvas,
  Grid,
  MainColumn,
  SideColumn,
  TimerCard,
  MiniSettings,
  SessionHistory,
  SessionHistoryRow,
  DailyGoalPanel,
  InsightBento,
  WeeklyActivity,
} as const;
