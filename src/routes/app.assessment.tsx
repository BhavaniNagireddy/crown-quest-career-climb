import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Clock, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Btn, Chip, LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { ALL_SKILLS, SKILL_ASSESSMENT_QUESTIONS } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/assessment")({
  head: () => ({
    meta: [
      { title: "AI Skill Assessment — Rise to the Crown" },
      { name: "description", content: "Select your known skills and take an adaptive AI assessment to reveal gaps." },
      { property: "og:title", content: "AI Skill Assessment — Rise to the Crown" },
      { property: "og:description", content: "Measure your real skill level in 10 questions." },
    ],
  }),
  component: AssessmentPage,
});

function AssessmentPage() {
  const { s, set, addXp, unlockBadge } = useApp();
  const navigate = useNavigate();
  const [phase, setPhase] = useState<"select" | "quiz">("select");
  const [selected, setSelected] = useState<string[]>(s.existingSkills.length ? s.existingSkills : ["Python", "DSA"]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(SKILL_ASSESSMENT_QUESTIONS.map(() => null));
  const [seconds, setSeconds] = useState(600);

  useEffect(() => {
    if (phase !== "quiz") return;
    const t = setInterval(() => setSeconds((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const q = SKILL_ASSESSMENT_QUESTIONS[idx]!;
  const answered = answers.filter((a) => a !== null).length;

  const finish = () => {
    let correct = 0;
    const topicScore: Record<string, { c: number; t: number }> = {};
    SKILL_ASSESSMENT_QUESTIONS.forEach((question, i) => {
      const ok = answers[i] === question.answer;
      if (ok) correct += 1;
      const entry = topicScore[question.topic] ?? { c: 0, t: 0 };
      entry.t += 1;
      if (ok) entry.c += 1;
      topicScore[question.topic] = entry;
    });
    const score = Math.round((correct / SKILL_ASSESSMENT_QUESTIONS.length) * 100);
    const skills = { ...s.skills };
    Object.entries(topicScore).forEach(([topic, v]) => {
      const pct = Math.round((v.c / v.t) * 100);
      const key = topic === "AI/ML" ? "Machine Learning" : topic === "System Design" ? "DSA" : topic;
      skills[key] = Math.max(skills[key] ?? 0, Math.round(pct * 0.85));
    });
    set({ assessmentScore: score, skills, existingSkills: selected, hasSkills: true });
    addXp(150, 60);
    if (score >= 80) unlockBadge("code-master");
    navigate({ to: "/app/analysis" });
  };

  if (phase === "select") {
    return (
      <div>
        <SectionTitle
          eyebrow="AI Skill Assessment"
          title="LET'S ASSESS YOUR SKILLS"
          subtitle="Pick the skills you already know. The AI generates a 10-question adaptive set across those areas and computes your skill gap."
        />
        <Panel>
          <p className="text-sm font-semibold">Your skills</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {ALL_SKILLS.map((sk) => (
              <Chip
                key={sk}
                active={selected.includes(sk)}
                onClick={() =>
                  setSelected(selected.includes(sk) ? selected.filter((x) => x !== sk) : [...selected, sk])
                }
              >
                {sk}
              </Chip>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Btn size="lg" onClick={() => setPhase("quiz")}>
              <Sparkles className="h-4 w-4" /> START ASSESSMENT
            </Btn>
            <LinkBtn to="/app/interests" variant="outline">
              I'm just starting instead
            </LinkBtn>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            10 questions · 10 minutes · simulated AI evaluation with per-topic scoring.
          </p>
        </Panel>
      </div>
    );
  }

  return (
    <div>
      <SectionTitle eyebrow="Assessment in progress" title="AI Skill Assessment" />
      <Panel>
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold">
            Question {idx + 1} of {SKILL_ASSESSMENT_QUESTIONS.length}
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-semibold">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}
          </span>
        </div>
        <Meter className="mt-3" value={((idx + 1) / SKILL_ASSESSMENT_QUESTIONS.length) * 100} />

        <p className="mt-6 text-[11px] font-bold uppercase tracking-widest text-primary/80">{q.topic}</p>
        <h2 className="mt-1.5 text-lg font-semibold">{q.q}</h2>

        <div className="mt-4 space-y-2.5">
          {q.options.map((opt, i) => {
            const active = answers[idx] === i;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  const copy = [...answers];
                  copy[idx] = i;
                  setAnswers(copy);
                }}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                  active
                    ? "border-primary/70 bg-primary/15 text-foreground"
                    : "border-border bg-secondary/30 hover:border-primary/40"
                }`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-[11px] font-bold">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <Btn variant="ghost" disabled={idx === 0} onClick={() => setIdx((v) => v - 1)}>
            Previous
          </Btn>
          <span className="text-xs text-muted-foreground">{answered} answered</span>
          {idx === SKILL_ASSESSMENT_QUESTIONS.length - 1 ? (
            <Btn onClick={finish}>Submit for AI analysis</Btn>
          ) : (
            <Btn onClick={() => setIdx((v) => v + 1)}>Next</Btn>
          )}
        </div>
      </Panel>
    </div>
  );
}
