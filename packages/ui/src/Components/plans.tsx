import type { ReactNode } from "react";
import {
  BarChart3,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Flame,
  Gavel,
  Lock,
  MessageCircle,
  Mountain,
  PlayCircle,
  Plus,
  Sparkles,
} from "lucide-react";
import { cn } from "../lib/utils";

export type PlansPhaseStatus = "done" | "active" | "locked";

export type PlansPhaseModel = {
  id: string;
  index: string;
  title: string;
  description: string;
  status: PlansPhaseStatus;
  statusLabel: string;
};

export type PlansSubjectIconKind =
  | "audit"
  | "accounting"
  | "law"
  | "statistics";

export type PlansEfficiencyTone = "high" | "medium" | "low" | "none";

export type PlansSubjectModel = {
  id: string;
  title: string;
  icon: PlansSubjectIconKind;
  efficiency: {
    label: string;
    tone: PlansEfficiencyTone;
  };
  lastSessionLabel: string;
  progressCurrent: number;
  progressTotal: number;
  progressLabel: string;
  topicsLabel: string;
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
    <div className="notes:flex notes:min-w-0 notes:flex-1 notes:flex-col notes:gap-10 notes:px-10 notes:pb-24 notes:pt-10">
      {children}
    </div>
  );
}

type HeaderSectionProps = {
  children: ReactNode;
};

function HeaderSection({ children }: HeaderSectionProps) {
  return (
    <section className="notes:grid notes:grid-cols-1 notes:gap-6 notes:lg:grid-cols-3">
      {children}
    </section>
  );
}

type TitleBlockProps = {
  title: string;
  subtitle: string;
  children?: ReactNode;
};

