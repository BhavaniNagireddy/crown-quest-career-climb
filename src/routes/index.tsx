import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpen,
  Briefcase,
  Crown,
  Network,
  ShieldCheck,
  Sparkles,
  Swords,
  Target,
  TrendingUp,
  Trophy,
  Wand2,
} from "lucide-react";
import heroImg from "@/assets/hero-journey.jpg";
import { LinkBtn, Panel } from "@/components/royal";
import { RANKS } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rise to the Crown — From Slave to King Through Skills" },
      {
        name: "description",
        content:
          "AI-powered gamified career readiness for students and freshers: skill assessment, personalised roadmap, quests, projects and real job matching.",
      },
      { property: "og:title", content: "Rise to the Crown — From Slave to King Through Skills" },
      {
        property: "og:description",
        content: "Turn skill gaps into career opportunities with AI quests, projects and job matching.",
      },
    ],
  }),
  component: Landing,
});

const nav = [
  { label: "Learn", to: "/app/learn" },
  { label: "Practice", to: "/app/assessment" },
  { label: "Improve", to: "/app/skills" },
  { label: "Get Hired", to: "/app/jobs" },
  { label: "Become the King", to: "/app/journey" },
];

const values = [
  { icon: BookOpen, title: "LEARN", copy: "From Basics To Mastery" },
  { icon: Swords, title: "PRACTICE", copy: "With Quests & Challenges" },
  { icon: Briefcase, title: "GET HIRED", copy: "Connect To Real Opportunities" },
];

const benefits = [
  { icon: Target, t: "Personalised Learning Paths", d: "A roadmap generated from your dream role and skill gaps." },
  { icon: Wand2, t: "AI-Powered Assessments", d: "Adaptive tests that find exactly what you're missing." },
  { icon: Briefcase, t: "Real-World Opportunities", d: "Match scores computed from skills you actually proved." },
  { icon: Trophy, t: "Gamified Progress", d: "XP, badges, quests and six ranks from Slave to King." },
  { icon: TrendingUp, t: "Industry Insights", d: "Demand, salary bands and hiring trends per role." },
  { icon: ShieldCheck, t: "Skill Passport", d: "A shareable credential proving what you can do." },
];

function Landing() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <Crown className="h-6 w-6 text-primary" />
            <span className="font-display text-sm font-bold tracking-wide gold-text sm:text-base">
              RISE TO THE CROWN
            </span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex">
            {nav.map((n) => (
              <Link
                key={n.label}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                to={n.to as any}
                className="transition-colors hover:text-primary"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LinkBtn to="/login" variant="outline" size="sm">
              Login
            </LinkBtn>
            <LinkBtn to="/signup" size="sm">
              Begin Quest
            </LinkBtn>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Smart India Hackathon 2026 · Software Prototype
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              <span className="gold-text">RISE TO THE CROWN</span>
            </h1>
            <p className="mt-3 text-base font-semibold text-foreground/90 sm:text-lg">
              From Slave to King, Through Skills, Quests &amp; Real Opportunities
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every Skill Brings You Closer To A Brighter Tomorrow. An AI career companion that assesses your
              skills, builds your roadmap, turns learning into quests and connects you to real jobs.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkBtn to="/signup" size="lg">
                <Crown className="h-4 w-4" /> BEGIN YOUR QUEST
              </LinkBtn>
              <LinkBtn to="/app/careers" variant="outline" size="lg">
                EXPLORE KINGDOMS
              </LinkBtn>
            </div>
            <p className="mt-5 font-display text-sm font-semibold text-primary/90">
              “Turn Skill Gaps Into Career Opportunities.”
            </p>
          </div>
          <div className="relative">
            <div className="glass overflow-hidden rounded-3xl p-2 glow-gold">
              <img
                src={heroImg}
                alt="A student holding a glowing book follows a golden path toward a crowned king before a luminous castle"
                width={1536}
                height={1024}
                className="w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
          The Transformation
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {RANKS.map((r, i) => (
            <div
              key={r.name}
              className="glass rounded-2xl p-4 text-center hover-lift"
              style={{ borderColor: `${r.color}55` }}
            >
              <p className="text-[10px] font-bold text-muted-foreground">STAGE {i + 1}</p>
              <p className="mt-1 font-display text-base font-bold" style={{ color: r.color }}>
                {r.name}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">{r.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {values.map((v) => (
            <Panel key={v.title} hover className="text-center">
              <v.icon className="mx-auto h-8 w-8 text-primary" />
              <h3 className="mt-3 font-display text-lg font-bold">{v.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{v.copy}</p>
            </Panel>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
        <h2 className="text-center font-display text-2xl font-bold sm:text-3xl">Key Benefits</h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Built for students, freshers, job seekers and aspiring professionals.
        </p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <Panel key={b.t} hover>
              <b.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-3 text-base font-bold">{b.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{b.d}</p>
            </Panel>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-8">
        <Panel className="flex flex-col items-center gap-5 p-8 text-center glow-gold">
          <Crown className="h-10 w-10 text-primary animate-float" />
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Your throne is waiting</h2>
          <p className="max-w-xl text-sm text-muted-foreground">
            Start as a SLAVE with zero skills. Learn, practice, fail, improve, retest, build projects — and walk out
            industry ready with a verified-looking Skill Passport.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <LinkBtn to="/signup" size="lg">
              BEGIN YOUR QUEST
            </LinkBtn>
            <LinkBtn to="/app/architecture" variant="outline" size="lg">
              <Network className="h-4 w-4" /> System Architecture
            </LinkBtn>
          </div>
        </Panel>
      </section>

      <footer className="border-t border-border/50 py-8 text-center text-xs text-muted-foreground">
        <p>
          RISE TO THE CROWN · Software-only prototype for Smart India Hackathon 2026. All data shown is realistic
          demo data.
        </p>
        <p className="mt-2">
          “SLAVE” is a fictional starting rank in the game journey — it represents a beginner with no skills.
        </p>
      </footer>
    </div>
  );
}
