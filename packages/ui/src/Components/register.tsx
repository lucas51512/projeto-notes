import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight, Check, HelpCircle } from "lucide-react";
import { cn } from "../lib/utils";

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:min-h-screen notes:flex-col notes:bg-slate-50 notes:text-slate-900">
      {children}
    </div>
  );
}

type BrandProps = {
  name: string;
  onClick?: () => void;
};

function Brand({ name, onClick }: BrandProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:font-heading notes:text-base notes:font-bold notes:text-violet-600 notes:transition-colors notes:hover:text-violet-700"
    >
      {name}
    </button>
  );
}

type HelpActionProps = {
  onClick?: () => void;
  label?: string;
};

function HelpAction({ onClick, label = "Help" }: HelpActionProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="notes:inline-flex notes:size-8 notes:items-center notes:justify-center notes:rounded-full notes:border notes:border-slate-200 notes:bg-white notes:text-slate-500 notes:transition-colors notes:hover:border-slate-300 notes:hover:text-slate-700"
    >
      <HelpCircle className="notes:size-4" />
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

function SplitCard({ children }: { children: ReactNode }) {
  return (
    <section className="notes:grid notes:w-full notes:max-w-4xl notes:grid-cols-1 notes:overflow-hidden notes:rounded-2xl notes:border notes:border-slate-200 notes:bg-white notes:shadow-xl notes:shadow-slate-900/5 notes:md:grid-cols-2">
      {children}
    </section>
  );
}

function HeroPanel({ children }: { children: ReactNode }) {
  return (
    <aside className="notes:flex notes:flex-col notes:justify-between notes:gap-10 notes:bg-gradient-to-br notes:from-violet-600 notes:via-violet-500 notes:to-indigo-500 notes:p-10 notes:text-white">
      {children}
    </aside>
  );
}

type HeroHeadingProps = {
  children: ReactNode;
};

function HeroHeading({ children }: HeroHeadingProps) {
  return (
    <h1 className="notes:font-heading notes:text-3xl notes:font-bold notes:leading-tight notes:text-white">
      {children}
    </h1>
  );
}

type HeroDescriptionProps = {
  children: ReactNode;
};

function HeroDescription({ children }: HeroDescriptionProps) {
  return (
    <p className="notes:text-sm notes:leading-relaxed notes:text-violet-100">
      {children}
    </p>
  );
}

function HeroBody({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:flex-col notes:gap-4">{children}</div>
  );
}

type TestimonialProps = {
  quote: string;
  author: string;
  role: string;
  avatarColor?: string;
};

function Testimonial({
  quote,
  author,
  role,
  avatarColor = "#10b981",
}: TestimonialProps) {
  return (
    <figure className="notes:flex notes:items-start notes:gap-3 notes:rounded-xl notes:border notes:border-white/20 notes:bg-white/10 notes:p-4 notes:backdrop-blur-sm">
      <span
        className="notes:inline-flex notes:size-9 notes:shrink-0 notes:items-center notes:justify-center notes:rounded-full notes:text-xs notes:font-bold notes:text-white"
        style={{ backgroundColor: avatarColor }}
      >
        {author
          .split(" ")
          .map((part) => part[0])
          .slice(0, 2)
          .join("")
          .toUpperCase()}
      </span>
      <div className="notes:flex notes:min-w-0 notes:flex-col notes:gap-1">
        <blockquote className="notes:text-xs notes:leading-relaxed notes:text-white">
          “{quote}”
        </blockquote>
        <figcaption className="notes:text-xs notes:text-violet-100">
          {author}, {role}
        </figcaption>
      </div>
    </figure>
  );
}

function FormPanel({ children }: { children: ReactNode }) {
  return (
    <div className="notes:flex notes:flex-col notes:gap-6 notes:bg-white notes:p-10">
      {children}
    </div>
  );
}

type FormHeaderProps = {
  title: string;
  subtitle?: string;
};

function FormHeader({ title, subtitle }: FormHeaderProps) {
  return (
    <header className="notes:flex notes:flex-col notes:gap-1">
      <h2 className="notes:font-heading notes:text-2xl notes:font-bold notes:text-slate-900">
        {title}
      </h2>
      {subtitle ? (
        <p className="notes:text-sm notes:text-slate-500">{subtitle}</p>
      ) : null}
    </header>
  );
}

function PasswordGrid({ children }: { children: ReactNode }) {
  return (
    <div className="notes:grid notes:grid-cols-1 notes:gap-4 notes:sm:grid-cols-2">
      {children}
    </div>
  );
}

type TermsAgreementProps = {
  checked: boolean;
  onChange?: (next: boolean) => void;
  children: ReactNode;
};

function TermsAgreement({ checked, onChange, children }: TermsAgreementProps) {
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

type InlineLinkProps = {
  children: ReactNode;
  onClick?: () => void;
};

function InlineLink({ children, onClick }: InlineLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="notes:font-semibold notes:text-violet-600 notes:transition-colors notes:hover:text-violet-700"
    >
      {children}
    </button>
  );
}

type SubmitButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

function SubmitButton({ className, children, ...rest }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      {...rest}
      className={cn(
        "notes:inline-flex notes:h-11 notes:w-full notes:items-center notes:justify-center notes:gap-2 notes:rounded-lg notes:bg-violet-500 notes:text-sm notes:font-bold notes:text-white notes:shadow-lg notes:shadow-violet-500/30 notes:transition-colors notes:hover:bg-violet-600 notes:disabled:cursor-not-allowed notes:disabled:opacity-60",
        className,
      )}
    >
      {children}
      <ArrowRight className="notes:size-4" />
    </button>
  );
}

type SignInHintProps = {
  prefix: string;
  linkLabel: string;
  onLink?: () => void;
};

function SignInHint({ prefix, linkLabel, onLink }: SignInHintProps) {
  return (
    <p className="notes:text-center notes:text-sm notes:text-slate-600">
      {prefix}{" "}
      <InlineLink onClick={onLink}>{linkLabel}</InlineLink>
    </p>
  );
}

type FooterNoteProps = {
  children: ReactNode;
};

function FooterNote({ children }: FooterNoteProps) {
  return (
    <footer className="notes:flex notes:items-center notes:justify-center notes:px-6 notes:pb-8 notes:text-xs notes:font-bold notes:uppercase notes:tracking-widest notes:text-slate-400">
      {children}
    </footer>
  );
}

export const Register = {
  Shell,
  Brand,
  HelpAction,
  Main,
  SplitCard,
  HeroPanel,
  HeroBody,
  HeroHeading,
  HeroDescription,
  Testimonial,
  FormPanel,
  FormHeader,
  PasswordGrid,
  TermsAgreement,
  InlineLink,
  SubmitButton,
  SignInHint,
  FooterNote,
} as const;
