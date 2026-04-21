import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Mail,
  MessageSquare,
  Palette,
  Shield,
  Smartphone,
  User,
} from "lucide-react";
import { cn } from "../lib/utils";

export type SettingsCardIcon =
  | "user"
  | "palette"
  | "bell"
  | "shield";

export type SettingsThemeTileKind = "violet-dark" | "light-silk" | "onyx-black";

export type SettingsThemeOption = {
  id: SettingsThemeTileKind;
  label: string;
};

export type SettingsNotificationIcon = "mail" | "smartphone" | "message";

export type SettingsNotificationModel = {
  id: string;
  icon: SettingsNotificationIcon;
  label: string;
  enabled: boolean;
  disabled?: boolean;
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
    <div className="notes:flex notes:min-w-0 notes:flex-1 notes:flex-col notes:gap-8 notes:px-10 notes:pb-10 notes:pt-8">
      {children}
    </div>
  );
}

type PageHeaderProps = {
  title: string;
  subtitle?: string;
};

function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="notes:flex notes:flex-col notes:gap-1.5">
      <h1 className="notes:font-heading notes:text-3xl notes:font-bold notes:text-slate-100">
        {title}
      </h1>
      {subtitle ? (
        <p className="notes:text-sm notes:text-slate-500">{subtitle}</p>
      ) : null}
    </header>
  );
}

function Grid({ children }: { children: ReactNode }) {
  return (
    <div className="notes:grid notes:grid-cols-1 notes:gap-6 notes:lg:grid-cols-[minmax(0,1fr)_22rem]">
      {children}
    </div>
  );
}

function MainColumn({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:flex-col notes:gap-6">{children}</div>
  );
}

function SidePanel({ children }: { children: ReactNode }) {
  return (
    <aside className="notes:flex notes:flex-col notes:gap-6">{children}</aside>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <section className="notes:flex notes:flex-col notes:gap-5 notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-6">
      {children}
    </section>
  );
}

function cardIconTone(icon: SettingsCardIcon) {
  if (icon === "palette")
    return {
      wrap: "notes:border-pink-500/40 notes:bg-pink-500/10 notes:text-pink-400",
      Component: Palette,
    };
  if (icon === "bell")
    return {
      wrap: "notes:border-violet-500/40 notes:bg-violet-500/10 notes:text-violet-400",
      Component: Bell,
    };
  if (icon === "shield")
    return {
      wrap: "notes:border-red-500/40 notes:bg-red-500/10 notes:text-red-400",
      Component: Shield,
    };
  return {
    wrap: "notes:border-violet-500/40 notes:bg-violet-500/10 notes:text-violet-400",
    Component: User,
  };
}

type CardHeaderProps = {
  icon: SettingsCardIcon;
  title: string;
};

function CardHeader({ icon, title }: CardHeaderProps) {
  const { wrap, Component } = cardIconTone(icon);
  return (
    <header className="notes:flex notes:items-center notes:gap-3">
      <span
        className={cn(
          "notes:inline-flex notes:size-9 notes:items-center notes:justify-center notes:rounded-lg notes:border",
          wrap,
        )}
      >
        <Component className="notes:size-4" />
      </span>
      <h2 className="notes:font-heading notes:text-base notes:font-bold notes:text-slate-100">
        {title}
      </h2>
    </header>
  );
}

function FieldGrid({ children }: { children: ReactNode }) {
  return (
    <div className="notes:grid notes:grid-cols-1 notes:gap-4 notes:md:grid-cols-2">
      {children}
    </div>
  );
}

type FieldProps = {
  label: string;
  children: ReactNode;
  caption?: string;
};

function Field({ label, children, caption }: FieldProps) {
  return (
    <label className="notes:flex notes:flex-col notes:gap-2">
      <span className="notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-slate-500">
        {label}
      </span>
      {children}
      {caption ? (
        <span className="notes:text-xs notes:text-slate-500">{caption}</span>
      ) : null}
    </label>
  );
}

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  trailing?: ReactNode;
};

