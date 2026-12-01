import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Circle, Trophy } from "lucide-react";
import { useState } from "react";
import { AIBubble, Btn, LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/skills")({
  head: () => ({
    meta: [
      { title: "Skill Progression — Rise to the Crown" },
      { name: "description", content: "Track every skill from Basic to Mastered with XP, assessments and practice history." },
      { property: "og:title", content: "Skill Progression — Rise to the Crown" },
      { property: "og:description", content: "Basic, Medium, Hard, Mastered — level up each skill." },
    ],
  }),
  component: SkillsPage,
});

const LEVELS = [
  { name: "Basic", at: 25 },
  { name: "Medium", at: 50 },
  { name: "Hard", at: 75 },
  { name: "Mastered", at: 100 },
];

function SkillsPage() {
  const { s, boostSkill, addXp, unlockBadge } = useApp();
  const entries = Object.entries(s.skills);
  const [open, setOpen] = useState<string>(entries[0]?.[0] ?? "Python");
  const value = s.skills[open] ?? 0;

  const train = () => {
    boostSkill(open, 10);
    addXp(40, 15);
    if ((s.skills[open] ?? 0) + 10 >= 100) unlockBadge("skill-master");
  };

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow="Skill Engine"
        title="SKILL PROGRESSION"
        subtitle="Each skill climbs four levels. Assessments, lessons and projects all feed these bars."
      />

      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        <Panel className="h-fit p-3">
          <p className="px-2 pb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Your skills</p>
          <div className="space-y-1">
            {entries.map(([name, val]) => (
              <button
                key={name}
                type="button"
                onClick={() => setOpen(name)}
                className={`w-full rounded-xl px-3 py-2.5 text-left transition-colors ${
                  open === name ? "bg-primary/15" : "hover:bg-secondary/60"
                }`}
              >
                <div className="flex items-center justify-between text-sm">
                  <span className={open === name ? "font-semibold text-primary" : ""}>{name}</span>
                  <span className="text-xs font-semibold">{val}%</span>
                </div>
                <Meter className="mt-1.5" value={val} />
              </button>
            ))}
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel className={value >= 100 ? "glow-gold" : ""}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold">{open}</h2>
              {value >= 100 ? (
                <span className="flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1 text-xs font-bold text-primary">
                  <Trophy className="h-3.5 w-3.5" /> SKILL MASTERED!
                </span>
              ) : null}
            </div>
            <Meter className="mt-4" value={value} label="Mastery" right={`${value}%`} />

            <div className="mt-5 grid gap-2 sm:grid-cols-4">
              {LEVELS.map((l) => {
                const reached = value >= l.at;
                return (
                  <div
                    key={l.name}
                    className={`flex items-center gap-2 rounded-xl border p-3 text-sm ${
                      reached ? "border-success/40 bg-success/10" : "border-border bg-secondary/30 text-muted-foreground"
                    }`}
                  >
                    {reached ? (
                      l.name === "Mastered" ? (
                        <Trophy className="h-4 w-4 text-primary" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 text-success" />
                      )
                    ) : (
                      <Circle className="h-4 w-4" />
                    )}
                    {l.name}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3 text-sm">
              <div className="rounded-xl border border-border bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground">XP from this skill</p>
                <p className="mt-1 font-display text-lg font-bold">{value * 6}</p>
              </div>
              <div className="rounded-xl border border-border bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground">Assessments taken</p>
                <p className="mt-1 font-display text-lg font-bold">
                  {(s.assessmentScore != null ? 1 : 0) + (s.lastTest?.attempt ?? 0)}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground">Lessons completed</p>
                <p className="mt-1 font-display text-lg font-bold">{s.completedLessons.length}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <Btn size="sm" onClick={train} disabled={value >= 100}>
                Complete a practice quest (+10%)
              </Btn>
              <LinkBtn to="/app/learn" variant="outline" size="sm">
                Recommended: {open} lessons
              </LinkBtn>
              <LinkBtn to="/app/test" variant="ghost" size="sm">
                Take an assessment
              </LinkBtn>
            </div>
          </Panel>

          <AIBubble>
            {value >= 100
              ? `${open} is mastered. The Job Market Engine has already raised your match score on roles requiring ${open}.`
              : `To move ${open} to the next level, complete the recommended quest and clear an assessment at 70%+. Estimated time: ${Math.max(1, Math.ceil((100 - value) / 20))} week(s).`}
          </AIBubble>
        </div>
      </div>
    </div>
  );
}
