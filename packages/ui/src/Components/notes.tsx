import type { ReactNode } from "react";
import {
  Bell,
  Bold,
  BookOpen,
  Calendar,
  Check,
  ChevronRight,
  Command,
  FileText,
  Image as ImageIcon,
  Italic,
  Link as LinkIcon,
  List,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import { cn } from "../lib/utils";

export type NotesBreadcrumbItem = {
  id: string;
  label: string;
  active?: boolean;
};

export type NotesTagTone = "violet" | "slate" | "pink" | "green";

export type NotesChecklistItem = {
  id: string;
  title: string;
  description: string;
  done: boolean;
};

export type NotesReference = {
  id: string;
  icon: "book" | "sparkles" | "file";
  title: string;
  excerpt: string;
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
  tabs: string[];
  activeTab: string;
  searchPlaceholder: string;
  onSelectTab?: (tab: string) => void;
};

function TopBar({
  brand,
  tabs,
  activeTab,
  searchPlaceholder,
  onSelectTab,
}: TopBarProps) {
  return (
    <header className="notes:sticky notes:top-0 notes:z-20 notes:flex notes:items-center notes:gap-6 notes:border-b notes:border-slate-800/60 notes:bg-slate-950/80 notes:px-6 notes:py-4 notes:backdrop-blur-xl">
      <p className="notes:font-heading notes:text-lg notes:font-bold notes:text-violet-400">
        {brand}
      </p>

      <div className="notes:flex notes:h-10 notes:w-72 notes:items-center notes:gap-3 notes:rounded-full notes:bg-slate-900 notes:px-4 notes:text-sm notes:text-slate-500">
        <Search className="notes:size-4" />
        <span className="notes:flex-1 notes:truncate">{searchPlaceholder}</span>
      </div>

      <nav className="notes:ml-auto notes:flex notes:items-center notes:gap-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onSelectTab?.(tab)}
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
          aria-label="Command palette"
          className="notes:inline-flex notes:size-9 notes:items-center notes:justify-center notes:rounded-full notes:text-slate-400 notes:hover:bg-slate-900 notes:hover:text-slate-200"
        >
          <Command className="notes:size-4" />
        </button>
        <div className="notes:size-9 notes:rounded-full notes:bg-gradient-to-br notes:from-violet-400 notes:via-violet-500 notes:to-fuchsia-500" />
      </div>
    </header>
  );
}

function Body({ children }: { children: ReactNode }) {
  return (
    <div className="notes:relative notes:flex notes:flex-1 notes:flex-row">
      {children}
    </div>
  );
}

function Main({ children }: { children: ReactNode }) {
  return (
    <main className="notes:flex notes:min-w-0 notes:flex-1 notes:flex-col notes:gap-8 notes:px-10 notes:pb-32 notes:pt-10">
      {children}
    </main>
  );
}

function RightPanel({ children }: { children: ReactNode }) {
  return (
    <aside className="notes:hidden notes:w-80 notes:shrink-0 notes:flex-col notes:gap-8 notes:border-l notes:border-slate-800/60 notes:bg-slate-900/40 notes:px-6 notes:py-10 notes:lg:flex">
      {children}
    </aside>
  );
}

type BreadcrumbsProps = {
  items: NotesBreadcrumbItem[];
};

function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="notes:flex notes:items-center notes:gap-2 notes:text-sm notes:text-slate-500"
    >
      {items.map((item, index) => (
        <span key={item.id} className="notes:flex notes:items-center notes:gap-2">
          <span
            className={cn(
              item.active
                ? "notes:font-semibold notes:text-violet-400"
                : "notes:text-slate-500 notes:hover:text-slate-300",
            )}
          >
            {item.label}
          </span>
          {index < items.length - 1 ? (
            <ChevronRight
              className="notes:size-3.5 notes:text-slate-600"
              aria-hidden
            />
          ) : null}
        </span>
      ))}
    </nav>
  );
}

type HeaderProps = {
  title: string;
  children?: ReactNode;
};

function Header({ title, children }: HeaderProps) {
  return (
    <section className="notes:flex notes:flex-col notes:gap-4">
      <h1 className="notes:font-heading notes:text-3xl notes:font-bold notes:leading-tight notes:text-slate-100 notes:md:text-4xl">
        {title}
      </h1>
      {children ? (
        <div className="notes:flex notes:flex-wrap notes:items-center notes:gap-2">
          {children}
        </div>
      ) : null}
    </section>
  );
}

