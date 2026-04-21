import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from "react";
import { useState } from "react";
import {
  Apple,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from "lucide-react";
import { cn } from "../lib/utils";

export type LoginSSOProvider = "google" | "apple";

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:min-h-screen notes:flex-col notes:bg-slate-50 notes:text-slate-900">
      {children}
    </div>
  );
}

type HeaderProps = {
  brand: ReactNode;
  actions?: ReactNode;
};

function Header({ brand, actions }: HeaderProps) {
  return (
    <header className="notes:flex notes:items-center notes:justify-between notes:border-b notes:border-slate-200 notes:bg-white notes:px-6 notes:py-4">
      {brand}
      {actions ? (
        <nav className="notes:flex notes:items-center notes:gap-6 notes:text-sm notes:text-slate-600">
          {actions}
        </nav>
      ) : null}
    </header>
  );
}

type BrandProps = {
  name: string;
};

function Brand({ name }: BrandProps) {
  return (
    <div className="notes:flex notes:items-center notes:gap-2">
      <span className="notes:inline-flex notes:size-7 notes:items-center notes:justify-center notes:rounded-md notes:bg-violet-500 notes:text-white">
        <BookOpen className="notes:size-4" />
      </span>
      <span className="notes:font-heading notes:text-base notes:font-bold notes:text-violet-600">
        {name}
      </span>
    </div>
  );
}

type HeaderLinkProps = {
  children: ReactNode;
  onClick?: () => void;
};

function HeaderLink({ children, onClick }: HeaderLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:text-sm notes:text-slate-600 notes:transition-colors notes:hover:text-slate-900"
    >
      {children}
    </button>
  );
}

function Main({ children }: { children: ReactNode }) {
  return (
    <main className="notes:flex notes:flex-1 notes:items-center notes:justify-center notes:px-6 notes:py-12">
      {children}
    </main>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <section className="notes:flex notes:w-full notes:max-w-md notes:flex-col notes:gap-6 notes:rounded-2xl notes:border notes:border-slate-200 notes:bg-white notes:p-10 notes:shadow-xl notes:shadow-slate-900/5">
      {children}
    </section>
  );
}

type CardHeaderProps = {
  title: string;
  subtitle?: string;
};

function CardHeader({ title, subtitle }: CardHeaderProps) {
  return (
    <header className="notes:flex notes:flex-col notes:items-center notes:gap-2 notes:text-center">
      <h1 className="notes:font-heading notes:text-2xl notes:font-bold notes:text-slate-900">
        {title}
      </h1>
      {subtitle ? (
        <p className="notes:text-sm notes:text-slate-500">{subtitle}</p>
      ) : null}
    </header>
  );
}

function SSOGroup({ children }: { children: ReactNode }) {
  return <div className="notes:grid notes:grid-cols-2 notes:gap-3">{children}</div>;
}

type SSOButtonProps = {
  provider: LoginSSOProvider;
  label: string;
  onClick?: () => void;
};

function SSOButton({ provider, label, onClick }: SSOButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:inline-flex notes:h-10 notes:items-center notes:justify-center notes:gap-2 notes:rounded-lg notes:border notes:border-slate-200 notes:bg-slate-100 notes:px-4 notes:text-sm notes:font-semibold notes:text-slate-800 notes:transition-colors notes:hover:border-slate-300 notes:hover:bg-slate-200"
    >
      {provider === "apple" ? (
        <Apple className="notes:size-4 notes:fill-current" />
      ) : (
        <span className="notes:inline-flex notes:size-4 notes:items-center notes:justify-center notes:rounded-sm notes:bg-slate-900 notes:text-[10px] notes:font-bold notes:text-white">
          G
        </span>
      )}
      {label}
    </button>
  );
}

type OrDividerProps = {
  label?: string;
};

function OrDivider({ label = "Or Email" }: OrDividerProps) {
  return (
    <div className="notes:flex notes:items-center notes:gap-3">
      <span className="notes:h-px notes:flex-1 notes:bg-slate-200" />
      <span className="notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-slate-400">
        {label}
      </span>
      <span className="notes:h-px notes:flex-1 notes:bg-slate-200" />
    </div>
  );
}

function FieldGroup({ children }: { children: ReactNode }) {
  return <div className="notes:flex notes:flex-col notes:gap-4">{children}</div>;
}

type FieldProps = {
  label: string;
  trailing?: ReactNode;
  children: ReactNode;
};

function Field({ label, trailing, children }: FieldProps) {
  return (
    <div className="notes:flex notes:flex-col notes:gap-2">
      <div className="notes:flex notes:items-center notes:justify-between">
        <span className="notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-slate-500">
          {label}
        </span>
        {trailing ? (
          <div className="notes:flex notes:items-center">{trailing}</div>
        ) : null}
      </div>
      {children}
    </div>
  );
}

type LinkButtonProps = {
  children: ReactNode;
  onClick?: () => void;
};

