import type { ReactNode } from "react";
import {
  Check,
  Clock,
  Flag,
  GripVertical,
  MessageSquare,
  Paperclip,
  Plus,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "../lib/utils";

export type TasksColumnTone = "amber" | "violet" | "emerald";

export type TasksCategoryTone =
  | "design"
  | "tasks"
  | "study"
  | "marketing"
  | "neutral";

export type TasksPriorityTone = "high" | "medium" | "low";

export type TasksCardMetaKind = "comment" | "attachment" | "time";

export type TasksCardMeta = {
  id: string;
  kind: TasksCardMetaKind;
  label?: string;
};

export type TasksCardModel = {
  id: string;
  category: string;
  categoryTone: TasksCategoryTone;
  title: string;
  priority?: {
    label: string;
    tone: TasksPriorityTone;
  };
  dueDate: string;
  meta?: TasksCardMeta[];
  progress?: number;
  completed?: boolean;
  dimmed?: boolean;
};

export type TasksColumnModel = {
  id: string;
  title: string;
  tone: TasksColumnTone;
  count: number;
  cards: TasksCardModel[];
};

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:min-h-full notes:flex-col notes:bg-slate-950 notes:text-slate-100">
      {children}
    </div>
  );
}

function Body({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:min-w-0 notes:flex-1 notes:flex-col notes:gap-8 notes:px-10 notes:pb-16 notes:pt-10">
      {children}
    </div>
  );
}

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
};

function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <section className="notes:flex notes:flex-wrap notes:items-start notes:justify-between notes:gap-4">
      <div className="notes:flex notes:flex-col notes:gap-2">
        <h1 className="notes:font-heading notes:text-3xl notes:font-bold notes:text-slate-100 notes:md:text-4xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="notes:text-sm notes:text-slate-400">{subtitle}</p>
        ) : null}
      </div>
      {actions ? (
        <div className="notes:flex notes:items-center notes:gap-2">{actions}</div>
      ) : null}
    </section>
  );
}

type FilterButtonProps = {
  label?: string;
  onClick?: () => void;
};

function FilterButton({ label = "Filter", onClick }: FilterButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:inline-flex notes:h-9 notes:items-center notes:gap-2 notes:rounded-lg notes:border notes:border-slate-800 notes:bg-slate-900 notes:px-4 notes:text-sm notes:font-medium notes:text-slate-200 notes:transition-colors notes:hover:border-slate-700 notes:hover:bg-slate-800"
    >
      <SlidersHorizontal className="notes:size-4" />
      {label}
    </button>
  );
}

type QuickAddButtonProps = {
  label?: string;
  onClick?: () => void;
};

function QuickAddButton({ label = "Quick Add", onClick }: QuickAddButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:inline-flex notes:h-9 notes:items-center notes:gap-2 notes:rounded-lg notes:bg-violet-500 notes:px-4 notes:text-sm notes:font-semibold notes:text-white notes:shadow-lg notes:shadow-violet-500/30 notes:transition-colors notes:hover:bg-violet-400"
    >
      <Plus className="notes:size-4" />
      {label}
    </button>
  );
}

function Board({ children }: { children: ReactNode }) {
  return (
    <div className="notes:grid notes:flex-1 notes:grid-cols-1 notes:gap-4 notes:md:grid-cols-2 notes:xl:grid-cols-3">
      {children}
    </div>
  );
}

function columnToneClasses(tone: TasksColumnTone) {
  if (tone === "violet") {
    return {
      dot: "notes:bg-violet-500",
      label: "notes:text-violet-400",
      count: "notes:bg-violet-500/15 notes:text-violet-300",
    };
  }
  if (tone === "emerald") {
    return {
      dot: "notes:bg-emerald-500",
      label: "notes:text-emerald-400",
      count: "notes:bg-emerald-500/15 notes:text-emerald-300",
    };
  }
  return {
    dot: "notes:bg-amber-400",
    label: "notes:text-amber-300",
    count: "notes:bg-slate-800 notes:text-slate-200",
  };
}

type ColumnProps = {
  title: string;
  count: number;
  tone: TasksColumnTone;
  onAdd?: () => void;
  children: ReactNode;
};

function Column({ title, count, tone, onAdd, children }: ColumnProps) {
  const toneClasses = columnToneClasses(tone);
  return (
    <section className="notes:flex notes:h-full notes:flex-col notes:gap-4 notes:rounded-2xl notes:border notes:border-slate-800/60 notes:bg-slate-900/40 notes:p-4">
      <header className="notes:flex notes:items-center notes:justify-between">
        <div className="notes:flex notes:items-center notes:gap-2">
          <span
            className={cn(
              "notes:size-1.5 notes:rounded-full",
              toneClasses.dot,
            )}
            aria-hidden
          />
          <span
            className={cn(
              "notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest",
              toneClasses.label,
            )}
          >
            {title}
          </span>
          <span
            className={cn(
              "notes:inline-flex notes:h-5 notes:min-w-5 notes:items-center notes:justify-center notes:rounded-md notes:px-1.5 notes:text-xs notes:font-semibold",
              toneClasses.count,
            )}
          >
            {count}
          </span>
        </div>
        <button
          type="button"
          aria-label={`Add card to ${title}`}
          onClick={onAdd}
          className="notes:inline-flex notes:size-7 notes:items-center notes:justify-center notes:rounded-lg notes:text-slate-500 notes:transition-colors notes:hover:bg-slate-800 notes:hover:text-slate-200"
        >
          <Plus className="notes:size-4" />
        </button>
      </header>

      <div className="notes:flex notes:flex-1 notes:flex-col notes:gap-3">
        {children}
      </div>
    </section>
  );
}

