import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { CheckCircle2, Crown } from "lucide-react";
import { useState } from "react";
import { Btn, LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { CAREERS } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/dream-role")({
  head: () => ({
    meta: [
      { title: "Choose Your Dream Role — Rise to the Crown" },
      { name: "description", content: "Lock in the role you want and let the AI regenerate your roadmap around its skill gaps." },
      { property: "og:title", content: "Choose Your Dream Role — Rise to the Crown" },
      { property: "og:description", content: "Pick the throne you are aiming for." },
    ],
  }),
  component: DreamRolePage,
});

function DreamRolePage() {
  const { s, set } = useApp();
  const navigate = useNavigate();
  const [pick, setPick] = useState(s.dreamRole ?? CAREERS[0]!.id);
  const role = CAREERS.find((c) => c.id === pick) ?? CAREERS[0]!;

  const confirm = () => {
    set({ dreamRole: role.id });
    navigate({ to: "/app/roadmap" });
  };

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow="Step 2 of your quest"
        title="CHOOSE YOUR DREAM ROLE"
        subtitle="Your roadmap, quests, projects and job matches are all generated from this choice. You can change it any time."
      />

      <div className="flex flex-wrap gap-2">
        {CAREERS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setPick(c.id)}
            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
              pick === c.id
                ? "border-primary/70 bg-primary/15 text-primary"
                : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>

      <Panel className="p-6 glow-gold">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary/80">Selected role</p>
            <h2 className="mt-1 font-display text-3xl font-bold gold-text">{role.title}</h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">{role.summary}</p>
          </div>
          <Crown className="h-10 w-10 text-primary animate-float" />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-secondary/30 p-4">
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Demand</p>
            <p className="mt-1 font-display text-lg font-bold text-success">{role.demand}</p>
          </div>
          <div className="rounded-xl border border-border bg-secondary/30 p-4">
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Salary range</p>
            <p className="mt-1 font-display text-lg font-bold gold-text">{role.salary}</p>
          </div>
          <div className="rounded-xl border border-border bg-secondary/30 p-4">
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Growth</p>
            <p className="mt-1 font-display text-lg font-bold">{role.growth}</p>
          </div>
        </div>

        <p className="mt-6 text-sm font-semibold">Required skills</p>
        <div className="mt-3 space-y-2.5">
          {role.skills.map((sk) => {
            const val = s.skills[sk] ?? 0;
            return (
              <div key={sk} className="flex items-center gap-3 text-sm">
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${val >= 60 ? "text-success" : "text-muted-foreground"}`} />
                <span className="w-44 shrink-0 truncate">{sk}</span>
                <Meter className="flex-1" value={val} />
                <span className="w-10 text-right text-xs font-semibold">{val}%</span>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Btn size="lg" onClick={confirm}>
            SELECT AS MY DREAM ROLE
          </Btn>
          <Link
            to="/app/careers/$careerId"
            params={{ careerId: role.id }}
            className="inline-flex h-11 items-center rounded-xl border border-primary/40 px-5 text-sm font-semibold text-foreground hover:bg-primary/10"
          >
            View full details
          </Link>
        </div>
      </Panel>

      <LinkBtn to="/app/careers" variant="ghost" size="sm">
        Back to Career Explorer
      </LinkBtn>
    </div>
  );
}
