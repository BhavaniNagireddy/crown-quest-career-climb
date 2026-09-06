import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Crown,
  Hammer,
  MessageSquareHeart,
  ScrollText,
  ShieldCheck,
  Swords,
  Target,
} from "lucide-react";
import { LinkBtn, Meter, Panel, RankBadge, Stat } from "@/components/royal";
import { CAREERS, COURSES, ROADMAP_STAGES } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Rise to the Crown" },
      { name: "description", content: "Your rank, XP, career readiness, next quest and recommended learning." },
      { property: "og:title", content: "Dashboard — Rise to the Crown" },
      { property: "og:description", content: "Track XP, rank and readiness in one place." },
    ],
  }),
  component: Dashboard,
});

const cards = [
  { to: "/app/roadmap", icon: Target, title: "Continue Roadmap", copy: "Your stage-by-stage plan to the throne." },
  { to: "/app/learn", icon: BookOpen, title: "Learning Arena", copy: "Lessons, notes, examples and practice." },
  { to: "/app/assessment", icon: Swords, title: "Today's Quest", copy: "Take an AI assessment and earn XP." },
  { to: "/app/coach", icon: MessageSquareHeart, title: "AI Career Coach", copy: "Ask what to learn next." },
  { to: "/app/skills", icon: ShieldCheck, title: "Skill Progress", copy: "Level up each skill to mastery." },
  { to: "/app/projects", icon: Hammer, title: "Project Arena", copy: "Build industry-grade projects." },
  { to: "/app/readiness", icon: Briefcase, title: "Job Readiness", copy: "See what's blocking your offers." },
  { to: "/app/passport", icon: ScrollText, title: "Skill Passport", copy: "Your shareable credential." },
];

function Dashboard() {
  const { s, rankInfo, readiness } = useApp();
  const course = COURSES[0]!;
  const done = course.modules.filter((m) => s.completedLessons.includes(m.id)).length;
  const role = CAREERS.find((c) => c.id === s.dreamRole);
  const stage = ROADMAP_STAGES.find((st) => st.id === s.roadmapStage) ?? ROADMAP_STAGES[0]!;
  const next = rankInfo.next;
  const spanEnd = next?.xp ?? rankInfo.rank.xp + 3500;
  const pct = Math.min(100, ((s.xp - rankInfo.rank.xp) / Math.max(spanEnd - rankInfo.rank.xp, 1)) * 100);

  return (
    <div className="space-y-6">
      <Panel className="p-6">
        <div className="flex flex-wrap items-center gap-5">
          <RankBadge rankName={rankInfo.rank.name} size="lg" />
          <div className="min-w-[200px] flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Current Rank</p>
            <h1 className="font-display text-3xl font-bold gold-text">{rankInfo.rank.name}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Welcome back, {s.firstName}. {role ? `Target role: ${role.title}.` : "Pick a dream role to sharpen your roadmap."}
            </p>
            <Meter
              className="mt-3 max-w-md"
              value={pct}
              label={next ? `Next rank: ${next.name}` : "Maximum rank reached"}
              right={next ? `${s.xp} / ${next.xp} XP` : `${s.xp} XP`}
            />
          </div>
          <div className="flex flex-col gap-2">
            <LinkBtn to="/app/journey" variant="outline" size="sm">
              <Crown className="h-4 w-4" /> View Journey
            </LinkBtn>
            <LinkBtn to="/app/learn" size="sm">
              Continue Learning <ArrowRight className="h-4 w-4" />
            </LinkBtn>
          </div>
        </div>
      </Panel>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="XP" value={`${s.xp}`} hint={next ? `${Math.max(0, next.xp - s.xp)} to ${next.name}` : "Crowned"} />
        <Stat label="Coins" value={`${s.coins}`} hint="Spend on hints & retests" />
        <Stat label="Streak" value={`${s.streak} days`} hint="Keep the fire alive" />
        <Stat label="Career Readiness" value={`${readiness.overall}%`} hint="Skills · Projects · Interview" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Current roadmap stage</p>
          <h2 className="mt-1 font-display text-xl font-bold">
            {stage.id}. {stage.title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{stage.weeks} · Focus: {stage.skills.join(", ")}</p>
          <Meter className="mt-4" value={(s.roadmapStage / ROADMAP_STAGES.length) * 100} label="Roadmap progress" right={`${s.roadmapStage} / ${ROADMAP_STAGES.length}`} />
          <div className="mt-4 flex flex-wrap gap-2">
            <LinkBtn to="/app/roadmap" size="sm">
              Open Roadmap
            </LinkBtn>
            <LinkBtn to="/app/careers" variant="outline" size="sm">
              Explore Careers
            </LinkBtn>
          </div>
        </Panel>

        <Panel>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Next quest</p>
          <h2 className="mt-1 font-display text-lg font-bold">{course.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {done} / {course.modules.length} lessons completed
          </p>
          <Meter className="mt-3" value={(done / course.modules.length) * 100} />
          <LinkBtn to="/app/learn" className="mt-4 w-full" size="sm">
            {done === 0 ? "Start Quest" : "Resume Quest"}
          </LinkBtn>
        </Panel>
      </div>

      <div>
        <h2 className="mb-3 font-display text-lg font-bold">Your kingdom</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <Link
              key={c.to}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              to={c.to as any}
              className="glass hover-lift rounded-2xl p-4"
            >
              <c.icon className="h-5 w-5 text-primary" />
              <p className="mt-2.5 text-sm font-bold">{c.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{c.copy}</p>
            </Link>
          ))}
        </div>
      </div>

      <Panel>
        <h2 className="font-display text-lg font-bold">Recommended for you</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Generated by the Career Engine from your skill gaps{role ? ` for ${role.title}` : ""}.
        </p>
        <ul className="mt-4 space-y-2.5 text-sm">
          {(role?.skills ?? ["Python", "DSA", "Database"]).slice(0, 4).map((sk) => {
            const val = s.skills[sk] ?? 0;
            return (
              <li key={sk} className="flex items-center gap-3">
                <span className="w-40 shrink-0 truncate">{sk}</span>
                <Meter className="flex-1" value={val} />
                <span className="w-10 text-right text-xs font-semibold">{val}%</span>
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
}