function TitleBlock({ title, subtitle, children }: TitleBlockProps) {
  return (
    <div className="notes:flex notes:flex-col notes:gap-6 notes:lg:col-span-2">
      <div className="notes:flex notes:flex-col notes:gap-2">
        <h1 className="notes:font-heading notes:text-3xl notes:font-bold notes:text-slate-100 notes:md:text-4xl">
          {title}
        </h1>
        <p className="notes:text-sm notes:text-slate-400">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

type ProgressSummaryProps = {
  label: string;
  percent: number;
  caption: string;
};

function ProgressSummary({ label, percent, caption }: ProgressSummaryProps) {
  const clamped = Math.min(100, Math.max(0, percent));
  return (
    <div className="notes:flex notes:flex-col notes:gap-3 notes:rounded-2xl notes:bg-slate-900 notes:p-6">
      <div className="notes:flex notes:items-baseline notes:justify-between">
        <span className="notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-violet-400">
          {label}
        </span>
        <span className="notes:font-heading notes:text-3xl notes:font-bold notes:text-slate-100">
          {clamped}%
        </span>
      </div>
      <div className="notes:h-2 notes:w-full notes:overflow-hidden notes:rounded-full notes:bg-slate-800">
        <div
          className="notes:h-full notes:rounded-full notes:bg-gradient-to-r notes:from-violet-500 notes:via-violet-400 notes:to-fuchsia-500"
          style={{ width: `${clamped}%` }}
        />
      </div>
      <p className="notes:text-xs notes:text-slate-400">{caption}</p>
    </div>
  );
}

type AICompanionProps = {
  label: string;
  children: ReactNode;
  stats: { id: string; value: string; caption: string; highlight?: boolean }[];
};

function AICompanion({ label, children, stats }: AICompanionProps) {
  return (
    <aside className="notes:flex notes:flex-col notes:gap-4 notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-6">
      <div className="notes:flex notes:items-center notes:gap-2">
        <Sparkles className="notes:size-4 notes:text-violet-400" />
        <span className="notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-violet-400">
          {label}
        </span>
      </div>
      <p className="notes:text-sm notes:leading-relaxed notes:text-slate-300">
        {children}
      </p>
      <div className="notes:grid notes:grid-cols-2 notes:gap-3">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={cn(
              "notes:flex notes:flex-col notes:gap-1 notes:rounded-xl notes:p-4",
              stat.highlight
                ? "notes:bg-violet-500 notes:text-white"
                : "notes:border notes:border-slate-800 notes:bg-slate-950 notes:text-slate-100",
            )}
          >
            <span className="notes:font-heading notes:text-2xl notes:font-bold">
              {stat.value}
            </span>
            <span
              className={cn(
                "notes:text-xs notes:font-semibold notes:uppercase notes:tracking-wider",
                stat.highlight ? "notes:text-violet-100" : "notes:text-slate-500",
              )}
            >
              {stat.caption}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}

type SectionHeadingProps = {
  children: ReactNode;
  action?: ReactNode;
};

function SectionHeading({ children, action }: SectionHeadingProps) {
  return (
    <header className="notes:flex notes:items-center notes:justify-between notes:gap-4">
      <div className="notes:flex notes:items-center notes:gap-2">
        <span
          className="notes:size-1.5 notes:rounded-full notes:bg-violet-500"
          aria-hidden
        />
        <h2 className="notes:font-heading notes:text-xl notes:font-bold notes:text-slate-100">
          {children}
        </h2>
      </div>
      {action ? (
        <div className="notes:flex notes:items-center">{action}</div>
      ) : null}
    </header>
  );
}

type SectionLinkProps = {
  children: ReactNode;
  onClick?: () => void;
};

function SectionLink({ children, onClick }: SectionLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:inline-flex notes:items-center notes:gap-1 notes:text-xs notes:font-semibold notes:text-violet-400 notes:transition-colors notes:hover:text-violet-300"
    >
      {children}
      <ChevronRight className="notes:size-3.5" />
    </button>
  );
}

function CurriculumGrid({ children }: { children: ReactNode }) {
  return (
    <div className="notes:grid notes:grid-cols-1 notes:gap-4 notes:md:grid-cols-2 notes:xl:grid-cols-4">
      {children}
    </div>
  );
}

function phaseStatusClasses(status: PlansPhaseStatus) {
  if (status === "done") {
    return {
      card: "notes:border-slate-800 notes:bg-slate-900",
      border: "notes:before:bg-emerald-500",
      index: "notes:text-emerald-400",
      title: "notes:text-slate-100",
      description: "notes:text-slate-400",
      status: "notes:text-emerald-400",
    };
  }
  if (status === "active") {
    return {
      card: "notes:border-violet-500/40 notes:bg-slate-900",
      border: "notes:before:bg-violet-500",
      index: "notes:text-violet-400",
      title: "notes:text-slate-100",
      description: "notes:text-slate-400",
      status: "notes:text-violet-400",
    };
  }
  return {
    card: "notes:border-slate-800/60 notes:bg-slate-900/40 notes:opacity-70",
    border: "notes:before:bg-slate-700",
    index: "notes:text-slate-500",
    title: "notes:text-slate-300",
    description: "notes:text-slate-500",
    status: "notes:text-slate-500",
  };
}

function phaseStatusIcon(status: PlansPhaseStatus) {
  if (status === "done") return CheckCircle2;
  if (status === "active") return PlayCircle;
  return Lock;
}

type PhaseCardProps = {
  phase: PlansPhaseModel;
};

function PhaseCard({ phase }: PhaseCardProps) {
  const classes = phaseStatusClasses(phase.status);
  const Icon = phaseStatusIcon(phase.status);
  return (
    <article
      className={cn(
        "notes:relative notes:flex notes:flex-col notes:gap-3 notes:overflow-hidden notes:rounded-2xl notes:border notes:p-5 notes:pl-6",
        "notes:before:absolute notes:before:inset-y-0 notes:before:left-0 notes:before:w-1",
        classes.card,
        classes.border,
      )}
    >
      <span
        className={cn(
          "notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest",
          classes.index,
        )}
      >
        {phase.index}
      </span>
      <h3
        className={cn(
          "notes:font-heading notes:text-lg notes:font-bold",
          classes.title,
        )}
      >
        {phase.title}
      </h3>
      <p className={cn("notes:text-sm notes:leading-relaxed", classes.description)}>
        {phase.description}
      </p>
      <div className={cn("notes:mt-auto notes:flex notes:items-center notes:gap-2 notes:text-xs notes:font-semibold", classes.status)}>
        <Icon className="notes:size-4" />
        {phase.statusLabel}
      </div>
    </article>
  );
}

function SubjectsGrid({ children }: { children: ReactNode }) {
  return (
    <div className="notes:grid notes:grid-cols-1 notes:gap-4 notes:md:grid-cols-2 notes:xl:grid-cols-3">
      {children}
    </div>
  );
}

function subjectIconClasses(icon: PlansSubjectIconKind) {
  if (icon === "audit")
    return { Icon: BookOpen, bg: "notes:bg-violet-500/20", fg: "notes:text-violet-300" };
  if (icon === "accounting")
    return { Icon: Calculator, bg: "notes:bg-amber-500/20", fg: "notes:text-amber-300" };
  if (icon === "law")
    return { Icon: Gavel, bg: "notes:bg-rose-500/20", fg: "notes:text-rose-300" };
  return { Icon: BarChart3, bg: "notes:bg-sky-500/20", fg: "notes:text-sky-300" };
}

function efficiencyToneClasses(tone: PlansEfficiencyTone) {
  if (tone === "high") return "notes:bg-emerald-500/15 notes:text-emerald-300";
  if (tone === "medium") return "notes:bg-amber-500/15 notes:text-amber-300";
  if (tone === "low") return "notes:bg-rose-500/15 notes:text-rose-300";
  return "notes:bg-slate-700/40 notes:text-slate-400";
}

type EfficiencyBadgeProps = {
  label: string;
  tone: PlansEfficiencyTone;
};

function EfficiencyBadge({ label, tone }: EfficiencyBadgeProps) {
  return (
    <span
      className={cn(
        "notes:inline-flex notes:items-center notes:rounded notes:px-2 notes:py-0.5 notes:text-xs notes:font-bold",
        efficiencyToneClasses(tone),
      )}
    >
      {label}
    </span>
  );
}

type SubjectCardProps = {
  subject: PlansSubjectModel;
  onOpen?: (id: string) => void;
};

function SubjectCard({ subject, onOpen }: SubjectCardProps) {
  const iconTheme = subjectIconClasses(subject.icon);
  const Icon = iconTheme.Icon;
  const pct =
    subject.progressTotal > 0
      ? Math.round((subject.progressCurrent / subject.progressTotal) * 100)
      : 0;
  return (
    <button
      type="button"
      onClick={() => onOpen?.(subject.id)}
      className="notes:group notes:flex notes:flex-col notes:gap-4 notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-5 notes:text-left notes:transition-colors notes:hover:border-slate-700"
    >
      <header className="notes:flex notes:items-start notes:justify-between">
        <span
          className={cn(
            "notes:inline-flex notes:size-10 notes:items-center notes:justify-center notes:rounded-xl",
            iconTheme.bg,
            iconTheme.fg,
          )}
        >
          <Icon className="notes:size-5" />
        </span>
        <EfficiencyBadge
          label={subject.efficiency.label}
          tone={subject.efficiency.tone}
        />
      </header>

      <div className="notes:flex notes:flex-col notes:gap-1">
        <h3 className="notes:font-heading notes:text-lg notes:font-bold notes:text-slate-100">
          {subject.title}
        </h3>
        <p className="notes:text-xs notes:text-slate-400">
          {subject.lastSessionLabel}
        </p>
      </div>

      <div className="notes:flex notes:flex-col notes:gap-2">
        <div className="notes:flex notes:items-center notes:justify-between notes:text-xs notes:text-slate-400">
          <span>{subject.progressLabel}</span>
          <span className="notes:font-semibold notes:text-slate-200">
            {subject.topicsLabel}
          </span>
        </div>
        <div className="notes:h-1.5 notes:w-full notes:overflow-hidden notes:rounded-full notes:bg-slate-800">
          <div
            className="notes:h-full notes:rounded-full notes:bg-gradient-to-r notes:from-violet-500 notes:to-fuchsia-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </button>
  );
}

type AIRecommendationCardProps = {
  tag: string;
  title: string;
  description: string;
  ctaLabel: string;
  onCta?: () => void;
};

function AIRecommendationCard({
  tag,
  title,
  description,
  ctaLabel,
  onCta,
}: AIRecommendationCardProps) {
  return (
    <article className="notes:relative notes:flex notes:flex-col notes:gap-4 notes:overflow-hidden notes:rounded-2xl notes:bg-gradient-to-br notes:from-violet-600 notes:via-violet-500 notes:to-fuchsia-500 notes:p-5 notes:text-white">
      <Mountain
        className="notes:pointer-events-none notes:absolute notes:-bottom-4 notes:-right-4 notes:size-32 notes:text-white/10"
        aria-hidden
      />
      <span className="notes:inline-flex notes:w-fit notes:items-center notes:rounded-full notes:bg-white/15 notes:px-3 notes:py-1 notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest">
        {tag}
      </span>
      <div className="notes:flex notes:flex-col notes:gap-1">
        <h3 className="notes:font-heading notes:text-lg notes:font-bold">{title}</h3>
        <p className="notes:text-sm notes:leading-relaxed notes:text-white/85">
          {description}
        </p>
      </div>
      <button
        type="button"
        onClick={onCta}
        className="notes:inline-flex notes:w-fit notes:items-center notes:gap-2 notes:rounded-lg notes:bg-white notes:px-4 notes:py-2 notes:text-sm notes:font-semibold notes:text-violet-600 notes:transition-colors notes:hover:bg-violet-50"
      >
        {ctaLabel}
        <ChevronRight className="notes:size-4" />
      </button>
    </article>
  );
}

type FABStackProps = {
  onAsk?: () => void;
  onStart?: () => void;
  askLabel?: string;
  startLabel?: string;
};

function FABStack({
  onAsk,
  onStart,
  askLabel = "Dúvida Rápida",
  startLabel = "Iniciar Sessão",
}: FABStackProps) {
  return (
    <div className="notes:fixed notes:bottom-8 notes:right-8 notes:z-30 notes:flex notes:flex-col notes:items-end notes:gap-3">
      <button
        type="button"
        onClick={onStart}
        aria-label={startLabel}
        className="notes:inline-flex notes:size-12 notes:items-center notes:justify-center notes:rounded-2xl notes:bg-violet-500 notes:text-white notes:shadow-xl notes:shadow-violet-500/40 notes:transition-transform notes:hover:scale-105 notes:hover:bg-violet-400"
      >
        <PlayCircle className="notes:size-5" />
      </button>
      <button
        type="button"
        onClick={onAsk}
        className="notes:inline-flex notes:items-center notes:gap-2 notes:rounded-full notes:bg-white notes:px-5 notes:py-3 notes:text-sm notes:font-semibold notes:text-slate-900 notes:shadow-xl notes:shadow-black/40 notes:transition-colors notes:hover:bg-violet-50"
      >
        <MessageCircle className="notes:size-4" />
        {askLabel}
      </button>
    </div>
  );
}

type StreakPillProps = {
  value: string;
};

function StreakPill({ value }: StreakPillProps) {
  return (
    <span className="notes:inline-flex notes:items-center notes:gap-1 notes:rounded-full notes:bg-amber-500/15 notes:px-3 notes:py-1 notes:text-xs notes:font-semibold notes:text-amber-300">
      <Flame className="notes:size-3.5" />
      {value}
    </span>
  );
}

type NewSessionButtonProps = {
  label?: string;
  onClick?: () => void;
};

function NewSessionButton({
  label = "New Session",
  onClick,
}: NewSessionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:inline-flex notes:h-10 notes:items-center notes:gap-2 notes:rounded-lg notes:bg-violet-500 notes:px-4 notes:text-sm notes:font-semibold notes:text-white notes:shadow-lg notes:shadow-violet-500/30 notes:transition-colors notes:hover:bg-violet-400"
    >
      <Plus className="notes:size-4" />
      {label}
    </button>
  );
}

export const Plans = {
  Shell,
  Body,
  HeaderSection,
  TitleBlock,
  ProgressSummary,
  AICompanion,
  SectionHeading,
  SectionLink,
  CurriculumGrid,
  PhaseCard,
  SubjectsGrid,
  SubjectCard,
  EfficiencyBadge,
  AIRecommendationCard,
  FABStack,
  StreakPill,
  NewSessionButton,
} as const;
