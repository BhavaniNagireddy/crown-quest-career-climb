import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Code2, Dumbbell, PlayCircle } from "lucide-react";
import { useState } from "react";
import { AIBubble, Btn, LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/improve")({
  head: () => ({
    meta: [
      { title: "Improvement Plan — Rise to the Crown" },
      { name: "description", content: "Targeted resources for your weak areas: micro-videos, practice sets and coding exercises." },
      { property: "og:title", content: "Improvement Plan — Rise to the Crown" },
      { property: "og:description", content: "Turn weak areas into strengths, then retake the test." },
    ],
  }),
  component: ImprovePage,
});

const WHY: Record<string, string> = {
  Functions: "Functions are how you stop repeating yourself. Interviewers read your function design to judge whether you can structure real systems.",
  "Exception Handling": "Production code fails. Handling errors gracefully is the difference between a demo and a deployable product.",
  Lists: "Lists back almost every algorithm question. Slicing, comprehension and mutation semantics show up in nearly every screening round.",
  "Data Types": "Choosing the right type decides your program's speed and correctness — the most common source of silent bugs.",
  Loops: "Iteration patterns drive complexity analysis; poor loops are the usual reason a solution times out.",
  Conditions: "Branching logic is where most off-by-one and edge-case bugs hide.",
  Variables: "Naming and scope discipline is the first thing a reviewer notices in your code.",
};

function ImprovePage() {
  const { s, addXp, boostSkill } = useApp();
  const weak = s.lastTest?.weakAreas.length ? s.lastTest.weakAreas : ["Functions", "Exception Handling", "Lists"];
  const [done, setDone] = useState<string[]>([]);

  const practice = (area: string) => {
    if (done.includes(area)) return;
    setDone([...done, area]);
    addXp(70, 30);
    boostSkill("Python", 8);
  };

  const allDone = done.length >= weak.length;

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow="AI Resource Recommendation"
        title="YOUR IMPROVEMENT PLAN"
        subtitle="Generated from the exact questions you missed. Work each block, then retake the test."
      />

      <Panel>
        <Meter value={(done.length / weak.length) * 100} label="Practice completed" right={`${done.length} / ${weak.length}`} />
      </Panel>

      <div className="space-y-4">
        {weak.map((area) => {
          const isDone = done.includes(area);
          return (
            <Panel key={area} className={isDone ? "border-success/40" : ""}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold">{area}</h2>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    isDone ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                  }`}
                >
                  {isDone ? "PRACTICE DONE · +70 XP" : "NEEDS WORK"}
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-secondary/30 p-3">
                  <PlayCircle className="h-5 w-5 text-primary" />
                  <p className="mt-2 text-sm font-semibold">10-minute video</p>
                  <p className="text-xs text-muted-foreground">{area} explained with visuals</p>
                </div>
                <div className="rounded-xl border border-border bg-secondary/30 p-3">
                  <Dumbbell className="h-5 w-5 text-primary" />
                  <p className="mt-2 text-sm font-semibold">Practice questions</p>
                  <p className="text-xs text-muted-foreground">10 targeted questions</p>
                </div>
                <div className="rounded-xl border border-border bg-secondary/30 p-3">
                  <Code2 className="h-5 w-5 text-primary" />
                  <p className="mt-2 text-sm font-semibold">Coding exercise</p>
                  <p className="text-xs text-muted-foreground">Build a mini project using {area}</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm">
                <p className="text-[11px] font-bold uppercase tracking-widest text-accent-foreground/70">
                  AI explanation · Why is this concept important?
                </p>
                <p className="mt-1.5">{WHY[area] ?? `${area} appears in most entry-level screening rounds and blocks progress on later modules.`}</p>
              </div>

              <Btn className="mt-4" size="sm" variant={isDone ? "ghost" : "gold"} onClick={() => practice(area)}>
                {isDone ? "Completed" : "START PRACTICE"}
              </Btn>
            </Panel>
          );
        })}
      </div>

      <AIBubble>
        {allDone
          ? "You're stronger now. The AI has generated a fresh question set — take the retest to convert this practice into XP and rank."
          : `Finish all ${weak.length} practice blocks to unlock the retest with maximum confidence. Each block adds XP and Python mastery immediately.`}
      </AIBubble>

      <Panel className={`flex flex-wrap items-center justify-between gap-3 ${allDone ? "glow-gold" : ""}`}>
        <div>
          <p className="font-display text-lg font-bold">{allDone ? "YOU'RE STRONGER NOW!" : "Retest when you're ready"}</p>
          <p className="text-sm text-muted-foreground">A fresh AI-generated set, same passing threshold of 70%.</p>
        </div>
        <div className="flex gap-2">
          <LinkBtn to="/app/retest" variant={allDone ? "gold" : "outline"}>
            RETAKE TEST
          </LinkBtn>
          <LinkBtn to="/app/learn" variant="ghost">
            Back to lessons
          </LinkBtn>
        </div>
      </Panel>
    </div>
  );
}
