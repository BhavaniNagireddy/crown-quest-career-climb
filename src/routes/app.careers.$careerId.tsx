import { createFileRoute, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Building2, CheckCircle2, TrendingUp } from "lucide-react";
import { AIBubble, Btn, LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { CAREERS } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/careers/$careerId")({
  head: () => ({
    meta: [
      { title: "Role Details — Rise to the Crown" },
      { name: "description", content: "Full brief for a career role: demand, salary, growth, skills and top hirers." },
      { property: "og:title", content: "Role Details — Rise to the Crown" },
      { property: "og:description", content: "See what it takes to own this role." },
    ],
  }),
  component: CareerDetail,
});

function CareerDetail() {
  const { careerId } = useParams({ from: "/app/careers/$careerId" });
  const { s, set } = useApp();
  const navigate = useNavigate();
  const career = CAREERS.find((c) => c.id === careerId);

  if (!career) {
    return (
      <Panel>
        <p className="text-sm">That role isn't in the kingdom registry.</p>
        <LinkBtn to="/app/careers" className="mt-4" size="sm">
          Back to Career Explorer
        </LinkBtn>
      </Panel>
    );
  }

  const select = () => {
    set({ dreamRole: career.id, roadmapStage: Math.max(1, s.roadmapStage) });
    navigate({ to: "/app/roadmap" });
  };

  return (
    <div className="space-y-5">
      <LinkBtn to="/app/careers" variant="ghost" size="sm">
        <ArrowLeft className="h-4 w-4" /> Career Explorer
      </LinkBtn>
      <SectionTitle eyebrow={career.category} title={career.title} subtitle={career.summary} />

      <div className="grid gap-4 sm:grid-cols-3">
        <Panel>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Demand</p>
          <p className="mt-1 font-display text-xl font-bold text-success">{career.demand}</p>
        </Panel>
        <Panel>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Salary range</p>
          <p className="mt-1 font-display text-xl font-bold gold-text">{career.salary}</p>
        </Panel>
        <Panel>
          <p className="flex items-center gap-1 text-xs uppercase tracking-widest text-muted-foreground">
            <TrendingUp className="h-3 w-3" /> Growth
          </p>
          <p className="mt-1 font-display text-xl font-bold">{career.growth}</p>
        </Panel>
      </div>

      <Panel>
        <p className="text-sm font-semibold">Required skills vs your current level</p>
        <div className="mt-4 space-y-3">
          {career.skills.map((sk) => {
            const val = s.skills[sk] ?? 0;
            return (
              <div key={sk} className="flex items-center gap-3 text-sm">
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${val >= 60 ? "text-success" : "text-muted-foreground"}`} />
                <span className="w-40 shrink-0 truncate">{sk}</span>
                <Meter className="flex-1" value={val} />
                <span className="w-10 text-right text-xs font-semibold">{val}%</span>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel>
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Building2 className="h-4 w-4 text-primary" /> Top hiring companies
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {career.companies.map((c) => (
            <span key={c} className="rounded-lg border border-border bg-secondary/40 px-3 py-1.5 text-xs font-semibold">
              {c}
            </span>
          ))}
        </div>
      </Panel>

      <AIBubble>
        The Career Engine estimates you can reach entry-level readiness for <b>{career.title}</b> in about{" "}
        <b>{career.skills.filter((sk) => (s.skills[sk] ?? 0) < 60).length * 4 + 8} weeks</b> at your current pace.
        Selecting this role regenerates your roadmap around its skill gaps.
      </AIBubble>

      <div className="flex flex-wrap gap-3">
        <Btn size="lg" onClick={select}>
          SELECT AS MY DREAM ROLE
        </Btn>
        <LinkBtn to="/app/dream-role" variant="outline" size="lg">
          Compare other roles
        </LinkBtn>
      </div>
    </div>
  );
}
