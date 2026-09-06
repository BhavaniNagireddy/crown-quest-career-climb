import { createFileRoute, useNavigate } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { useState } from "react";
import { Btn, Panel, SectionTitle } from "@/components/royal";
import { INTERESTS } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/interests")({
  head: () => ({
    meta: [
      { title: "Interest Discovery — Rise to the Crown" },
      { name: "description", content: "No skills yet? Tell the AI what excites you and get matched to career domains." },
      { property: "og:title", content: "Interest Discovery — Rise to the Crown" },
      { property: "og:description", content: "Find your career path from what excites you." },
    ],
  }),
  component: InterestsPage,
});

function InterestsPage() {
  const { s, set, addXp } = useApp();
  const navigate = useNavigate();
  const [picked, setPicked] = useState<string[]>(s.interests);

  const submit = () => {
    set({ interests: picked, hasSkills: false, assessmentScore: s.assessmentScore ?? 28 });
    addXp(80, 40);
    navigate({ to: "/app/analysis" });
  };

  return (
    <div>
      <SectionTitle
        eyebrow="Interest Discovery"
        title="What excites you?"
        subtitle="Pick everything that sparks curiosity. The Career Engine maps your interests to real software career domains — no prior skills needed."
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INTERESTS.map((i) => {
          const active = picked.includes(i.id);
          const Icon = (Icons[i.icon as keyof typeof Icons] ?? Icons.Sparkles) as React.ComponentType<{
            className?: string;
          }>;
          return (
            <button
              key={i.id}
              type="button"
              onClick={() => setPicked(active ? picked.filter((x) => x !== i.id) : [...picked, i.id])}
              className={`glass hover-lift rounded-2xl p-5 text-left ${active ? "glow-gold" : ""}`}
            >
              <Icon className="h-6 w-6 text-primary" />
              <p className="mt-3 text-base font-bold">{i.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{i.blurb}</p>
              {active ? <p className="mt-2 text-[11px] font-bold text-primary">SELECTED</p> : null}
            </button>
          );
        })}
      </div>
      <Panel className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {picked.length} interest{picked.length === 1 ? "" : "s"} selected · software domains only
        </p>
        <Btn size="lg" disabled={picked.length === 0} onClick={submit}>
          FIND MY CAREER PATH
        </Btn>
      </Panel>
    </div>
  );
}