type MetaPillIcon = "calendar" | "users";

type MetaPillProps = {
  icon?: MetaPillIcon;
  children: ReactNode;
};

function metaIcon(icon: MetaPillIcon | undefined) {
  if (icon === "calendar") return Calendar;
  if (icon === "users") return Users;
  return null;
}

function MetaPill({ icon, children }: MetaPillProps) {
  const Icon = metaIcon(icon);
  return (
    <span className="notes:inline-flex notes:items-center notes:gap-2 notes:rounded-lg notes:border notes:border-slate-800 notes:bg-slate-900 notes:px-3 notes:py-1.5 notes:text-xs notes:font-medium notes:text-slate-400">
      {Icon ? <Icon className="notes:size-3.5 notes:text-slate-500" /> : null}
      {children}
    </span>
  );
}

function tagToneClasses(tone: NotesTagTone) {
  if (tone === "violet")
    return "notes:bg-violet-500 notes:text-white notes:ring-violet-400/30";
  if (tone === "pink")
    return "notes:bg-pink-500 notes:text-white notes:ring-pink-400/30";
  if (tone === "green")
    return "notes:bg-green-500 notes:text-white notes:ring-green-400/30";
  return "notes:bg-slate-700 notes:text-slate-100 notes:ring-slate-500/30";
}

type TagPillProps = {
  tone?: NotesTagTone;
  children: ReactNode;
};

function TagPill({ tone = "violet", children }: TagPillProps) {
  return (
    <span
      className={cn(
        "notes:inline-flex notes:items-center notes:gap-2 notes:rounded-full notes:px-3 notes:py-1 notes:text-xs notes:font-bold notes:uppercase notes:tracking-wider notes:ring-1",
        tagToneClasses(tone),
      )}
    >
      <span className="notes:size-1.5 notes:rounded-full notes:bg-white/80" />
      {children}
    </span>
  );
}

function Article({ children }: { children: ReactNode }) {
  return (
    <article className="notes:flex notes:flex-col notes:gap-6">
      {children}
    </article>
  );
}

function Quote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="notes:border-l-4 notes:border-violet-500 notes:pl-6 notes:text-lg notes:italic notes:leading-relaxed notes:text-slate-300">
      {children}
    </blockquote>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="notes:font-heading notes:text-xl notes:font-bold notes:text-violet-400">
      {children}
    </h2>
  );
}

function Paragraph({ children }: { children: ReactNode }) {
  return (
    <p className="notes:text-base notes:leading-relaxed notes:text-slate-400">
      {children}
    </p>
  );
}

function InlineLink({
  href,
  children,
}: {
  href?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="notes:font-semibold notes:text-violet-400 notes:underline notes:decoration-violet-500/40 notes:underline-offset-4 notes:hover:text-violet-300"
    >
      {children}
    </a>
  );
}

function Divider() {
  return <hr className="notes:border-0 notes:border-t notes:border-slate-800" />;
}

type ChecklistProps = {
  items: NotesChecklistItem[];
  onToggle?: (id: string) => void;
};

