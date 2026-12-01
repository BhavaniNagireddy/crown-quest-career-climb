import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  BookOpen,
  Briefcase,
  Crown,
  Flame,
  Coins,
  GraduationCap,
  LayoutDashboard,
  Map,
  MessageSquareHeart,
  Network,
  ScrollText,
  Sparkles,
  Swords,
  Trophy,
  User,
  Hammer,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useApp } from "@/lib/state";
import { Meter, RankBadge } from "@/components/royal";

const primaryNav = [
  { to: "/app/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/app/roadmap", label: "My Roadmap", icon: Map },
  { to: "/app/learn", label: "Learn", icon: BookOpen },
  { to: "/app/assessment", label: "Assessments", icon: GraduationCap },
  { to: "/app/jobs", label: "Jobs", icon: Briefcase },
  { to: "/app/market", label: "Market", icon: TrendingUp },
  { to: "/app/profile", label: "Profile", icon: User },
];

const questNav = [
  { to: "/app/journey", label: "Kingdom Journey", icon: Crown },
  { to: "/app/skills", label: "Skill Progression", icon: BarChart3 },
  { to: "/app/projects", label: "Project Arena", icon: Hammer },
  { to: "/app/readiness", label: "Job Readiness", icon: ShieldCheck },
  { to: "/app/careers", label: "Career Explorer", icon: Swords },
];

const extraNav = [
  { to: "/app/coach", label: "AI Career Coach", icon: MessageSquareHeart },
  { to: "/app/leaderboard", label: "Leaderboard", icon: Trophy },
  { to: "/app/passport", label: "Skill Passport", icon: ScrollText },
  { to: "/app/architecture", label: "System Architecture", icon: Network },
];

const mobileNav = [
  { to: "/app/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/app/roadmap", label: "Roadmap", icon: Map },
  { to: "/app/learn", label: "Learn", icon: BookOpen },
  { to: "/app/jobs", label: "Jobs", icon: Briefcase },
  { to: "/app/profile", label: "Profile", icon: User },
];

function NavGroup({ title, items, pathname }: { title: string; items: typeof primaryNav; pathname: string }) {
  return (
    <div className="mb-5">
      <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/70">{title}</p>
      <nav className="space-y-1">
        {items.map((item) => {
          const active = pathname === item.to;
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              to={item.to as any}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary/15 text-primary shadow-[inset_0_0_0_1px_oklch(0.8_0.14_84/0.35)]"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { s, rankInfo, readiness } = useApp();
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  const next = rankInfo.next;
  const spanStart = rankInfo.rank.xp;
  const spanEnd = next?.xp ?? rankInfo.rank.xp + 3500;
  const pct = Math.min(100, ((s.xp - spanStart) / Math.max(spanEnd - spanStart, 1)) * 100);

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border/60 bg-sidebar/80 backdrop-blur lg:flex">
        <Link to="/" className="flex items-center gap-2.5 px-5 py-5">
          <Crown className="h-6 w-6 text-primary" />
          <div>
            <p className="font-display text-sm font-bold leading-tight gold-text">RISE TO THE CROWN</p>
            <p className="text-[10px] text-muted-foreground">Skills · Quests · Opportunities</p>
          </div>
        </Link>
        <div className="mx-4 mb-4 rounded-xl border border-border/70 bg-secondary/40 p-3">
          <div className="flex items-center gap-3">
            <RankBadge rankName={rankInfo.rank.name} />
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-bold">{rankInfo.rank.name}</p>
              <p className="truncate text-[11px] text-muted-foreground">
                {next ? `${s.xp} / ${next.xp} XP` : `${s.xp} XP · Crowned`}
              </p>
            </div>
          </div>
          <Meter value={pct} className="mt-2.5" />
        </div>
        <div className="flex-1 overflow-y-auto px-2 pb-6">
          <NavGroup title="Main" items={primaryNav} pathname={pathname} />
          <NavGroup title="Quest" items={questNav} pathname={pathname} />
          <NavGroup title="More" items={extraNav} pathname={pathname} />
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border/60 bg-background/85 px-4 py-3 backdrop-blur lg:px-8">
          <Link to="/app/dashboard" className="flex items-center gap-2 lg:hidden">
            <Crown className="h-5 w-5 text-primary" />
            <span className="font-display text-sm font-bold gold-text">RISE TO THE CROWN</span>
          </Link>
          <div className="hidden items-center gap-2 text-sm text-muted-foreground lg:flex">
            <Sparkles className="h-4 w-4 text-primary" />
            Career readiness <span className="font-semibold text-foreground">{readiness.overall}%</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              {s.xp} XP
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 font-semibold sm:flex">
              <Coins className="h-3.5 w-3.5 text-primary" />
              {s.coins}
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 font-semibold sm:flex">
              <Flame className="h-3.5 w-3.5 text-warning" />
              {s.streak}d
            </span>
            <Link
              to="/app/coach"
              className="flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1.5 font-semibold text-primary"
            >
              <MessageSquareHeart className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">AI Coach</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 lg:px-8 lg:pb-12">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border/70 bg-sidebar/95 backdrop-blur lg:hidden">
        {mobileNav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              to={item.to as any}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] font-semibold",
                active ? "text-primary" : "text-muted-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
