import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Boxes, Brain, Cloud, Database, Layers, Plug, Server, Users } from "lucide-react";
import { Panel, SectionTitle } from "@/components/royal";

export const Route = createFileRoute("/app/architecture")({
  head: () => ({
    meta: [
      { title: "System Architecture — Rise to the Crown" },
      { name: "description", content: "Layered software architecture: users, application, API, core services, AI, data and integrations." },
      { property: "og:title", content: "System Architecture — Rise to the Crown" },
      { property: "og:description", content: "Powering the journey with AI and real-world data." },
    ],
  }),
  component: ArchitecturePage,
});

type Layer = {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  name: string;
  tint: string;
  blurb: string;
  items: { t: string; d: string }[];
};

const layers: Layer[] = [
  {
    icon: Users,
    name: "USER LAYER",
    tint: "oklch(0.72 0.14 250)",
    blurb: "The people the platform serves.",
    items: [
      { t: "Students", d: "Still in college, building fundamentals" },
      { t: "Freshers", d: "Graduated, need industry readiness" },
      { t: "Job Seekers", d: "Actively applying, need matching" },
      { t: "Aspiring Professionals", d: "Switching domains or upskilling" },
    ],
  },
  {
    icon: Layers,
    name: "APPLICATION LAYER",
    tint: "oklch(0.8 0.13 88)",
    blurb: "Web and mobile interfaces the user actually touches.",
    items: [
      { t: "Landing Page", d: "Value proposition and entry" },
      { t: "Login / Signup", d: "Account creation and session" },
      { t: "Dashboard", d: "Rank, XP, readiness, next quest" },
      { t: "Learning & Assessments", d: "Lessons, tests, improvement" },
      { t: "Job Portal", d: "Matching, companies, applications" },
      { t: "Profile & Progress", d: "Skill Passport, achievements" },
    ],
  },
  {
    icon: Server,
    name: "API / BACKEND LAYER",
    tint: "oklch(0.75 0.14 155)",
    blurb: "Handles every request between the app and the services.",
    items: [
      { t: "REST APIs", d: "Typed request/response contracts" },
      { t: "Authentication & Authorization", d: "Sessions, roles, access rules" },
      { t: "Routing", d: "Request dispatch to services" },
      { t: "Load Balancing", d: "Distributes traffic across instances" },
      { t: "Security", d: "Validation, rate limiting, audit" },
    ],
  },
  {
    icon: Boxes,
    name: "CORE SERVICES LAYER",
    tint: "oklch(0.72 0.15 300)",
    blurb: "Independent services that own one domain each.",
    items: [
      { t: "User & Profile Service", d: "User management, preferences, progress tracking" },
      { t: "Career Engine", d: "Interest analysis, career suggestions, roadmap, skill-gap detection" },
      { t: "Job Market Engine", d: "Roles & demand, salary insights, companies, trends" },
      { t: "Gamification Engine", d: "Slave→King levels, XP, badges, rewards, progress visualisation" },
    ],
  },
  {
    icon: Brain,
    name: "AI & INTELLIGENCE LAYER",
    tint: "oklch(0.78 0.15 62)",
    blurb: "The decision-support layer behind every personalised screen.",
    items: [
      { t: "AI Skill Assessment", d: "Scores answers per topic" },
      { t: "Interest Analysis", d: "Maps interests to domains" },
      { t: "Skill-Gap Detection", d: "Compares you to role requirements" },
      { t: "Test Generation", d: "Builds tests from learned modules" },
      { t: "Result Analysis", d: "Finds weak areas from wrong answers" },
      { t: "Resource Recommendation", d: "Targets improvement content" },
      { t: "Job Matching", d: "Ranks roles by demonstrated skill" },
      { t: "AI Career Coach", d: "Conversational guidance on your data" },
    ],
  },
  {
    icon: Database,
    name: "DATA LAYER",
    tint: "oklch(0.7 0.12 200)",
    blurb: "Stores everything required to personalise the journey.",
    items: [
      { t: "Users / Profiles", d: "Identity and preferences" },
      { t: "Skills / Skill Levels", d: "Mastery per skill over time" },
      { t: "Tests / Questions / Results", d: "Question bank and attempts" },
      { t: "Learning Resources", d: "Courses, modules, practice" },
      { t: "Careers / Jobs", d: "Roles, demand, companies" },
      { t: "Projects", d: "Definitions and milestones" },
      { t: "Progress · XP · Badges", d: "Gamification state" },
      { t: "Achievements", d: "Unlock conditions and history" },
    ],
  },
  {
    icon: Plug,
    name: "EXTERNAL INTEGRATIONS",
    tint: "oklch(0.7 0.16 20)",
    blurb: "Software integration points. In this prototype they are represented as mock services — no live API is connected.",
    items: [
      { t: "LLM APIs", d: "Assessment generation and recommendations" },
      { t: "Job Portal APIs", d: "Live opportunities" },
      { t: "Learning Platform APIs", d: "External course resources" },
      { t: "Company Data APIs", d: "Employer information" },
    ],
  },
];