function categoryToneClasses(tone: TasksCategoryTone) {
  if (tone === "design")
    return "notes:bg-violet-500/20 notes:text-violet-300";
  if (tone === "tasks")
    return "notes:bg-slate-700/40 notes:text-slate-200";
  if (tone === "study")
    return "notes:bg-emerald-900/40 notes:text-emerald-300";
  if (tone === "marketing")
    return "notes:bg-slate-800 notes:text-slate-400";
  return "notes:bg-slate-800 notes:text-slate-300";
}

type CategoryTagProps = {
  label: string;
  tone: TasksCategoryTone;
};

function CategoryTag({ label, tone }: CategoryTagProps) {
  return (
    <span
      className={cn(
        "notes:inline-flex notes:items-center notes:rounded notes:px-2 notes:py-0.5 notes:text-xs notes:font-bold notes:uppercase notes:tracking-wider",
        categoryToneClasses(tone),
      )}
    >
      {label}
    </span>
  );
}

function priorityToneClasses(tone: TasksPriorityTone) {
  if (tone === "high") return "notes:bg-red-900/60 notes:text-red-200";
  if (tone === "medium") return "notes:bg-slate-700 notes:text-slate-200";
  return "notes:bg-emerald-900/40 notes:text-emerald-300";
}

type PriorityBadgeProps = {
  label: string;
  tone: TasksPriorityTone;
};

function PriorityBadge({ label, tone }: PriorityBadgeProps) {
  return (
    <span
      className={cn(
        "notes:inline-flex notes:items-center notes:gap-1 notes:rounded notes:px-2 notes:py-0.5 notes:text-xs notes:font-semibold",
        priorityToneClasses(tone),
      )}
    >
      <Flag className="notes:size-3" />
      {label}
    </span>
  );
}

function CompletedBadge({ label = "Completed" }: { label?: string }) {
  return (
    <span className="notes:inline-flex notes:items-center notes:gap-1 notes:rounded notes:bg-emerald-900/40 notes:px-2 notes:py-0.5 notes:text-xs notes:font-bold notes:uppercase notes:tracking-wider notes:text-emerald-300">
      <Check className="notes:size-3" />
      {label}
    </span>
  );
}

type ProgressBarProps = {
  value: number;
};

function ProgressBar({ value }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className="notes:h-1.5 notes:w-full notes:overflow-hidden notes:rounded-full notes:bg-slate-800">
      <div
        className="notes:h-full notes:rounded-full notes:bg-gradient-to-r notes:from-violet-500 notes:via-violet-400 notes:to-fuchsia-500"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

function cardMetaIcon(kind: TasksCardMetaKind) {
  if (kind === "comment") return MessageSquare;
  if (kind === "attachment") return Paperclip;
  return Clock;
}

type CardProps = {
  card: TasksCardModel;
  onOpen?: (id: string) => void;
  onMore?: (id: string) => void;
};

function Card({ card, onOpen, onMore }: CardProps) {
  return (
    <article
      className={cn(
        "notes:group notes:flex notes:flex-col notes:gap-3 notes:rounded-xl notes:border notes:border-slate-800/80 notes:bg-slate-950 notes:p-4 notes:shadow-sm notes:transition-colors notes:hover:border-slate-700",
        card.dimmed ? "notes:opacity-70" : null,
      )}
    >
      <header className="notes:flex notes:items-center notes:justify-between">
        <CategoryTag label={card.category} tone={card.categoryTone} />
        <button
          type="button"
          aria-label="More actions"
          onClick={() => onMore?.(card.id)}
          className="notes:inline-flex notes:size-6 notes:items-center notes:justify-center notes:rounded notes:text-slate-600 notes:transition-colors notes:hover:text-slate-300"
        >
          <GripVertical className="notes:size-4" />
        </button>
      </header>

      <button
        type="button"
        onClick={() => onOpen?.(card.id)}
        className="notes:text-left notes:text-sm notes:font-semibold notes:leading-snug notes:text-slate-100 notes:transition-colors notes:hover:text-violet-300"
      >
        {card.title}
      </button>

      {card.priority ? (
        <div>
          <PriorityBadge label={card.priority.label} tone={card.priority.tone} />
        </div>
      ) : null}

      {typeof card.progress === "number" ? (
        <ProgressBar value={card.progress} />
      ) : null}

      <footer className="notes:flex notes:items-center notes:justify-between notes:border-t notes:border-slate-800/80 notes:pt-3">
        <div className="notes:flex notes:items-center notes:gap-2">
          <span className="notes:size-6 notes:rounded-full notes:bg-gradient-to-br notes:from-violet-500 notes:via-fuchsia-500 notes:to-amber-400" />
          <span className="notes:text-xs notes:text-slate-400">{card.dueDate}</span>
        </div>
        <div className="notes:flex notes:items-center notes:gap-2">
          {card.completed ? <CompletedBadge /> : null}
          {(card.meta ?? []).map((meta) => {
            const Icon = cardMetaIcon(meta.kind);
            return (
              <span
                key={meta.id}
                className="notes:inline-flex notes:items-center notes:gap-1 notes:text-xs notes:text-slate-500"
              >
                <Icon className="notes:size-3.5" />
                {meta.label ? <span>{meta.label}</span> : null}
              </span>
            );
          })}
        </div>
      </footer>
    </article>
  );
}

type FABProps = {
  onClick?: () => void;
  label?: string;
};

function FAB({ onClick, label = "New task" }: FABProps) {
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

export const Tasks = {
  Shell,
  Body,
  PageHeader,
  FilterButton,
  QuickAddButton,
  Board,
  Column,
  Card,
  CategoryTag,
  PriorityBadge,
  CompletedBadge,
  ProgressBar,
  FAB,
} as const;