function TextInput({ className, trailing, ...rest }: TextInputProps) {
  return (
    <div className="notes:flex notes:h-10 notes:items-center notes:gap-2 notes:rounded-lg notes:border notes:border-slate-800 notes:bg-slate-950 notes:px-3 notes:focus-within:border-violet-500">
      <input
        {...rest}
        className={cn(
          "notes:min-w-0 notes:flex-1 notes:bg-transparent notes:text-sm notes:text-slate-100 notes:placeholder-slate-500 notes:outline-none",
          className,
        )}
      />
      {trailing ? (
        <span className="notes:flex notes:items-center notes:text-slate-500">
          {trailing}
        </span>
      ) : null}
    </div>
  );
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  options: Array<{ value: string; label: string }>;
};

function Select({ options, className, ...rest }: SelectProps) {
  return (
    <div className="notes:relative">
      <select
        {...rest}
        className={cn(
          "notes:h-10 notes:w-full notes:appearance-none notes:rounded-lg notes:border notes:border-slate-800 notes:bg-slate-950 notes:pl-3 notes:pr-9 notes:text-sm notes:text-slate-100 notes:focus:border-violet-500 notes:focus:outline-none",
          className,
        )}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="notes:pointer-events-none notes:absolute notes:right-3 notes:top-1/2 notes:size-4 notes:-translate-y-1/2 notes:text-slate-500" />
    </div>
  );
}

type PasswordRowProps = {
  title?: string;
  meta: string;
  onChangePassword?: () => void;
  changeLabel?: string;
};

function PasswordRow({
  title = "Password",
  meta,
  onChangePassword,
  changeLabel = "Change Password",
}: PasswordRowProps) {
  return (
    <div className="notes:flex notes:items-center notes:justify-between notes:gap-4 notes:rounded-lg notes:border notes:border-slate-800 notes:bg-slate-950 notes:p-4">
      <div className="notes:flex notes:flex-col notes:gap-0.5">
        <span className="notes:text-sm notes:font-semibold notes:text-slate-100">
          {title}
        </span>
        <span className="notes:text-xs notes:text-slate-500">{meta}</span>
      </div>
      <button
        type="button"
        onClick={onChangePassword}
        className="notes:inline-flex notes:h-9 notes:items-center notes:rounded-lg notes:border notes:border-slate-700 notes:bg-slate-900 notes:px-3 notes:text-xs notes:font-semibold notes:text-slate-100 notes:transition-colors notes:hover:border-slate-600 notes:hover:bg-slate-800"
      >
        {changeLabel}
      </button>
    </div>
  );
}

type ThemeGridProps = {
  children: ReactNode;
};

function ThemeGrid({ children }: ThemeGridProps) {
  return (
    <div className="notes:grid notes:grid-cols-3 notes:gap-3">{children}</div>
  );
}

function themePreviewClasses(kind: SettingsThemeTileKind) {
  if (kind === "light-silk")
    return "notes:bg-gradient-to-br notes:from-slate-50 notes:to-slate-200";
  if (kind === "onyx-black")
    return "notes:bg-gradient-to-br notes:from-slate-900 notes:to-black";
  return "notes:bg-gradient-to-br notes:from-slate-900 notes:to-slate-950";
}

type ThemeTileProps = {
  option: SettingsThemeOption;
  selected?: boolean;
  onSelect?: (id: SettingsThemeTileKind) => void;
};

function ThemeTile({ option, selected, onSelect }: ThemeTileProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(option.id)}
      className={cn(
        "notes:flex notes:flex-col notes:items-center notes:gap-2 notes:rounded-xl notes:border notes:p-3 notes:text-xs notes:font-semibold notes:transition-colors",
        selected
          ? "notes:border-violet-500 notes:bg-violet-500/10 notes:text-slate-100"
          : "notes:border-slate-800 notes:bg-slate-950 notes:text-slate-400 notes:hover:border-slate-700 notes:hover:text-slate-200",
      )}
    >
      <span
        className={cn(
          "notes:relative notes:flex notes:h-20 notes:w-full notes:items-center notes:justify-center notes:overflow-hidden notes:rounded-lg notes:border notes:border-slate-800",
          themePreviewClasses(option.id),
        )}
      >
        {option.id === "violet-dark" ? (
          <span className="notes:size-3 notes:rounded-full notes:bg-violet-500 notes:shadow-lg notes:shadow-violet-500/50" />
        ) : null}
      </span>
      <span className="notes:text-center notes:leading-tight">{option.label}</span>
    </button>
  );
}

