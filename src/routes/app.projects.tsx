import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Circle, Clock, Hammer } from "lucide-react";
import { useState } from "react";
import { Btn, Chip, LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { PROJECTS } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/projects")({
  head: () => ({
    meta: [
      { title: "Project Arena — Rise to the Crown" },
      { name: "description", content: "Build industry-oriented projects, complete milestones and grow your portfolio strength." },
      { property: "og:title", content: "Project Arena — Rise to the Crown" },
      { property: "og:description", content: "Real projects that raise your job readiness." },
    ],
  }),
  component: ProjectsPage,
});

const tabs = ["All", "Web", "AI/ML", "App", "Data"] as const;

function ProjectsPage() {
  const { s, set, addXp, unlockBadge } = useApp();
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = tab === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === tab);
  const open = PROJECTS.find((p) => p.id === openId);

  const toggleMilestone = (projectId: string, index: number, total: number, xp: number) => {
    const current = s.projectProgress[projectId] ?? [];
    const next = current.includes(index) ? current.filter((i) => i !== index) : [...current, index];
    set({ projectProgress: { ...s.projectProgress, [projectId]: next } });
    if (!current.includes(index)) {
      addXp(Math.round(xp / total), 25);
      if (next.length === total) unlockBadge("project-builder");
    }
  };

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow="Industry Readiness"
        title="BUILD REAL PROJECTS"
        subtitle="Projects are where skills become proof. Every completed milestone raises XP, portfolio strength and job readiness."
      />

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Chip key={t} active={tab === t} onClick={() => setTab(t)}>
            {t}
          </Chip>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const done = (s.projectProgress[p.id] ?? []).length;
          const pct = (done / p.milestones.length) * 100;
          return (
            <Panel key={p.id} hover className="flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display text-lg font-bold">{p.title}</h2>
                <span className="rounded-full bg-accent/25 px-2.5 py-1 text-[10px] font-bold">{p.category}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{p.description}</p>
              <p className="mt-3 flex items-center gap-3 text-[11px] text-muted-foreground">
                <span className="rounded-md bg-secondary/60 px-2 py-0.5 font-semibold">{p.level}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {p.duration}
                </span>
                <span className="font-semibold text-primary">+{p.xp} XP</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.skills.map((sk) => (
                  <span key={sk} className="rounded-md bg-secondary/60 px-2 py-0.5 text-[10px]">
                    {sk}
                  </span>
                ))}
              </div>
              <Meter className="mt-4" value={pct} label="Milestones" right={`${done}/${p.milestones.length}`} />
              <Btn className="mt-4" size="sm" onClick={() => setOpenId(p.id === openId ? null : p.id)}>
                {done === 0 ? "START PROJECT" : openId === p.id ? "CLOSE" : "OPEN PROJECT"}
              </Btn>
            </Panel>
          );
        })}
      </div>

      {open ? (
        <Panel className="glow-gold">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold">
              <Hammer className="h-5 w-5 text-primary" /> {open.title}
            </h2>
            <span className="text-xs text-muted-foreground">
              {open.level} · {open.duration}
            </span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{open.description}</p>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold">Objectives</p>
              <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                {open.objectives.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className="text-primary">•</span>
                    {o}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-semibold">Required skills</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {open.skills.map((sk) => (
                  <span key={sk} className="rounded-md bg-secondary/60 px-2 py-1 text-[11px]">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold">Milestones</p>
              <div className="mt-2 space-y-2">
                {open.milestones.map((m, i) => {
                  const isDone = (s.projectProgress[open.id] ?? []).includes(i);
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => toggleMilestone(open.id, i, open.milestones.length, open.xp)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                        isDone ? "border-success/40 bg-success/10" : "border-border bg-secondary/30 hover:border-primary/40"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-muted-foreground" />
                      )}
                      <span className="flex-1">
                        {i + 1}. {m}
                      </span>
                      <span className="text-[10px] font-semibold text-primary">
                        +{Math.round(open.xp / open.milestones.length)} XP
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <LinkBtn to="/app/readiness" size="sm">
              See readiness impact
            </LinkBtn>
            <LinkBtn to="/app/passport" variant="outline" size="sm">
              Add to Skill Passport
            </LinkBtn>
          </div>
        </Panel>
      ) : null}
    </div>
  );
}
