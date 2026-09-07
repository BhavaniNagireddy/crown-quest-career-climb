import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Clock, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Btn, Meter, Panel, SectionTitle } from "@/components/royal";
import { PYTHON_TEST } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/test")({
  head: () => ({
    meta: [
      { title: "AI-Generated Test — Rise to the Crown" },
      { name: "description", content: "A timed, AI-generated assessment on what you just learned. Pass to claim rewards." },
      { property: "og:title", content: "AI-Generated Test — Rise to the Crown" },
      { property: "og:description", content: "Ten questions stand between you and your reward chest." },
    ],
  }),
  component: TestPage,
});

function TestPage() {
  const { s, set } = useApp();
  const navigate = useNavigate();
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(PYTHON_TEST.map(() => null));
  const [seconds, setSeconds] = useState(600);
  const retry = (s.lastTest?.attempt ?? 0) >= 1;

  useEffect(() => {
    const t = setInterval(() => setSeconds((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  const q = PYTHON_TEST[idx]!;

  const submit = () => {
    let correct = 0;
    const weak = new Set<string>();
    PYTHON_TEST.forEach((question, i) => {
      if (answers[i] === question.answer) correct += 1;
      else weak.add(question.topic);
    });
    const score = Math.round((correct / PYTHON_TEST.length) * 100);
    const passed = score >= 70;
    set({
      lastTest: {
        id: "python-basics",
        title: "Python Basics Assessment",
        score,
        correct,
        incorrect: PYTHON_TEST.length - correct,
        weakAreas: [...weak].slice(0, 3),
        passed,
        attempt: (s.lastTest?.attempt ?? 0) + 1,
      },
      failedOnce: s.failedOnce || !passed,
      pendingReward: passed
        ? { xp: 250, coins: 120, badge: "code-master", label: "Python Badge" }
        : null,
    });
    navigate({ to: "/app/result" });
  };

  return (
    <div>
      <SectionTitle
        eyebrow={retry ? "Retest · AI generated a fresh set" : "AI-generated assessment"}
        title="PYTHON BASICS ASSESSMENT"
        subtitle="Passing threshold: 70%. Your answers feed the AI result analysis and improvement plan."
      />
      <Panel>
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold">
            Question {idx + 1} of {PYTHON_TEST.length}
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-semibold">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}
          </span>
        </div>
        <Meter className="mt-3" value={((idx + 1) / PYTHON_TEST.length) * 100} />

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
                  active ? "border-primary/70 bg-primary/15" : "border-border bg-secondary/30 hover:border-primary/40"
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
          <span className="text-xs text-muted-foreground">
            {answers.filter((a) => a !== null).length} / {PYTHON_TEST.length} answered
          </span>
          {idx === PYTHON_TEST.length - 1 ? (
            <Btn onClick={submit}>
              <Sparkles className="h-4 w-4" /> Submit test
            </Btn>
          ) : (
            <Btn onClick={() => setIdx((v) => v + 1)}>Next</Btn>
          )}
        </div>
      </Panel>
    </div>
  );
}