function notificationIcon(kind: SettingsNotificationIcon) {
  if (kind === "smartphone") return Smartphone;
  if (kind === "message") return MessageSquare;
  return Mail;
}

type NotificationRowProps = {
  item: SettingsNotificationModel;
  onToggle?: (id: string, next: boolean) => void;
};

function NotificationRow({ item, onToggle }: NotificationRowProps) {
  const Icon = notificationIcon(item.icon);
  return (
    <div
      className={cn(
        "notes:flex notes:items-center notes:justify-between notes:gap-3 notes:rounded-lg notes:border notes:border-slate-800 notes:bg-slate-950 notes:px-4 notes:py-3",
        item.disabled ? "notes:opacity-50" : null,
      )}
    >
      <div className="notes:flex notes:items-center notes:gap-3">
        <Icon className="notes:size-4 notes:text-slate-500" />
        <span className="notes:text-sm notes:font-medium notes:text-slate-100">
          {item.label}
        </span>
      </div>
      <Toggle
        checked={item.enabled}
        disabled={item.disabled}
        onChange={(next) => onToggle?.(item.id, next)}
      />
    </div>
  );
}

type ToggleProps = {
  checked: boolean;
  disabled?: boolean;
  onChange?: (next: boolean) => void;
  label?: string;
};

function Toggle({ checked, disabled, onChange, label }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "notes:relative notes:inline-flex notes:h-6 notes:w-11 notes:shrink-0 notes:items-center notes:rounded-full notes:transition-colors",
        checked ? "notes:bg-violet-500" : "notes:bg-slate-700",
        disabled ? "notes:cursor-not-allowed" : null,
      )}
    >
      <span
        className={cn(
          "notes:inline-block notes:size-5 notes:rounded-full notes:bg-white notes:shadow-md notes:transition-transform",
          checked ? "notes:translate-x-5" : "notes:translate-x-0.5",
        )}
      />
    </button>
  );
}

type SecurityNoticeProps = {
  title: string;
  description: string;
  ctaLabel: string;
  onCta?: () => void;
};

function SecurityNotice({
  title,
  description,
  ctaLabel,
  onCta,
}: SecurityNoticeProps) {
  return (
    <div className="notes:flex notes:flex-col notes:gap-3 notes:rounded-lg notes:border notes:border-slate-800 notes:bg-slate-950 notes:p-4">
      <div className="notes:flex notes:flex-col notes:gap-1">
        <span className="notes:text-sm notes:font-semibold notes:text-slate-100">
          {title}
        </span>
        <p className="notes:text-xs notes:text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        onClick={onCta}
        className="notes:inline-flex notes:h-9 notes:items-center notes:justify-center notes:rounded-lg notes:bg-red-500 notes:px-4 notes:text-sm notes:font-semibold notes:text-white notes:transition-colors notes:hover:bg-red-400"
      >
        {ctaLabel}
      </button>
    </div>
  );
}

type RowLinkProps = {
  children: ReactNode;
  onClick?: () => void;
};

function RowLink({ children, onClick }: RowLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:inline-flex notes:items-center notes:justify-between notes:gap-2 notes:text-sm notes:font-medium notes:text-slate-300 notes:transition-colors notes:hover:text-slate-100"
    >
      {children}
      <ChevronRight className="notes:size-4" />
    </button>
  );
}

type ProfileCardProps = {
  name: string;
  role: string;
  avatarColor?: string;
  online?: boolean;
  children?: ReactNode;
};

