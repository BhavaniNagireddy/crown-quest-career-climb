import { createFileRoute } from "@tanstack/react-router";
import { Award, Coins, Gift, Sparkles, TrendingUp } from "lucide-react";
import { useState } from "react";
import { Btn, LinkBtn, Meter, Panel, RankBadge, SectionTitle } from "@/components/royal";
import { rankForXp } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/rewards")({
  head: () => ({
    meta: [
      { title: "Claim Rewards — Rise to the Crown" },
      { name: "description", content: "Open your reward chest: XP, coins, badges and rank progression." },
      { property: "og:title", content: "Claim Rewards — Rise to the Crown" },
      { property: "og:description", content: "Claim XP, coins and badges from your victory." },
    ],
  }),
  component: RewardsPage,
});

function RewardsPage() {
  const { s, set, addXp, boostSkill, unlockBadge, rankInfo } = useApp();
  const [claimed, setClaimed] = useState(false);
  const reward = s.pendingReward ?? { xp: 250, coins: 120, badge: "code-master", label: "Python Badge" };
  const beforeRank = rankInfo.rank.name;
  const afterRank = rankForXp(s.xp + (claimed ? 0 : reward.xp)).rank.name;

  const claim = () => {
    addXp(reward.xp, reward.coins);
    boostSkill("Python", 15);
    if (reward.badge) unlockBadge(reward.badge);
    if (s.failedOnce && s.lastTest?.passed) unlockBadge("comeback-king");
    set({ pendingReward: null, streak: s.streak + 1 });
    setClaimed(true);
  };

  const next = rankInfo.next;
  const spanEnd = next?.xp ?? rankInfo.rank.xp + 3500;
  const pct = Math.min(100, ((s.xp - rankInfo.rank.xp) / Math.max(spanEnd - rankInfo.rank.xp, 1)) * 100);

  const items = [
    { icon: Sparkles, label: `+${reward.xp} XP`, sub: "Experience points" },
    { icon: Award, label: reward.label, sub: "Badge unlocked" },
    { icon: Coins, label: `+${reward.coins} Coins`, sub: "Spend on hints & retests" },
    { icon: TrendingUp, label: "Skill boost", sub: "Python +15%" },
  ];

  return (
    <div className="space-y-5">
      <SectionTitle eyebrow="Gamification Engine" title="YOUR REWARD CHEST" subtitle="Earned by clearing the AI-generated assessment." />

      <Panel className="p-8 text-center glow-gold">
        <Gift className={`mx-auto h-14 w-14 text-primary ${claimed ? "" : "animate-float"}`} />
        <h2 className="mt-4 font-display text-2xl font-bold">
          {claimed ? "REWARDS COLLECTED" : "A CHEST AWAITS YOU"}
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <div
              key={it.label}
              className={`rounded-2xl border border-primary/30 bg-primary/10 p-4 ${claimed ? "animate-pop" : ""}`}
              style={claimed ? { animationDelay: `${i * 90}ms` } : undefined}
            >
              <it.icon className="mx-auto h-6 w-6 text-primary" />
              <p className="mt-2 font-display text-base font-bold">{it.label}</p>
              <p className="text-[11px] text-muted-foreground">{it.sub}</p>
            </div>
          ))}
        </div>

        {!claimed ? (
          <Btn size="lg" className="mt-7" onClick={claim}>
            CLAIM ALL
          </Btn>
        ) : (
          <div className="mt-7 space-y-4">
            <div className="mx-auto flex max-w-md items-center gap-4 rounded-2xl border border-border bg-secondary/40 p-4">
              <RankBadge rankName={rankInfo.rank.name} size="lg" />
              <div className="flex-1 text-left">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Rank</p>
                <p className="font-display text-xl font-bold">{rankInfo.rank.name}</p>
                <Meter
                  className="mt-2"
                  value={pct}
                  label={next ? `Next: ${next.name}` : "Max rank"}
                  right={next ? `${Math.max(0, next.xp - s.xp)} XP to go` : `${s.xp} XP`}
                />
              </div>
            </div>
            {beforeRank !== afterRank ? (
              <p className="font-display text-lg font-bold gold-text">RANK UP! You are now {afterRank}</p>
            ) : null}
            <div className="flex flex-wrap justify-center gap-3">
              <LinkBtn to="/app/journey">See your journey</LinkBtn>
              <LinkBtn to="/app/projects" variant="outline">
                Build a project next
              </LinkBtn>
              <LinkBtn to="/app/dashboard" variant="ghost">
                Back to dashboard
              </LinkBtn>
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
}
