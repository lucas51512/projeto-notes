import type { ReactNode } from "react";
import {
  Award,
  Bell,
  Flame,
  History,
  Lock,
  Sparkles,
  Star,
  Timer,
  TrendingUp,
} from "lucide-react";
import { cn } from "../lib/utils";

export type RankingRankTone = "gold" | "silver" | "bronze" | "default";

export type RankingUserModel = {
  id: string;
  position: number;
  positionTone: RankingRankTone;
  name: string;
  avatarColor: string;
  streakDays: number;
  level: number;
  hoursLabel: string;
  xpTotalLabel: string;
  isCurrentUser?: boolean;
  movementLabel?: string;
};

export type RankingAchievementIcon = "timer" | "sparkles" | "lock";

export type RankingAchievementModel = {
  id: string;
  icon: RankingAchievementIcon;
  title: string;
  description: string;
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
  tabs: string[];
  activeTab: string;
  onSelectTab?: (tab: string) => void;
};

function TopBar({ title, tabs, activeTab, onSelectTab }: TopBarProps) {
  return (
    <header className="notes:sticky notes:top-0 notes:z-20 notes:flex notes:items-center notes:justify-between notes:border-b notes:border-slate-800/60 notes:bg-slate-950/80 notes:px-6 notes:py-4 notes:backdrop-blur-xl">
      <h1 className="notes:font-heading notes:text-lg notes:font-bold notes:text-slate-100">
        {title}
      </h1>

      <div className="notes:flex notes:items-center notes:gap-4">
        <TabGroup tabs={tabs} activeTab={activeTab} onSelect={onSelectTab} />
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
        <div className="notes:size-9 notes:rounded-full notes:bg-gradient-to-br notes:from-violet-400 notes:via-violet-500 notes:to-fuchsia-500 notes:ring-2 notes:ring-slate-800" />
      </div>
    </header>
  );
}

type TabGroupProps = {
  tabs: string[];
  activeTab: string;
  onSelect?: (tab: string) => void;
};