function ProfileCard({
  name,
  role,
  avatarColor = "#475569",
  online,
  children,
}: ProfileCardProps) {
  return (
    <section className="notes:flex notes:flex-col notes:items-center notes:gap-4 notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-6">
      <div className="notes:relative">
        <span
          className="notes:inline-flex notes:size-16 notes:items-center notes:justify-center notes:rounded-full notes:text-lg notes:font-bold notes:text-white notes:ring-2 notes:ring-slate-800"
          style={{ backgroundColor: avatarColor }}
        >
          {name
            .split(" ")
            .map((part) => part[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()}
        </span>
        {online ? (
          <span className="notes:absolute notes:bottom-0 notes:right-0 notes:size-3 notes:rounded-full notes:bg-emerald-500 notes:ring-2 notes:ring-slate-900" />
        ) : null}
      </div>
      <div className="notes:flex notes:flex-col notes:items-center notes:gap-0.5 notes:text-center">
        <span className="notes:font-heading notes:text-base notes:font-bold notes:text-slate-100">
          {name}
        </span>
        <span className="notes:text-xs notes:text-slate-500">{role}</span>
      </div>
      {children}
    </section>
  );
}

function StatsRow({ children }: { children: ReactNode }) {
  return (
    <div className="notes:grid notes:w-full notes:grid-cols-2 notes:gap-3">
      {children}
    </div>
  );
}

type StatTileProps = {
  label: string;
  value: string;
};

function StatTile({ label, value }: StatTileProps) {
  return (
    <div className="notes:flex notes:flex-col notes:items-center notes:gap-1 notes:rounded-lg notes:border notes:border-slate-800 notes:bg-slate-950 notes:p-3">
      <span className="notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-slate-500">
        {label}
      </span>
      <span className="notes:text-sm notes:font-bold notes:text-slate-100">
        {value}
      </span>
    </div>
  );
}

type FooterBarProps = {
  leftLabel?: string;
  leftLinkLabel?: string;
  onLeftLinkClick?: () => void;
  discardLabel?: string;
  saveLabel?: string;
  onDiscard?: () => void;
  onSave?: () => void;
  disabled?: boolean;
};

function FooterBar({
  leftLabel,
  leftLinkLabel,
  onLeftLinkClick,
  discardLabel = "Discard",
  saveLabel = "Save Changes",
  onDiscard,
  onSave,
  disabled,
}: FooterBarProps) {
  return (
    <footer className="notes:flex notes:flex-wrap notes:items-center notes:justify-between notes:gap-4 notes:border-t notes:border-slate-800 notes:pt-6">
      <p className="notes:text-sm notes:text-slate-500">
        {leftLabel}
        {leftLinkLabel ? (
          <>
            {" "}
            <button
              type="button"
              onClick={onLeftLinkClick}
              className="notes:font-medium notes:text-violet-400 notes:transition-colors notes:hover:text-violet-300"
            >
              {leftLinkLabel}
            </button>
          </>
        ) : null}
      </p>
      <div className="notes:flex notes:items-center notes:gap-3">
        <button
          type="button"
          onClick={onDiscard}
          className="notes:text-sm notes:font-semibold notes:text-slate-300 notes:transition-colors notes:hover:text-slate-100"
        >
          {discardLabel}
        </button>
        <button
          type="button"
          onClick={onSave}
          disabled={disabled}
          className="notes:inline-flex notes:h-10 notes:items-center notes:rounded-lg notes:bg-violet-500 notes:px-5 notes:text-sm notes:font-semibold notes:text-white notes:shadow-lg notes:shadow-violet-500/30 notes:transition-colors notes:hover:bg-violet-400 notes:disabled:opacity-50"
        >
          {saveLabel}
        </button>
      </div>
    </footer>
  );
}

export const Settings = {
  Shell,
  Body,
  PageHeader,
  Grid,
  MainColumn,
  SidePanel,
  Card,
  CardHeader,
  FieldGrid,
  Field,
  TextInput,
  Select,
  PasswordRow,
  ThemeGrid,
  ThemeTile,
  NotificationRow,
  Toggle,
  SecurityNotice,
  RowLink,
  ProfileCard,
  StatsRow,
  StatTile,
  FooterBar,
} as const;
