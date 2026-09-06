import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { AIBubble, LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { CAREERS, INTERESTS } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/analysis")({
  head: () => ({
    meta: [
      { title: "Your Profile Analysis — Rise to the Crown" },
      { name: "description", content: "AI analysis of your strengths, weak areas, skill match and recommended careers." },
      { property: "og:title", content: "Your Profile Analysis — Rise to the Crown" },
      { property: "og:description", content: "See your strengths, gaps and best-fit career domains." },
    ],
  }),
  component: AnalysisPage,
});

function AnalysisPage() {
  const { s } = useApp();
  const entries = Object.entries(s.skills).filter(([, v]) => v > 0);
  const overall = s.assessmentScore ?? (entries.length ? Math.round(entries.reduce((a, [, v]) => a + v, 0) / entries.length) : 28);
  const sorted = [...entries].sort((a, b) => b[1] - a[1]);
  const strong = sorted.slice(0, 2);
  const weak = [...entries].sort((a, b) => a[1] - b[1]).slice(0, 2);
  const recommended = CAREERS.filter((c) => c.interests.some((i) => s.interests.includes(i))).slice(0, 3);
  const roles = recommended.length ? recommended : CAREERS.slice(0, 3);

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow={s.hasSkills ? "AI Skill Assessment result" : "Interest analysis result"}
        title="YOUR PROFILE ANALYSIS"
        subtitle={`Generated for ${s.firstName} ${s.lastName} · ${s.branch || "Student"} · Class of ${s.gradYear || "2027"}`}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="flex flex-col items-center justify-center text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Overall Skill Match</p>
          <p className="mt-2 font-display text-5xl font-bold gold-text">{overall}%</p>
          <p className="mt-2 text-xs text-muted-foreground">
            Compared against entry requirements for your target domains.
          </p>
        </Panel>

        <Panel className="lg:col-span-2">
          <p className="text-sm font-semibold">Skill breakdown</p>
          <div className="mt-4 space-y-3">
            {(entries.length ? entries : [["Getting started", 10] as [string, number]]).slice(0, 6).map(([k, v]) => (
              <div key={k} className="flex items-center gap-3 text-sm">
                <span className="w-40 shrink-0 truncate">{k}</span>
                <Meter className="flex-1" value={v} />
                <span className="w-10 text-right text-xs font-semibold">{v}%</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Panel>
          <p className="flex items-center gap-2 text-sm font-bold text-success">
            <CheckCircle2 className="h-4 w-4" /> Strong Areas
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {(strong.length ? strong : [["Curiosity", 70] as [string, number]]).map(([k, v]) => (
              <li key={k} className="flex justify-between rounded-lg bg-secondary/40 px-3 py-2">
                <span>{k}</span>
                <span className="font-semibold text-success">{v}%</span>
              </li>
            ))}
            <li className="flex justify-between rounded-lg bg-secondary/40 px-3 py-2">
              <span>Problem Solving</span>
              <span className="font-semibold text-success">{Math.min(95, overall + 7)}%</span>
            </li>
          </ul>
        </Panel>
        <Panel>
          <p className="flex items-center gap-2 text-sm font-bold text-warning">
            <AlertTriangle className="h-4 w-4" /> Weak Areas
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {(weak.length ? weak : [["Database", 0], ["Web Development", 0]] as [string, number][]).map(([k, v]) => (
              <li key={k} className="flex justify-between rounded-lg bg-secondary/40 px-3 py-2">
                <span>{k}</span>
                <span className="font-semibold text-warning">{v}%</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {!s.hasSkills && (
        <Panel>
          <p className="text-sm font-semibold">Top interests</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {s.interests.map((id) => (
              <span key={id} className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                {INTERESTS.find((i) => i.id === id)?.label ?? id}
              </span>
            ))}
          </div>
        </Panel>
      )}

      <Panel>
        <p className="text-sm font-semibold">Recommended career domains &amp; roles</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {roles.map((r) => (
            <div key={r.id} className="rounded-xl border border-border bg-secondary/30 p-4">
              <p className="text-sm font-bold">{r.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{r.category} · {r.demand} demand</p>
              <p className="mt-2 text-xs text-primary">{r.salary}</p>
            </div>
          ))}
        </div>
      </Panel>

      <AIBubble>
        Based on your responses, your fastest route to employability is to convert{" "}
        <b>{weak[0]?.[0] ?? "Database"}</b> from a gap into a strength while keeping momentum on{" "}
        <b>{strong[0]?.[0] ?? "Python"}</b>. Choose a dream role next — the roadmap adapts to whichever role you
        select.
      </AIBubble>

      <div className="flex flex-wrap gap-3">
        <LinkBtn to="/app/skills" variant="outline" size="lg">
          VIEW SKILL GAP
        </LinkBtn>
        <LinkBtn to="/app/careers" size="lg">
          EXPLORE CAREER DOMAINS
        </LinkBtn>
      </div>
    </div>
  );
}