function TabGroup({ tabs, activeTab, onSelect }: TabGroupProps) {
  return (
    <div className="notes:inline-flex notes:items-center notes:gap-1 notes:rounded-full notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-1">
      {tabs.map((tab) => {
        const active = tab === activeTab;
        return (
          <button
            key={tab}
            type="button"
            onClick={() => onSelect?.(tab)}
            className={cn(
              "notes:rounded-full notes:px-4 notes:py-1.5 notes:text-xs notes:font-semibold notes:transition-colors",
              active
                ? "notes:bg-slate-800 notes:text-violet-300"
                : "notes:text-slate-400 notes:hover:text-slate-200",
            )}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}

function Body({ children }: { children: ReactNode }) {
  return (
    <div className="notes:grid notes:min-w-0 notes:flex-1 notes:grid-cols-1 notes:gap-6 notes:px-10 notes:pb-16 notes:pt-8 notes:lg:grid-cols-[minmax(0,1fr)_22rem]">
      {children}
    </div>
  );
}

function MainColumn({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:min-w-0 notes:flex-col notes:gap-6">
      {children}
    </div>
  );
}

function SidePanel({ children }: { children: ReactNode }) {
  return (
    <aside className="notes:flex notes:flex-col notes:gap-6">{children}</aside>
  );
}

type SectionHeaderProps = {
  title: string;
  meta?: string;
};

function SectionHeader({ title, meta }: SectionHeaderProps) {
  return (
    <div className="notes:flex notes:items-center notes:justify-between">
      <h2 className="notes:font-heading notes:text-xl notes:font-bold notes:text-slate-100">
        {title}
      </h2>
      {meta ? (
        <span className="notes:text-xs notes:text-slate-500">{meta}</span>
      ) : null}
    </div>
  );
}

function Table({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:flex-col">
      <TableHeader />
      <ul className="notes:flex notes:flex-col">{children}</ul>
    </div>
  );
}

function TableHeader() {
  return (
    <div className="notes:grid notes:grid-cols-[4rem_minmax(0,1fr)_6rem_6rem_7rem] notes:items-center notes:gap-4 notes:border-b notes:border-slate-800 notes:px-4 notes:py-3 notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-slate-500">
      <span>#</span>
      <span>Usuário</span>
      <span>Nível</span>
      <span>Horas</span>
      <span className="notes:text-right">XP Total</span>
    </div>
  );
}

function rankToneClasses(tone: RankingRankTone) {
  if (tone === "gold") return "notes:text-amber-400";
  if (tone === "silver") return "notes:text-slate-300";
  if (tone === "bronze") return "notes:text-orange-400";
  return "notes:text-slate-500";
}

type RankNumberProps = {
  position: number;
  tone: RankingRankTone;
};

function RankNumber({ position, tone }: RankNumberProps) {
  const label = String(position).padStart(2, "0");
  return (
    <span
      className={cn(
        "notes:font-mono notes:text-2xl notes:font-bold notes:tabular-nums",
        rankToneClasses(tone),
      )}
    >
      {label}
    </span>
  );
}

type AvatarProps = {
  name: string;
  color: string;
};

function Avatar({ name, color }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span
      className="notes:inline-flex notes:size-10 notes:items-center notes:justify-center notes:rounded-lg notes:text-sm notes:font-bold notes:text-white"
      style={{ backgroundColor: color }}
    >
      {initials}
    </span>
  );
}

type LevelBadgeProps = {
  level: number;
};

function LevelBadge({ level }: LevelBadgeProps) {
  return (
    <span className="notes:inline-flex notes:items-center notes:rounded notes:border notes:border-violet-500/40 notes:bg-violet-500/10 notes:px-2 notes:py-0.5 notes:text-xs notes:font-bold notes:uppercase notes:tracking-wider notes:text-violet-300">
      LVL {level}
    </span>
  );
}

type RowProps = {
  user: RankingUserModel;
  onOpen?: (id: string) => void;
};

function Row({ user, onOpen }: RowProps) {
  return (
    <li
      className={cn(
        "notes:relative notes:grid notes:cursor-pointer notes:grid-cols-[4rem_minmax(0,1fr)_6rem_6rem_7rem] notes:items-center notes:gap-4 notes:border-b notes:border-slate-800/80 notes:px-4 notes:py-4 notes:transition-colors",
        user.isCurrentUser
          ? "notes:bg-violet-500/10"
          : "notes:hover:bg-slate-900/60",
      )}
      onClick={() => onOpen?.(user.id)}
    >
      {user.isCurrentUser ? (
        <span className="notes:absolute notes:inset-y-0 notes:left-0 notes:w-1 notes:rounded-r notes:bg-violet-500" />
      ) : null}

      <RankNumber position={user.position} tone={user.positionTone} />

      <div className="notes:flex notes:min-w-0 notes:items-center notes:gap-3">
        <Avatar name={user.name} color={user.avatarColor} />
        <div className="notes:flex notes:min-w-0 notes:flex-col">
          <span className="notes:truncate notes:text-sm notes:font-semibold notes:text-slate-100">
            {user.name}
          </span>
          <span className="notes:inline-flex notes:items-center notes:gap-1 notes:text-xs notes:text-slate-500">
            {user.isCurrentUser && user.movementLabel ? (
              <>
                <TrendingUp className="notes:size-3 notes:text-violet-400" />
                <span className="notes:text-violet-300">
                  {user.movementLabel}
                </span>
              </>
            ) : (
              <>
                <Flame className="notes:size-3 notes:text-orange-400" />
                {user.streakDays} dias
              </>
            )}
          </span>
        </div>
      </div>

      <span>
        <LevelBadge level={user.level} />
      </span>

      <span className="notes:text-sm notes:font-semibold notes:text-slate-200">
        {user.hoursLabel}
      </span>

      <span className="notes:text-right notes:font-mono notes:text-sm notes:font-bold notes:tabular-nums notes:text-slate-100">
        {user.xpTotalLabel}
      </span>
    </li>
  );
}

type ProgressCardProps = {
  children: ReactNode;
};

function ProgressCard({ children }: ProgressCardProps) {
  return (
    <section className="notes:flex notes:flex-col notes:gap-4 notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-5">
      {children}
    </section>
  );
}

function CardTitle({
  icon: Icon,
  children,
}: {
  icon: typeof Star;
  children: ReactNode;
}) {
  return (
    <h3 className="notes:inline-flex notes:items-center notes:gap-2 notes:text-sm notes:font-bold notes:text-slate-100">
      <Icon className="notes:size-4 notes:text-violet-400" />
      {children}
    </h3>
  );
}

type ProgressHeaderProps = {
  nextLevelLabel: string;
  missingXpLabel: string;
  globalRankLabel: string;
  globalRankValue: string;
};

function ProgressHeader({
  nextLevelLabel,
  missingXpLabel,
  globalRankLabel,
  globalRankValue,
}: ProgressHeaderProps) {
  return (
    <div className="notes:flex notes:items-start notes:justify-between notes:gap-4">
      <div className="notes:flex notes:flex-col notes:gap-1">
        <span className="notes:text-xs notes:text-slate-500">
          {nextLevelLabel}
        </span>
        <span className="notes:font-mono notes:text-2xl notes:font-bold notes:tabular-nums notes:text-slate-100">
          {missingXpLabel}
        </span>
      </div>
      <div className="notes:flex notes:flex-col notes:items-end notes:gap-1">
        <span className="notes:text-xs notes:text-slate-500">
          {globalRankLabel}
        </span>
        <span className="notes:font-mono notes:text-2xl notes:font-bold notes:tabular-nums notes:text-slate-100">
          {globalRankValue}
        </span>
      </div>
    </div>
  );
}

type ProgressBarProps = {
  percent: number;
};

function ProgressBar({ percent }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, percent));
  return (
    <div className="notes:h-2 notes:w-full notes:overflow-hidden notes:rounded-full notes:bg-slate-800">
      <div
        className="notes:h-full notes:rounded-full notes:bg-gradient-to-r notes:from-violet-500 notes:to-fuchsia-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function StatsRow({ children }: { children: ReactNode }) {
  return <div className="notes:grid notes:grid-cols-2 notes:gap-3">{children}</div>;
}

type StatBoxProps = {
  label: string;
  value: string;
};

function StatBox({ label, value }: StatBoxProps) {
  return (
    <div className="notes:flex notes:flex-col notes:gap-1 notes:rounded-lg notes:border notes:border-slate-800 notes:bg-slate-950 notes:p-3">
      <span className="notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-slate-500">
        {label}
      </span>
      <span className="notes:text-sm notes:font-bold notes:text-slate-100">
        {value}
      </span>
    </div>
  );
}

type AchievementsCardProps = {
  children: ReactNode;
};

function AchievementsCard({ children }: AchievementsCardProps) {
  return (
    <section className="notes:flex notes:flex-col notes:gap-4 notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-5">
      {children}
    </section>
  );
}

function achievementIcon(kind: RankingAchievementIcon) {
  if (kind === "sparkles") return Sparkles;
  if (kind === "lock") return Lock;
  return Timer;
}

type AchievementProps = {
  achievement: RankingAchievementModel;
  muted?: boolean;
};

function Achievement({ achievement, muted }: AchievementProps) {
  const Icon = achievementIcon(achievement.icon);
  return (
    <div className="notes:flex notes:items-start notes:gap-3">
      <span
        className={cn(
          "notes:inline-flex notes:size-9 notes:items-center notes:justify-center notes:rounded-full notes:border",
          muted
            ? "notes:border-slate-800 notes:bg-slate-950 notes:text-slate-500"
            : "notes:border-violet-500/40 notes:bg-violet-500/10 notes:text-violet-300",
        )}
      >
        <Icon className="notes:size-4" />
      </span>
      <div className="notes:flex notes:min-w-0 notes:flex-col notes:gap-0.5">
        <span
          className={cn(
            "notes:text-sm notes:font-semibold",
            muted ? "notes:text-slate-500" : "notes:text-slate-100",
          )}
        >
          {achievement.title}
        </span>
        <span className="notes:text-xs notes:text-slate-500">
          {achievement.description}
        </span>
      </div>
    </div>
  );
}

type AchievementsLinkProps = {
  children: ReactNode;
  onClick?: () => void;
};

function AchievementsLink({ children, onClick }: AchievementsLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:mt-1 notes:text-center notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-violet-400 notes:transition-colors notes:hover:text-violet-300"
    >
      {children}
    </button>
  );
}

export const Ranking = {
  Shell,
  TopBar,
  TabGroup,
  Body,
  MainColumn,
  SidePanel,
  SectionHeader,
  Table,
  Row,
  RankNumber,
  LevelBadge,
  ProgressCard,
  CardTitle,
  ProgressHeader,
  ProgressBar,
  StatsRow,
  StatBox,
  AchievementsCard,
  Achievement,
  AchievementsLink,
  StarIcon: Star,
  AwardIcon: Award,
} as const;
