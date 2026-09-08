import { createFileRoute } from "@tanstack/react-router";
import { Building2, MapPin } from "lucide-react";
import { useState } from "react";
import { AIBubble, Btn, Chip, LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { JOBS } from "@/lib/data";
import { jobMatch, useApp } from "@/lib/state";

export const Route = createFileRoute("/app/jobs")({
  head: () => ({
    meta: [
      { title: "AI Job Matching — Rise to the Crown" },
      { name: "description", content: "Match scores computed from the skills you actually proved on the platform." },
      { property: "og:title", content: "AI Job Matching — Rise to the Crown" },
      { property: "og:description", content: "Roles ranked by your demonstrated skills." },
    ],
  }),
  component: JobsPage,
});

const tabs = ["For You", "High Match", "Remote", "Internships"] as const;

function JobsPage() {
  const { s, readiness } = useApp();
  const [tab, setTab] = useState<(typeof tabs)[number]>("For You");
  const [openId, setOpenId] = useState<string | null>(null);
  const [applied, setApplied] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);

  const scored = JOBS.map((j) => ({ ...j, match: jobMatch(j.baseMatch, s.skills, j.skills) })).sort(
    (a, b) => b.match - a.match,
  );
  const filtered = scored.filter((j) =>
    tab === "High Match" ? j.match >= 75 : tab === "Remote" ? j.type === "Remote" : tab === "Internships" ? j.type === "Internship" : true,
  );
  const visible = showAll ? filtered : filtered.slice(0, 4);
  const open = scored.find((j) => j.id === openId);

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow="Job Market Engine + Matching AI"
        title="AI JOB MATCHING"
        subtitle="Demo job data. Match scores are recomputed from your live skill levels — improve a skill and watch them move."
      />

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Chip key={t} active={tab === t} onClick={() => setTab(t)}>
            {t}
          </Chip>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {visible.map((j) => (
          <Panel key={j.id} hover>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Building2 className="h-3.5 w-3.5" /> {j.company}
                </p>
                <h2 className="mt-1 font-display text-lg font-bold">{j.role}</h2>
                <p className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {j.location}
                  </span>
                  <span className="rounded-md bg-secondary/60 px-2 py-0.5">{j.type}</span>
                </p>
              </div>
              <div className="text-right">
                <p
                  className={`font-display text-2xl font-bold ${
                    j.match >= 85 ? "text-success" : j.match >= 70 ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {j.match}%
                </p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Match</p>
              </div>
            </div>
            <p className="mt-3 text-sm font-semibold text-primary">{j.salary}</p>
            <Meter className="mt-3" value={j.match} />
            <div className="mt-4 flex gap-2">
              <Btn size="sm" variant="outline" onClick={() => setOpenId(openId === j.id ? null : j.id)}>
                View Details
              </Btn>
              <Btn
                size="sm"
                onClick={() => setApplied((a) => (a.includes(j.id) ? a : [...a, j.id]))}
                variant={applied.includes(j.id) ? "ghost" : "gold"}
              >
                {applied.includes(j.id) ? "Applied ✓" : "Apply / Explore"}
              </Btn>
            </div>
          </Panel>
        ))}
      </div>

      {!showAll && filtered.length > 4 ? (
        <Btn variant="outline" onClick={() => setShowAll(true)}>
          VIEW ALL JOBS ({filtered.length})
        </Btn>
      ) : null}

      {open ? (
        <Panel className="glow-gold">
          <h2 className="font-display text-xl font-bold">
            {open.role} · {open.company}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">{open.about}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
            <div className="rounded-xl border border-border bg-secondary/30 p-3">
              <p className="text-xs text-muted-foreground">Compensation</p>
              <p className="mt-1 font-semibold text-primary">{open.salary}</p>
            </div>
            <div className="rounded-xl border border-border bg-secondary/30 p-3">
              <p className="text-xs text-muted-foreground">Location / Type</p>
              <p className="mt-1 font-semibold">
                {open.location} · {open.type}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-secondary/30 p-3">
              <p className="text-xs text-muted-foreground">Your readiness</p>
              <p className="mt-1 font-semibold">{readiness.overall}%</p>
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold">Skill fit</p>
          <div className="mt-2 space-y-2.5">
            {open.skills.map((sk) => (
              <div key={sk} className="flex items-center gap-3 text-sm">
                <span className="w-40 shrink-0 truncate">{sk}</span>
                <Meter className="flex-1" value={s.skills[sk] ?? 0} />
                <span className="w-10 text-right text-xs font-semibold">{s.skills[sk] ?? 0}%</span>
              </div>
            ))}
          </div>
        </Panel>
      ) : null}

      <AIBubble>
        The matching engine weights your demonstrated skill levels at 55% and role baseline demand at 45%. Raising{" "}
        <b>{Object.entries(s.skills).sort((a, b) => a[1] - b[1])[0]?.[0] ?? "Database"}</b> by one level would lift
        several of these scores.
      </AIBubble>

      <div className="flex flex-wrap gap-3">
        <LinkBtn to="/app/readiness" variant="outline">
          Improve readiness first
        </LinkBtn>
        <LinkBtn to="/app/market">Check Market Pulse</LinkBtn>
      </div>
    </div>
  );
}
