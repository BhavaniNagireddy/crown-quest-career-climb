import { createFileRoute } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { useState } from "react";
import { Chip, Panel, RankBadge, SectionTitle } from "@/components/royal";
import { ACHIEVEMENTS, LEADERBOARD } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboard & Achievements — Rise to the Crown" },
      { name: "description", content: "Global rankings by XP plus every badge you can unlock on the journey." },
      { property: "og:title", content: "Leaderboard & Achievements — Rise to the Crown" },
      { property: "og:description", content: "Climb the ranks and collect the badges." },
    ],
  }),
  component: LeaderboardPage,
});

const tabs = ["Global", "This Month", "Friends"] as const;

function LeaderboardPage() {
  const { s, rankInfo } = useApp();
  const [tab, setTab] = useState<(typeof tabs)[number]>("Global");
  const [open, setOpen] = useState<string | null>(null);

  const factor = tab === "This Month" ? 0.42 : tab === "Friends" ? 0.7 : 1;
  const rows = [
    ...LEADERBOARD.map((l) => ({ ...l, xp: Math.round(l.xp * factor), you: false })),
    { name: `${s.firstName} ${s.lastName} (You)`, rank: rankInfo.rank.name, xp: s.xp, you: true },
  ]
    .sort((a, b) => b.xp - a.xp)
    .slice(0, tab === "Friends" ? 6 : 9);

  const openAch = ACHIEVEMENTS.find((a) => a.id === open);

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow="Gamification Engine"
        title="LEADERBOARD & ACHIEVEMENTS"
        subtitle="Ranking is earned purely through learning activity: lessons, assessments, projects and readiness milestones."
      />

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Chip key={t} active={tab === t} onClick={() => setTab(t)}>
            {t}
          </Chip>
        ))}
      </div>

      <Panel className="overflow-x-auto p-0">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-3">Rank</th>
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Level</th>
              <th className="px-5 py-3 text-right">XP</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr
                key={r.name}
                className={`border-b border-border/50 last:border-0 ${r.you ? "bg-primary/10" : "hover:bg-secondary/30"}`}
              >
                <td className="px-5 py-3.5 font-display font-bold">{i + 1}</td>
                <td className="px-5 py-3.5">
                  <span className={r.you ? "font-bold text-primary" : ""}>{r.name}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="flex items-center gap-2">
                    <RankBadge rankName={r.rank} size="sm" />
                    {r.rank}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right font-semibold">{r.xp.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      <div>
        <h2 className="mb-3 font-display text-lg font-bold">Achievements</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {ACHIEVEMENTS.map((a) => {
            const unlocked = s.badges.includes(a.id);
            const Icon = (Icons[a.icon as keyof typeof Icons] ?? Icons.Award) as React.ComponentType<{
              className?: string;
            }>;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => setOpen(open === a.id ? null : a.id)}
                className={`glass hover-lift rounded-2xl p-4 text-center ${unlocked ? "glow-gold" : "opacity-60"}`}
              >
                <Icon className={`mx-auto h-7 w-7 ${unlocked ? "text-primary" : "text-muted-foreground"}`} />
                <p className="mt-2 text-xs font-bold">{a.name}</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">{unlocked ? "Unlocked" : "Locked"}</p>
              </button>
            );
          })}
        </div>
      </div>

      {openAch ? (
        <Panel>
          <h3 className="font-display text-lg font-bold">{openAch.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">Condition: {openAch.condition}</p>
          <p className="mt-1 text-sm">
            Status:{" "}
            <span className={s.badges.includes(openAch.id) ? "font-semibold text-success" : "text-muted-foreground"}>
              {s.badges.includes(openAch.id) ? "Unlocked during this session" : "Not unlocked yet"}
            </span>
          </p>
          <p className="mt-1 text-sm text-primary">Reward: +{openAch.xp} XP</p>
        </Panel>
      ) : null}
    </div>
  );
}