function LinkButton({ children, onClick }: LinkButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:text-xs notes:font-semibold notes:text-violet-600 notes:transition-colors notes:hover:text-violet-700"
    >
      {children}
    </button>
  );
}

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  leadingIcon?: "mail" | "lock";
  trailing?: ReactNode;
};

function TextInput({
  leadingIcon,
  trailing,
  className,
  ...rest
}: TextInputProps) {
  const LeadingIcon =
    leadingIcon === "lock" ? Lock : leadingIcon === "mail" ? Mail : null;
  return (
    <div className="notes:flex notes:h-11 notes:items-center notes:gap-2 notes:rounded-lg notes:border notes:border-slate-200 notes:bg-white notes:px-3 notes:shadow-sm notes:focus-within:border-violet-500 notes:focus-within:ring-2 notes:focus-within:ring-violet-500/20">
      {LeadingIcon ? (
        <LeadingIcon className="notes:size-4 notes:text-slate-400" />
      ) : null}
      <input
        {...rest}
        className={cn(
          "notes:min-w-0 notes:flex-1 notes:bg-transparent notes:text-sm notes:text-slate-900 notes:placeholder-slate-400 notes:outline-none",
          className,
        )}
      />
      {trailing ? (
        <span className="notes:flex notes:items-center notes:text-slate-400">
          {trailing}
        </span>
      ) : null}
    </div>
  );
}

type PasswordInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "trailing"
>;

function PasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState<boolean>(false);
  return (
    <TextInput
      {...props}
      type={visible ? "text" : "password"}
      leadingIcon="lock"
      trailing={
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((value) => !value)}
          className="notes:inline-flex notes:items-center notes:justify-center notes:text-slate-400 notes:transition-colors notes:hover:text-slate-600"
        >
          {visible ? (
            <EyeOff className="notes:size-4" />
          ) : (
            <Eye className="notes:size-4" />
          )}
        </button>
      }
    />
  );
}

type CheckboxProps = {
  checked: boolean;
  onChange?: (next: boolean) => void;
  children: ReactNode;
};

function Checkbox({ checked, onChange, children }: CheckboxProps) {
  return (
    <label className="notes:inline-flex notes:cursor-pointer notes:items-center notes:gap-2 notes:text-sm notes:text-slate-600">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange?.(!checked)}
        className={cn(
          "notes:inline-flex notes:size-4 notes:items-center notes:justify-center notes:rounded notes:border notes:transition-colors",
          checked
            ? "notes:border-violet-500 notes:bg-violet-500 notes:text-white"
            : "notes:border-slate-300 notes:bg-white notes:text-transparent notes:hover:border-slate-400",
        )}
      >
        <Check className="notes:size-3" strokeWidth={3} />
      </button>
      <span>{children}</span>
    </label>
  );
}

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

function PrimaryButton({
  className,
  children,
  ...rest
}: PrimaryButtonProps) {
  return (
    <button
      type="submit"
      {...rest}
      className={cn(
        "notes:inline-flex notes:h-11 notes:w-full notes:items-center notes:justify-center notes:rounded-lg notes:bg-violet-500 notes:text-sm notes:font-bold notes:text-white notes:shadow-lg notes:shadow-violet-500/30 notes:transition-colors notes:hover:bg-violet-600 notes:disabled:cursor-not-allowed notes:disabled:opacity-60",
        className,
      )}
    >
      {children}
    </button>
  );
}

type SignupHintProps = {
  prefix: string;
  linkLabel: string;
  onLink?: () => void;
};

function SignupHint({ prefix, linkLabel, onLink }: SignupHintProps) {
  return (
    <p className="notes:text-center notes:text-sm notes:text-slate-600">
      {prefix}{" "}
      <button
        type="button"
        onClick={onLink}
        className="notes:font-semibold notes:text-violet-600 notes:transition-colors notes:hover:text-violet-700"
      >
        {linkLabel}
      </button>
    </p>
  );
}

type FooterProps = {
  children: ReactNode;
};

function Footer({ children }: FooterProps) {
  return (
    <footer className="notes:flex notes:items-center notes:justify-center notes:gap-6 notes:px-6 notes:pb-8 notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-slate-400">
      {children}
    </footer>
  );
}

type FooterLinkProps = {
  children: ReactNode;
  onClick?: () => void;
};

function FooterLink({ children, onClick }: FooterLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:transition-colors notes:hover:text-slate-600"
    >
      {children}
    </button>
  );
}

export const Login = {
  Shell,
  Header,
  Brand,
  HeaderLink,
  Main,
  Card,
  CardHeader,
  SSOGroup,
  SSOButton,
  OrDivider,
  FieldGroup,
  Field,
  LinkButton,
  TextInput,
  PasswordInput,
  Checkbox,
  PrimaryButton,
  SignupHint,
  Footer,
  FooterLink,
} as const;
