import {
  BarChart3,
  CalendarDays,
  LayoutDashboard,
  ListTodo,
  LogOut,
  NotebookPen,
  Settings,
  Timer,
  Trophy,
} from "lucide-react";
import { type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

type NavItem = {
  title: string;
  href: string;
  icon: typeof NotebookPen;
};

const navItems: NavItem[] = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  { title: "Notes", href: "/notes", icon: NotebookPen },
  { title: "Plans", href: "/plans", icon: CalendarDays },
  { title: "Tasks", href: "/tasks", icon: ListTodo },
  { title: "Pomodoro", href: "/pomodoro", icon: Timer },
  { title: "Metrics", href: "/metrics", icon: BarChart3 },
  { title: "Ranking", href: "/ranking", icon: Trophy },
];

type SidebarProps = {
  children?: ReactNode;
};

function NavLinkRow({
  item,
  active,
}: {
  item: NavItem;
  active: boolean;
}) {
  const Icon = item.icon;
  return (
    <Link
      to={item.href}
      className={[
        "notes:flex notes:items-center notes:gap-3 notes:rounded-lg notes:px-3 notes:py-2 notes:text-sm notes:font-medium notes:tracking-tight notes:transition-colors",
        active
          ? "notes:bg-violet-500/10 notes:text-violet-400"
          : "notes:text-slate-400 notes:hover:text-slate-200",
      ].join(" ")}
    >
      <span className="notes:flex notes:w-4 notes:shrink-0 notes:justify-center">
        <Icon className="notes:size-4" strokeWidth={2} />
      </span>
      {item.title}
    </Link>
  );
}

function AppSidebarContent() {
  const { pathname } = useLocation();

  return (
    <div className="notes:flex notes:h-full notes:flex-1 notes:flex-col notes:px-2 notes:pb-4 notes:pt-6">
      <div className="notes:px-2 notes:pb-6">
        <p className="notes:font-heading notes:text-lg notes:font-bold notes:leading-7 notes:text-slate-100">
          The Digital Curator
        </p>
        <p className="notes:mt-1 notes:text-xs notes:font-medium notes:text-slate-500">
          Productivity Workspace
        </p>
      </div>

      <button
        type="button"
        className="notes:mb-4 notes:inline-flex notes:h-10 notes:w-full notes:items-center notes:justify-center notes:rounded-lg notes:bg-violet-500 notes:text-sm notes:font-semibold notes:text-white notes:shadow-lg notes:shadow-violet-500/30 notes:transition-colors notes:hover:bg-violet-400"
      >
        + New Entry
      </button>

      <nav className="notes:flex notes:flex-1 notes:flex-col notes:gap-1 notes:px-0">
        {navItems.map((item) => (
          <NavLinkRow
            key={item.href}
            item={item}
            active={pathname === item.href}
          />
        ))}
      </nav>

      <div className="notes:mt-auto notes:flex notes:flex-col notes:gap-1 notes:border-t notes:border-slate-800 notes:pt-4">
        <Link
          to="/settings"
          className={[
            "notes:flex notes:items-center notes:gap-3 notes:rounded-lg notes:px-3 notes:py-2 notes:text-sm notes:font-medium notes:transition-colors",
            pathname === "/settings"
              ? "notes:bg-violet-500/10 notes:text-violet-400"
              : "notes:text-slate-400 notes:hover:text-slate-200",
          ].join(" ")}
        >
          <span className="notes:flex notes:w-4 notes:shrink-0 notes:justify-center">
            <Settings className="notes:size-4" strokeWidth={2} />
          </span>
          Settings
        </Link>
        <Link
          to="/logout"
          className="notes:flex notes:items-center notes:gap-3 notes:rounded-lg notes:px-3 notes:py-2 notes:text-sm notes:font-medium notes:text-slate-400 notes:transition-colors notes:hover:text-slate-200"
        >
          <span className="notes:flex notes:w-4 notes:shrink-0 notes:justify-center">
            <LogOut className="notes:size-4" strokeWidth={2} />
          </span>
          Logout
        </Link>
      </div>
    </div>
  );
}

export default function AppSidebarLayout({ children }: SidebarProps) {
  return (
    <div className="notes:flex notes:min-h-svh notes:w-full notes:bg-slate-950 notes:text-slate-100">
      <aside className="notes:sticky notes:top-0 notes:flex notes:h-svh notes:w-64 notes:shrink-0 notes:flex-col notes:border-r notes:border-slate-900 notes:bg-slate-950">
        <AppSidebarContent />
      </aside>
      <main className="notes:flex notes:min-h-svh notes:min-w-0 notes:flex-1 notes:flex-col notes:overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

export { AppSidebarLayout };
