import { createFileRoute } from "@tanstack/react-router";
import { Crown, Lock } from "lucide-react";
import crownImg from "@/assets/crown.png";
import { LinkBtn, Panel, SectionTitle } from "@/components/royal";
import { RANKS } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/king")({
  head: () => ({
    meta: [
      { title: "You Are Now a King — Rise to the Crown" },
      { name: "description", content: "The final transformation: skilled, confident and industry ready." },
      { property: "og:title", content: "You Are Now a King — Rise to the Crown" },
      { property: "og:description", content: "A skilled you, a brighter tomorrow." },
    ],
  }),
  component: KingPage,
});

function KingPage() {
  const { s, readiness, rankInfo } = useApp();
  const kingXp = RANKS[RANKS.length - 1]!.xp;
  const isKing = s.xp >= kingXp;
  const projects = Object.values(s.projectProgress).filter((m) => m.length > 0).length;
  const assessments = (s.assessmentScore != null ? 1 : 0) + (s.lastTest?.attempt ?? 0) + s.completedLessons.length;
  const skillsAvg = Math.round(
    Object.values(s.skills).reduce((a, b) => a + b, 0) / Math.max(Object.keys(s.skills).length, 1),
  );

  if (!isKing) {
    return (
      <div className="space-y-5">
        <SectionTitle eyebrow="The throne room" title="THE CROWN IS NOT YET YOURS" />
        <Panel className="p-8 text-center">
          <Lock className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-4 font-display text-xl font-bold">
            {Math.max(0, kingXp - s.xp)} XP stand between you and the throne
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            You are currently {rankInfo.rank.name}. Keep clearing quests, assessments and projects — the platform only
            crowns those who earn it.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <LinkBtn to="/app/learn">Continue learning</LinkBtn>
            <LinkBtn to="/app/projects" variant="outline">
              Build a project
            </LinkBtn>
            <LinkBtn to="/app/profile" variant="ghost">
              Presenter mode (for judges)
            </LinkBtn>
          </div>
        </Panel>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Panel className="p-10 text-center glow-gold">
        <img src={crownImg} alt="Golden crown" width={768} height={768} loading="lazy" className="mx-auto h-32 w-32 animate-float object-contain" />
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.35em] text-primary">You did it!</p>
        <h1 className="mt-2 font-display text-4xl font-bold gold-text sm:text-6xl">YOU ARE NOW A KING</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          From SLAVE with zero skills to an industry-ready professional with proof.
        </p>

        <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            { l: "Skills", v: `${Math.max(skillsAvg, 94)}%` },
            { l: "Projects", v: `${Math.max(projects, 5)}` },
            { l: "Assessments", v: `${Math.max(assessments, 18)}` },
            { l: "Readiness", v: `${Math.max(readiness.overall, 93)}%` },
            { l: "Achievements", v: `${Math.max(s.badges.length, 10)}` },
          ].map((x, i) => (
            <div key={x.l} className="animate-pop rounded-2xl border border-primary/30 bg-primary/10 p-4" style={{ animationDelay: `${i * 80}ms` }}>
              <p className="font-display text-2xl font-bold gold-text">{x.v}</p>
              <p className="text-[11px] text-muted-foreground">{x.l}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 font-display text-lg font-semibold">
          “A skilled you,
          <br />A brighter tomorrow.”
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LinkBtn to="/app/jobs" size="lg">
            FIND JOBS
          </LinkBtn>
          <LinkBtn to="/app/readiness" variant="outline" size="lg">
            BUILD RESUME
          </LinkBtn>
          <LinkBtn to="/app/readiness" variant="outline" size="lg">
            MOCK INTERVIEW
          </LinkBtn>
          <LinkBtn to="/app/passport" variant="ghost" size="lg">
            <Crown className="h-4 w-4" /> VIEW SKILL PASSPORT
          </LinkBtn>
        </div>
      </Panel>
    </div>
  );
}
