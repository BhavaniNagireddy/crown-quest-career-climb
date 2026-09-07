import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BookOpen, CheckCircle2, Circle, FileText, Lightbulb, Lock, PlayCircle } from "lucide-react";
import { useState } from "react";
import { Btn, LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { COURSES } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/learn")({
  head: () => ({
    meta: [
      { title: "Learning Arena — Rise to the Crown" },
      { name: "description", content: "Lessons with notes, examples and practice. Finish modules to unlock the AI test." },
      { property: "og:title", content: "Learning Arena — Rise to the Crown" },
      { property: "og:description", content: "Learn, practice and unlock your assessment." },
    ],
  }),
  component: LearnPage,
});

function LearnPage() {
  const { s, set, addXp, boostSkill, unlockBadge } = useApp();
  const navigate = useNavigate();
  const course = COURSES[0]!;
  const doneIds = s.completedLessons;
  const firstOpen = course.modules.findIndex((m) => !doneIds.includes(m.id));
  const [active, setActive] = useState(firstOpen === -1 ? course.modules.length - 1 : firstOpen);
  const mod = course.modules[active]!;
  const doneCount = course.modules.filter((m) => doneIds.includes(m.id)).length;
  const allDone = doneCount === course.modules.length;
  const unlockedIndex = course.modules.findIndex((m) => !doneIds.includes(m.id));
  const maxOpen = unlockedIndex === -1 ? course.modules.length - 1 : unlockedIndex;

  const complete = () => {
    if (doneIds.includes(mod.id)) {
      setActive((v) => Math.min(course.modules.length - 1, v + 1));
      return;
    }
    const next = [...doneIds, mod.id];
    set({
      completedLessons: next,
      completedCourses:
        next.length === course.modules.length && !s.completedCourses.includes(course.id)
          ? [...s.completedCourses, course.id]
          : s.completedCourses,
    });
    addXp(60, 20);
    boostSkill(course.skill, 12);
    unlockBadge("quick-learner");
    if (next.length === course.modules.length) unlockBadge("quest-complete");
    setActive((v) => Math.min(course.modules.length - 1, v + 1));
  };

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow="Learning Arena"
        title={course.title}
        subtitle={`${course.blurb} · ${course.level} · ${course.duration}`}
      />

      <Panel>
        <Meter
          value={(doneCount / course.modules.length) * 100}
          label="Course progress"
          right={`${doneCount} / ${course.modules.length} lessons completed`}
        />
      </Panel>

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Panel className="h-fit p-3">
          <p className="px-2 pb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Modules</p>
          <div className="space-y-1">
            {course.modules.map((m, i) => {
              const isDone = doneIds.includes(m.id);
              const locked = i > maxOpen;
              return (
                <button
                  key={m.id}
                  type="button"
                  disabled={locked}
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                    active === i ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-secondary/60"
                  } ${locked ? "opacity-50" : ""}`}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                  ) : locked ? (
                    <Lock className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0" />
                  )}
                  <span className="flex-1 truncate">
                    {i + 1}. {m.title}
                  </span>
                  <span className="text-[10px]">{m.minutes}m</span>
                </button>
              );
            })}
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary/80">
              <BookOpen className="h-3.5 w-3.5" /> Lesson {active + 1}
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold">{mod.title}</h2>

            <div className="mt-4 flex aspect-video w-full items-center justify-center rounded-xl border border-border bg-gradient-to-br from-secondary/70 to-background">
              <div className="text-center">
                <PlayCircle className="mx-auto h-12 w-12 text-primary" />
                <p className="mt-2 text-xs text-muted-foreground">
                  Video lesson · {mod.minutes} min (demo placeholder)
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="flex items-center gap-2 font-semibold">
                  <FileText className="h-4 w-4 text-primary" /> Notes
                </p>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{mod.summary}</p>
              </div>
              <div>
                <p className="flex items-center gap-2 font-semibold">
                  <Lightbulb className="h-4 w-4 text-primary" /> Example
                </p>
                <pre className="mt-1.5 overflow-x-auto rounded-xl border border-border bg-background/70 p-4 text-xs leading-relaxed text-foreground/90">
                  <code>{mod.example}</code>
                </pre>
              </div>
              <div className="rounded-xl border border-accent/40 bg-accent/10 p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-accent-foreground/70">Practice</p>
                <p className="mt-1">{mod.practice}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <Btn onClick={complete}>
                {doneIds.includes(mod.id) ? "NEXT LESSON" : "MARK AS COMPLETE"}
              </Btn>
              <Btn variant="outline" onClick={() => navigate({ to: "/app/improve" })}>
                PRACTICE
              </Btn>
              <Btn
                variant="ghost"
                disabled={active === 0}
                onClick={() => setActive((v) => Math.max(0, v - 1))}
              >
                Previous
              </Btn>
            </div>
          </Panel>

          <Panel className={allDone ? "glow-gold" : ""}>
            <h3 className="font-display text-lg font-bold">Python Basics Assessment</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {allDone
                ? "All modules complete — the AI has generated your 10-question test."
                : `Complete all ${course.modules.length} lessons to unlock the AI-generated test (${doneCount}/${course.modules.length} done).`}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <LinkBtn to="/app/test" variant={allDone ? "gold" : "ghost"}>
                {allDone ? "TAKE THE TEST" : "Preview the test anyway"}
              </LinkBtn>
              <LinkBtn to="/app/skills" variant="outline">
                View skill progression
              </LinkBtn>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
