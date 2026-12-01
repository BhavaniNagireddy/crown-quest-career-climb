import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Circle, Lock } from "lucide-react";
import { Btn, LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { CAREERS, ROADMAP_STAGES } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/roadmap")({
  head: () => ({
    meta: [
      { title: "Your Personalised Roadmap — Rise to the Crown" },
      { name: "description", content: "A seven-stage career roadmap generated from your dream role and skill gaps." },
      { property: "og:title", content: "Your Personalised Roadmap — Rise to the Crown" },
      { property: "og:description", content: "The path from fundamentals to job matching." },
    ],
  }),
  component: RoadmapPage,
});

function RoadmapPage() {
  const { s, set, addXp } = useApp();
  const role = CAREERS.find((c) => c.id === s.dreamRole);

  const stageSkills = (i: number) => {
    const base = ROADMAP_STAGES[i]!.skills;
    if (!role) return base;
    if (i === 0) return [role.skills[0] ?? "Python", "Problem Solving"];
    if (i === 1) return role.skills.slice(1, 3);
    if (i === 2) return role.skills.slice(3, 6).length ? role.skills.slice(3, 6) : base;
    return base;
  };

  const advance = () => {
    if (s.roadmapStage < ROADMAP_STAGES.length) {
      set({ roadmapStage: s.roadmapStage + 1 });
      addXp(120, 50);
    }
  };

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow={role ? `Tailored for ${role.title}` : "Tailored for you"}
        title="YOUR PERSONALISED ROADMAP"
        subtitle="Each stage unlocks the next. Stages update automatically as you finish quests, tests and projects."
      />

      <Panel>
        <Meter
          value={(s.roadmapStage / ROADMAP_STAGES.length) * 100}
          label="Overall roadmap progress"
          right={`Stage ${s.roadmapStage} of ${ROADMAP_STAGES.length}`}
        />
      </Panel>

      <div className="relative space-y-3 pl-6">
        <span className="absolute left-2 top-3 bottom-3 w-px bg-gradient-to-b from-primary/70 via-primary/30 to-transparent" />
        {ROADMAP_STAGES.map((stage, i) => {
          const done = stage.id < s.roadmapStage;
          const current = stage.id === s.roadmapStage;
          const locked = stage.id > s.roadmapStage;
          const progress = done ? 100 : current ? 45 : 0;
          return (
            <div key={stage.id} className="relative">
              <span
                className={`absolute -left-[22px] top-6 flex h-5 w-5 items-center justify-center rounded-full ${
                  done ? "bg-success/25 text-success" : current ? "bg-primary/25 text-primary" : "bg-secondary text-muted-foreground"
                }`}
              >
                {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : locked ? <Lock className="h-3 w-3" /> : <Circle className="h-3 w-3" />}
              </span>
              <Panel className={current ? "glow-gold" : locked ? "opacity-65" : ""}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold">
                    {stage.id}. {stage.title}
                  </h2>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      done
                        ? "bg-success/20 text-success"
                        : current
                          ? "bg-primary/20 text-primary"
                          : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {done ? "COMPLETED" : current ? "IN PROGRESS" : "LOCKED"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stage.weeks} · Skills: {stageSkills(i).join(", ")}
                </p>
                <Meter className="mt-3" value={progress} />
                {current ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <LinkBtn to="/app/learn" size="sm">
                      START YOUR ROADMAP
                    </LinkBtn>
                    <Btn variant="outline" size="sm" onClick={advance}>
                      Mark stage complete
                    </Btn>
                  </div>
                ) : null}
              </Panel>
            </div>
          );
        })}
      </div>

      <Panel className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">See how these stages map onto the six kingdom ranks.</p>
        <LinkBtn to="/app/journey">Open Kingdom Journey</LinkBtn>
      </Panel>
    </div>
  );
}
