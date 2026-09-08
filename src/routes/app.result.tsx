import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, PartyPopper, XCircle } from "lucide-react";
import { AIBubble, LinkBtn, Panel, SectionTitle } from "@/components/royal";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/result")({
  head: () => ({
    meta: [
      { title: "Test Result — Rise to the Crown" },
      { name: "description", content: "Your AI-analysed test result with correct answers, weak areas and next steps." },
      { property: "og:title", content: "Test Result — Rise to the Crown" },
      { property: "og:description", content: "Pass and claim rewards, or turn weak areas into a plan." },
    ],
  }),
  component: ResultPage,
});

function ResultPage() {
  const { s } = useApp();
  const t = s.lastTest;

  if (!t) {
    return (
      <Panel>
        <p className="text-sm">You haven't taken a test yet.</p>
        <LinkBtn to="/app/test" className="mt-4" size="sm">
          Take the Python Basics Assessment
        </LinkBtn>
      </Panel>
    );
  }

  return (
    <div className="space-y-5">
      <SectionTitle eyebrow={`Attempt ${t.attempt}`} title={t.title} />

      <Panel className={`p-8 text-center ${t.passed ? "glow-gold" : ""}`}>
        {t.passed ? (
          <PartyPopper className="mx-auto h-12 w-12 text-primary animate-pop" />
        ) : (
          <AlertTriangle className="mx-auto h-12 w-12 text-warning animate-pop" />
        )}
        <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
          {t.passed ? "CONGRATULATIONS! YOU PASSED!" : "KEEP GOING — YOU CAN DO IT!"}
        </h2>
        <p className="mt-4 font-display text-6xl font-bold gold-text">{t.score}%</p>
        <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl border border-success/40 bg-success/10 p-3">
            <p className="font-display text-xl font-bold text-success">{t.correct}</p>
            <p className="text-xs text-muted-foreground">Correct</p>
          </div>
          <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3">
            <p className="font-display text-xl font-bold text-destructive">{t.incorrect}</p>
            <p className="text-xs text-muted-foreground">Incorrect</p>
          </div>
        </div>
        {t.passed ? <p className="mt-4 text-sm font-semibold text-primary">+250 XP waiting in your reward chest</p> : null}

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {t.passed ? (
            <>
              <LinkBtn to="/app/rewards" size="lg">
                LEVEL COMPLETED! Claim rewards
              </LinkBtn>
              <LinkBtn to="/app/skills" variant="outline" size="lg">
                View skill progression
              </LinkBtn>
            </>
          ) : (
            <>
              <LinkBtn to="/app/improve" size="lg">
                VIEW IMPROVEMENT PLAN
              </LinkBtn>
              <LinkBtn to="/app/learn" variant="outline" size="lg">
                Revisit the lessons
              </LinkBtn>
            </>
          )}
        </div>
      </Panel>

      {t.weakAreas.length > 0 && (
        <Panel>
          <p className="flex items-center gap-2 text-sm font-bold text-warning">
            <XCircle className="h-4 w-4" /> Weak areas detected by AI result analysis
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {t.weakAreas.map((w) => (
              <span key={w} className="rounded-lg border border-warning/40 bg-warning/10 px-3 py-1.5 text-xs font-semibold">
                {w}
              </span>
            ))}
          </div>
        </Panel>
      )}

      <AIBubble>
        {t.passed
          ? `Strong work. Your accuracy on ${t.correct} of ${t.correct + t.incorrect} questions moves Python forward in your Skill Passport. Next best action: start a project that forces you to apply functions and data structures.`
          : `Failure is a data point, not a verdict. The analysis shows ${t.weakAreas.join(", ") || "a few gaps"} are costing you marks. Work the improvement plan — most learners clear the retest on the next attempt.`}
      </AIBubble>
    </div>
  );
}