const mapping = [
  { action: "Take Assessment", chain: ["AI Skill Assessment Service", "Skill Analysis", "Database", "Personalised Result"] },
  { action: "Choose Dream Role", chain: ["Career Engine", "Skill Gap Detection", "Roadmap Generator"] },
  { action: "Complete Quest", chain: ["Gamification Engine", "XP / Badge Update", "Progress Database"] },
  { action: "Search Jobs", chain: ["Job Market Engine", "Job Matching AI", "Job Data APIs"] },
];

function ArchitecturePage() {
  return (
    <div className="space-y-6">
      <SectionTitle
        eyebrow="Technical Architecture"
        title="SYSTEM ARCHITECTURE"
        subtitle="Powering the Journey with AI and Real-World Data. This platform is software-only — no hardware, IoT, sensors or physical devices are involved."
      />

      <div className="space-y-2">
        {layers.map((l, i) => (
          <div key={l.name}>
            <Panel className="p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ background: `${l.tint}22`, border: `1px solid ${l.tint}66` }}
                >
                  <l.icon className="h-5 w-5" style={{ color: l.tint }} />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold" style={{ color: l.tint }}>
                    {l.name}
                  </h2>
                  <p className="text-xs text-muted-foreground">{l.blurb}</p>
                </div>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {l.items.map((it) => (
                  <div key={it.t} className="rounded-xl border border-border bg-secondary/30 p-3">
                    <p className="text-sm font-semibold">{it.t}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{it.d}</p>
                  </div>
                ))}
              </div>
            </Panel>
            {i < layers.length - 1 ? (
              <div className="flex justify-center py-1.5">
                <ArrowDown className="h-5 w-5 text-primary/70" />
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <Panel>
        <h2 className="font-display text-lg font-bold">Request &amp; response flow</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-secondary/30 p-4">
            <p className="text-xs font-bold uppercase tracking-widest text-primary/80">Request path</p>
            <ol className="mt-3 space-y-1.5 text-sm">
              {["User", "Web / Mobile Application", "API / Backend", "Core Services", "AI Intelligence", "Database", "External Data / APIs"].map(
                (n, i, arr) => (
                  <li key={n} className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-[10px] font-bold text-primary">
                      {i + 1}
                    </span>
                    {n}
                    {i < arr.length - 1 ? <span className="text-muted-foreground">↓</span> : null}
                  </li>
                ),
              )}
            </ol>
          </div>
          <div className="rounded-xl border border-border bg-secondary/30 p-4">
            <p className="text-xs font-bold uppercase tracking-widest text-success">Response path</p>
            <ol className="mt-3 space-y-1.5 text-sm">
              {["Database / AI / Services", "Backend", "Application", "Personalised User Experience"].map((n, i, arr) => (
                <li key={n} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/20 text-[10px] font-bold text-success">
                    {i + 1}
                  </span>
                  {n}
                  {i < arr.length - 1 ? <span className="text-muted-foreground">↓</span> : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Panel>

      <Panel>
        <h2 className="font-display text-lg font-bold">User action → service mapping</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Every layer above corresponds to a screen you can click in this prototype.
        </p>
        <div className="mt-4 space-y-3">
          {mapping.map((m) => (
            <div key={m.action} className="rounded-xl border border-border bg-secondary/30 p-4">
              <p className="text-sm font-bold text-primary">USER ACTION: {m.action}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                {m.chain.map((c, i) => (
                  <span key={c} className="flex items-center gap-2">
                    <span className="rounded-lg border border-border bg-background/60 px-2.5 py-1.5 font-medium">{c}</span>
                    {i < m.chain.length - 1 ? <span className="text-muted-foreground">→</span> : null}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel className="flex items-start gap-3 border-accent/40 bg-accent/10">
        <Cloud className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <p className="text-sm">
          Deployment view: the web and mobile clients talk to a stateless API tier behind a load balancer; core
          services and the AI layer scale independently; data sits in a managed relational store. Entirely software —
          nothing in this system requires hardware, IoT devices, sensors or electronic components.
        </p>
      </Panel>
    </div>
  );
}
