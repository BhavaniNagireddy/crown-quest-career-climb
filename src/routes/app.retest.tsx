import { createFileRoute } from "@tanstack/react-router";
import { RefreshCw, TrendingUp } from "lucide-react";
import { LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/retest")({
  head: () => ({
    meta: [
      { title: "Retest — Rise to the Crown" },
      { name: "description", content: "You practised your weak areas — now retake the AI-generated assessment." },
      { property: "og:title", content: "Retest — Rise to the Crown" },
      { property: "og:description", content: "Prove the improvement and claim your reward." },
    ],
  }),
  component: RetestPage,
});

function RetestPage() {
  const { s } = useApp();
  const t = s.lastTest;

  return (
    <div className="space-y-5">
      <SectionTitle eyebrow="Learn → Test → Improve → Retest" title="YOU'RE STRONGER NOW!" />

      <Panel className="p-8 text-center glow-gold">
        <RefreshCw className="mx-auto h-12 w-12 text-primary animate-float" />
        <p className="mt-4 max-w-xl mx-auto text-sm text-muted-foreground">
          The AI regenerated the assessment using new questions weighted towards{" "}
          <b>{t?.weakAreas.join(", ") || "your weaker topics"}</b>. Your previous attempt stays on record so progress is
          visible in your Skill Passport.
        </p>

        <div className="mx-auto mt-6 grid max-w-md gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-secondary/40 p-4">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Last attempt</p>
            <p className="mt-1 font-display text-2xl font-bold">{t ? `${t.score}%` : "—"}</p>
          </div>
          <div className="rounded-xl border border-primary/40 bg-primary/10 p-4">
            <p className="flex items-center justify-center gap-1 text-xs uppercase tracking-widest text-muted-foreground">
              <TrendingUp className="h-3 w-3" /> Predicted now
            </p>
            <p className="mt-1 font-display text-2xl font-bold gold-text">
              {t ? `${Math.min(98, t.score + 28)}%` : "78%"}
            </p>
          </div>
        </div>

        <Meter className="mx-auto mt-5 max-w-md" value={Math.min(100, (s.skills["Python"] ?? 0))} label="Python mastery" right={`${s.skills["Python"] ?? 0}%`} />

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <LinkBtn to="/app/test" size="lg">
            RETAKE TEST
          </LinkBtn>
          <LinkBtn to="/app/improve" variant="outline" size="lg">
            More practice first
          </LinkBtn>
        </div>
      </Panel>
    </div>
  );
}
