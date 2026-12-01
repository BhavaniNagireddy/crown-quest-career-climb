import { createFileRoute } from "@tanstack/react-router";
import { FileText, Mic, ShieldCheck } from "lucide-react";
import { AIBubble, Btn, LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/readiness")({
  head: () => ({
    meta: [
      { title: "Job Readiness — Rise to the Crown" },
      { name: "description", content: "A live readiness score across skills, projects, assessments, resume and interviews." },
      { property: "og:title", content: "Job Readiness — Rise to the Crown" },
      { property: "og:description", content: "Know exactly what stands between you and an offer." },
    ],
  }),
  component: ReadinessPage,
});

function ReadinessPage() {
  const { s, set, readiness, addXp } = useApp();

  const bars = [
    { label: "Skills", value: readiness.skills },
    { label: "Projects", value: readiness.projects },
    { label: "Assessments", value: readiness.assessments },
    { label: "Resume", value: readiness.resume },
    { label: "Interview", value: readiness.interview },
  ];

  const recs = [
    {
      show: readiness.interview < 80,
      title: "Improve Interview Skills",
      detail: "Complete 2 mock interviews with the AI panel.",
      cta: "Run a mock interview",
      act: () => {
        set({ mockInterviews: s.mockInterviews + 1 });
        addXp(90, 40);
      },
    },
    {
      show: !s.resumeBuilt,
      title: "Build your resume",
      detail: "Generate an ATS-friendly resume from your Skill Passport.",
      cta: "Build resume",
      act: () => {
        set({ resumeBuilt: true });
        addXp(80, 30);
      },
    },
    {
      show: readiness.projects < 85,
      title: "Improve Projects",
      detail: "Complete one advanced project end to end.",
      cta: "Open Project Arena",
      act: null,
    },
    {
      show: (s.skills["Database"] ?? 0) < 70,
      title: "Improve Database",
      detail: "Complete the Database quest to close the biggest gap.",
      cta: "Open Learning Arena",
      act: null,
    },
  ].filter((r) => r.show);

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow="Career Engine"
        title="JOB READINESS"
        subtitle="Recomputed live from everything you do in the platform."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="flex flex-col items-center justify-center p-8 text-center glow-gold">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <p className="mt-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">Career Readiness</p>
          <p className="mt-1 font-display text-6xl font-bold gold-text">{readiness.overall}%</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {readiness.overall >= 85
              ? "Interview-ready. Start applying."
              : readiness.overall >= 60
                ? "Nearly there — close the gaps below."
                : "Early stage — keep completing quests."}
          </p>
        </Panel>

        <Panel className="lg:col-span-2">
          <p className="text-sm font-semibold">Breakdown</p>
          <div className="mt-4 space-y-3.5">
            {bars.map((b) => (
              <Meter key={b.label} value={b.value} label={b.label} right={`${b.value}%`} />
            ))}
          </div>
        </Panel>
      </div>

      <Panel>
        <p className="text-sm font-semibold">IMPROVE READINESS — recommended actions</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {recs.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Everything is green. Head to AI Job Matching and start applying.
            </p>
          ) : (
            recs.map((r) => (
              <div key={r.title} className="rounded-xl border border-border bg-secondary/30 p-4">
                <p className="text-sm font-bold">{r.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{r.detail}</p>
                {r.act ? (
                  <Btn className="mt-3" size="sm" onClick={r.act}>
                    {r.cta}
                  </Btn>
                ) : (
                  <LinkBtn
                    to={r.title.includes("Projects") ? "/app/projects" : "/app/learn"}
                    className="mt-3"
                    size="sm"
                    variant="outline"
                  >
                    {r.cta}
                  </LinkBtn>
                )}
              </div>
            ))
          )}
        </div>
      </Panel>

      <div className="grid gap-4 sm:grid-cols-2">
        <Panel>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Mic className="h-4 w-4 text-primary" /> Mock interviews completed
          </p>
          <p className="mt-1 font-display text-2xl font-bold">{s.mockInterviews}</p>
          <p className="text-xs text-muted-foreground">Each session adds interview readiness and XP.</p>
        </Panel>
        <Panel>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <FileText className="h-4 w-4 text-primary" /> Resume status
          </p>
          <p className="mt-1 font-display text-2xl font-bold">{s.resumeBuilt ? "Generated" : "Not built yet"}</p>
          <p className="text-xs text-muted-foreground">Built from your verified skills and projects.</p>
        </Panel>
      </div>

      <AIBubble>
        Your weakest lever right now is <b>{bars.slice().sort((a, b) => a.value - b.value)[0]?.label}</b>. Fixing it is
        worth roughly {Math.max(3, Math.round((100 - (bars.slice().sort((a, b) => a.value - b.value)[0]?.value ?? 0)) * 0.2))}{" "}
        points of overall readiness — and it directly raises your AI job match scores.
      </AIBubble>

      <LinkBtn to="/app/jobs" size="lg">
        See matched jobs
      </LinkBtn>
    </div>
  );
}