function Checklist({ items, onToggle }: ChecklistProps) {
  return (
    <ul className="notes:flex notes:flex-col notes:gap-5">
      {items.map((item) => (
        <li key={item.id} className="notes:flex notes:items-start notes:gap-3">
          <button
            type="button"
            onClick={() => onToggle?.(item.id)}
            aria-pressed={item.done}
            aria-label={item.done ? "Mark as not done" : "Mark as done"}
            className={cn(
              "notes:mt-0.5 notes:flex notes:size-5 notes:shrink-0 notes:items-center notes:justify-center notes:rounded-full notes:border-2 notes:transition-colors",
              item.done
                ? "notes:border-violet-500 notes:bg-violet-500 notes:text-white"
                : "notes:border-slate-600 notes:text-transparent notes:hover:border-slate-400",
            )}
          >
            {item.done ? <Check className="notes:size-3" /> : null}
          </button>
          <div className="notes:flex notes:min-w-0 notes:flex-col notes:gap-1">
            <p className="notes:text-sm notes:font-semibold notes:text-slate-100">
              {item.title}
            </p>
            <p className="notes:text-sm notes:text-slate-400">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

type SummaryCardProps = {
  label: string;
  children: ReactNode;
};

function SummaryCard({ label, children }: SummaryCardProps) {
  return (
    <aside className="notes:flex notes:flex-col notes:gap-3 notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-5">
      <p className="notes:text-xs notes:font-bold notes:tracking-wider notes:text-violet-400">
        {label}
      </p>
      <p className="notes:text-sm notes:leading-relaxed notes:text-slate-400">
        {children}
      </p>
    </aside>
  );
}

type ImagePlaceholderProps = {
  src?: string;
  alt?: string;
};

function ImagePlaceholder({ src, alt }: ImagePlaceholderProps) {
  if (src) {
    return (
      <div className="notes:overflow-hidden notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900">
        <img
          src={src}
          alt={alt ?? ""}
          className="notes:h-full notes:w-full notes:object-cover"
        />
      </div>
    );
  }
  return (
    <div className="notes:flex notes:h-40 notes:items-center notes:justify-center notes:rounded-xl notes:border notes:border-slate-800 notes:bg-gradient-to-br notes:from-slate-900 notes:via-slate-800 notes:to-slate-900 notes:text-slate-600">
      <ImageIcon className="notes:size-8" />
    </div>
  );
}

function MediaRow({ children }: { children: ReactNode }) {
  return (
    <div className="notes:grid notes:grid-cols-1 notes:gap-4 notes:md:grid-cols-2">
      {children}
    </div>
  );
}

function referenceIcon(icon: NotesReference["icon"]) {
  if (icon === "book") return BookOpen;
  if (icon === "sparkles") return Sparkles;
  return FileText;
}

type ReferenceCardProps = {
  reference: NotesReference;
  onOpen?: (id: string) => void;
};

function ReferenceCard({ reference, onOpen }: ReferenceCardProps) {
  const Icon = referenceIcon(reference.icon);
  return (
    <button
      type="button"
      onClick={() => onOpen?.(reference.id)}
      className="notes:flex notes:w-full notes:flex-col notes:gap-2 notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900 notes:p-4 notes:text-left notes:transition-colors notes:hover:border-slate-700"
    >
      <div className="notes:flex notes:items-center notes:gap-2">
        <Icon className="notes:size-4 notes:text-violet-400" />
        <p className="notes:text-sm notes:font-semibold notes:text-slate-100">
          {reference.title}
        </p>
      </div>
      <p className="notes:text-xs notes:leading-relaxed notes:text-slate-400">
        {reference.excerpt}
      </p>
    </button>
  );
}

type ReferencesSectionProps = {
  title: string;
  references: NotesReference[];
  onOpenReference?: (id: string) => void;
};

function ReferencesSection({
  title,
  references,
  onOpenReference,
}: ReferencesSectionProps) {
  return (
    <section className="notes:flex notes:flex-col notes:gap-3">
      <h3 className="notes:text-xs notes:font-bold notes:tracking-wider notes:text-slate-500">
        {title}
      </h3>
      <div className="notes:flex notes:flex-col notes:gap-3">
        {references.map((reference) => (
          <ReferenceCard
            key={reference.id}
            reference={reference}
            onOpen={onOpenReference}
          />
        ))}
      </div>
    </section>
  );
}

type GraphNode = {
  id: string;
  x: number;
  y: number;
  highlight?: boolean;
};

type GraphEdge = {
  from: string;
  to: string;
};

type GraphViewProps = {
  title: string;
  nodes?: GraphNode[];
  edges?: GraphEdge[];
};

const defaultGraphNodes: GraphNode[] = [
  { id: "center", x: 50, y: 50, highlight: true },
  { id: "tl", x: 18, y: 28 },
  { id: "tr", x: 84, y: 30 },
  { id: "br", x: 82, y: 72 },
];

const defaultGraphEdges: GraphEdge[] = [
  { from: "center", to: "tl" },
  { from: "center", to: "tr" },
  { from: "center", to: "br" },
];

function GraphView({
  title,
  nodes = defaultGraphNodes,
  edges = defaultGraphEdges,
}: GraphViewProps) {
  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  return (
    <section className="notes:flex notes:flex-col notes:gap-3">
      <h3 className="notes:text-xs notes:font-bold notes:tracking-wider notes:text-slate-500">
        {title}
      </h3>
      <div className="notes:relative notes:h-48 notes:overflow-hidden notes:rounded-xl notes:border notes:border-slate-800 notes:bg-slate-900">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="notes:absolute notes:inset-0 notes:h-full notes:w-full"
          aria-hidden
        >
          {edges.map((edge, i) => {
            const a = nodeById.get(edge.from);
            const b = nodeById.get(edge.to);
            if (!a || !b) return null;
            return (
              <line
                key={`${edge.from}-${edge.to}-${i}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="currentColor"
                strokeWidth="0.4"
                className="notes:text-violet-500/40"
              />
            );
          })}
          {nodes.map((node) => (
            <circle
              key={node.id}
              cx={node.x}
              cy={node.y}
              r={node.highlight ? 2.2 : 1.6}
              className={
                node.highlight
                  ? "notes:fill-violet-400"
                  : "notes:fill-violet-500/70"
              }
            />
          ))}
        </svg>
      </div>
    </section>
  );
}

type ToolbarActionId =
  | "bold"
  | "italic"
  | "list"
  | "link"
  | "image"
  | "ai-edit";

type ToolbarProps = {
  onAction?: (id: ToolbarActionId) => void;
};

function FloatingToolbar({ onAction }: ToolbarProps) {
  return (
    <div className="notes:pointer-events-auto notes:flex notes:items-center notes:gap-1 notes:rounded-2xl notes:border notes:border-slate-800 notes:bg-slate-900/95 notes:p-2 notes:shadow-2xl notes:shadow-black/40 notes:backdrop-blur-xl">
      <ToolbarIconButton icon={Bold} label="Bold" onClick={() => onAction?.("bold")} />
      <ToolbarIconButton
        icon={Italic}
        label="Italic"
        onClick={() => onAction?.("italic")}
      />
      <ToolbarIconButton icon={List} label="List" onClick={() => onAction?.("list")} />
      <span className="notes:mx-1 notes:h-6 notes:w-px notes:bg-slate-800" aria-hidden />
      <ToolbarIconButton
        icon={LinkIcon}
        label="Link"
        onClick={() => onAction?.("link")}
      />
      <ToolbarIconButton
        icon={ImageIcon}
        label="Image"
        onClick={() => onAction?.("image")}
      />
      <span className="notes:mx-1 notes:h-6 notes:w-px notes:bg-slate-800" aria-hidden />
      <button
        type="button"
        onClick={() => onAction?.("ai-edit")}
        className="notes:inline-flex notes:h-9 notes:items-center notes:gap-2 notes:rounded-xl notes:bg-violet-500 notes:px-4 notes:text-sm notes:font-semibold notes:text-white notes:shadow-lg notes:shadow-violet-500/40 notes:transition-colors notes:hover:bg-violet-400"
      >
        <Sparkles className="notes:size-4" />
        AI Edit
      </button>
    </div>
  );
}

function ToolbarIconButton({
  icon: Icon,
  label,
  onClick,
}: {
  icon: typeof Bold;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="notes:inline-flex notes:size-9 notes:items-center notes:justify-center notes:rounded-xl notes:text-slate-400 notes:transition-colors notes:hover:bg-slate-800 notes:hover:text-slate-100"
    >
      <Icon className="notes:size-4" />
    </button>
  );
}

function ToolbarDock({ children }: { children: ReactNode }) {
  return (
    <div className="notes:pointer-events-none notes:sticky notes:bottom-6 notes:z-10 notes:mt-auto notes:flex notes:items-center notes:justify-center">
      {children}
    </div>
  );
}

export const Notes = {
  Shell,
  TopBar,
  Body,
  Main,
  RightPanel,
  Breadcrumbs,
  Header,
  MetaPill,
  TagPill,
  Article,
  Quote,
  SectionHeading,
  Paragraph,
  InlineLink,
  Divider,
  Checklist,
  SummaryCard,
  ImagePlaceholder,
  MediaRow,
  ReferencesSection,
  ReferenceCard,
  GraphView,
  FloatingToolbar,
  ToolbarDock,
} as const;
