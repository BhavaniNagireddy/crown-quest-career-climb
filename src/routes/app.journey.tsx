import { createFileRoute } from "@tanstack/react-router";
import { Crown, Lock } from "lucide-react";
import crownImg from "@/assets/crown.png";
import { LinkBtn, Meter, Panel, SectionTitle } from "@/components/royal";
import { RANKS } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/journey")({
  head: () => ({
    meta: [
      { title: "Your Transformation Journey — Rise to the Crown" },
      { name: "description", content: "Six ranks from Slave to King — see where you stand and what unlocks next." },
      { property: "og:title", content: "Your Transformation Journey — Rise to the Crown" },
      { property: "og:description", content: "Slave, Apprentice, Warrior, Knight, Master, King." },
    ],
  }),
  component: JourneyPage,
});

function JourneyPage() {
  const { s, rankInfo } = useApp();
  const next = rankInfo.next;
  const spanEnd = next?.xp ?? rankInfo.rank.xp + 3500;
  const pct = Math.min(100, ((s.xp - rankInfo.rank.xp) / Math.max(spanEnd - rankInfo.rank.xp, 1)) * 100);

  return (
    <div className="space-y-6">
      <SectionTitle
        eyebrow="Gamification Engine"
        title="YOUR TRANSFORMATION JOURNEY"
        subtitle="“SLAVE” is the fictional starting rank of a beginner with no skills. Every quest, test and project moves you up the six ranks."
      />

      <Panel className="flex flex-wrap items-center gap-6 p-6 glow-gold">
        <img src={crownImg} alt="Golden crown" width={768} height={768} loading="lazy" className="h-24 w-24 animate-float object-contain" />
        <div className="min-w-[220px] flex-1">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">You are here</p>
          <h2 className="font-display text-3xl font-bold" style={{ color: rankInfo.rank.color }}>
            {rankInfo.rank.name}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{rankInfo.rank.subtitle}</p>
          <Meter
            className="mt-3 max-w-md"
            value={pct}
            label={next ? `Next: ${next.name}` : "Highest rank reached"}
            right={next ? `${Math.max(0, next.xp - s.xp)} XP to go` : `${s.xp} XP`}
          />
          <p className="mt-2 text-xs text-primary">Unlocked ability: {rankInfo.rank.perk}</p>
        </div>
      </Panel>

      <div className="space-y-3">
        {RANKS.map((r, i) => {
          const reached = s.xp >= r.xp;
          const current = i === rankInfo.index;
          return (
            <div key={r.name} className="flex items-stretch gap-3">
              <div className="flex flex-col items-center">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-xs font-bold"
                  style={{
                    background: `linear-gradient(150deg, ${r.color}33, ${r.color}0d)`,
                    border: `1px solid ${r.color}${current ? "cc" : "55"}`,
                    color: r.color,
                  }}
                >
                  {i + 1}
                </div>
                {i < RANKS.length - 1 ? (
                  <span className="my-1 w-px flex-1" style={{ background: `linear-gradient(${r.color}66, transparent)` }} />
                ) : null}
              </div>
              <Panel className={`flex-1 ${current ? "glow-gold" : reached ? "" : "opacity-70"}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold" style={{ color: r.color }}>
                    {r.name}
                  </h3>
                  <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    {reached ? (
                      <>
                        <Crown className="h-3.5 w-3.5 text-primary" /> {current ? "Current rank" : "Unlocked"}
                      </>
                    ) : (
                      <>
                        <Lock className="h-3 w-3" /> {r.xp} XP required
                      </>
                    )}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{r.subtitle}</p>
                <p className="mt-2 text-xs text-primary">Unlocks: {r.perk}</p>
              </Panel>
            </div>
          );
        })}
      </div>

      <Panel className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Progression is earned: XP from lessons, tests, projects and readiness milestones.
        </p>
        <div className="flex gap-2">
          <LinkBtn to="/app/learn" size="sm">
            Earn XP now
          </LinkBtn>
          <LinkBtn to="/app/king" variant="outline" size="sm">
            Preview the throne
          </LinkBtn>
        </div>
      </Panel>
    </div>
  );
}
