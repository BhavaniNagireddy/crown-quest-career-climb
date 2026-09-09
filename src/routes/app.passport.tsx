import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Crown, Download, QrCode, Share2 } from "lucide-react";
import { useState } from "react";
import { Btn, LinkBtn, Meter, Panel, RankBadge, SectionTitle } from "@/components/royal";
import { ACHIEVEMENTS, CAREERS, PROJECTS } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/passport")({
  head: () => ({
    meta: [
      { title: "Skill Passport — Rise to the Crown" },
      { name: "description", content: "A shareable career credential: verified-looking skills, projects, assessments and achievements." },
      { property: "og:title", content: "Skill Passport — Rise to the Crown" },
      { property: "og:description", content: "Proof of what you can actually do." },
    ],
  }),
  component: PassportPage,
});

function PassportPage() {
  const { s, readiness, rankInfo } = useApp();
  const [msg, setMsg] = useState("");
  const role = CAREERS.find((c) => c.id === s.dreamRole);
  const projectsDone = Object.values(s.projectProgress).filter((m) => m.length > 0).length;
  const assessments = (s.assessmentScore != null ? 1 : 0) + (s.lastTest?.attempt ?? 0) + s.completedLessons.length;
  const topSkills = Object.entries(s.skills)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow="Verified-looking credential (prototype)"
        title="SKILL PASSPORT"
        subtitle="Everything here is earned inside the platform — assessments, lessons, projects and readiness actions."
      />

      <Panel className="p-0 glow-gold">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Crown className="h-6 w-6 text-primary" />
            <div>
              <p className="font-display text-sm font-bold gold-text">RISE TO THE CROWN</p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Skill Passport</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-success/15 px-3 py-1.5 text-[11px] font-bold text-success">
            <BadgeCheck className="h-3.5 w-3.5" /> Verified profile
          </span>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-[1fr_220px]">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <RankBadge rankName={rankInfo.rank.name} size="lg" />
              <div>
                <h2 className="font-display text-2xl font-bold">
                  {s.firstName} {s.lastName}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {s.branch || "B.Tech Computer Science"} · Class of {s.gradYear || "2027"}
                </p>
                <p className="mt-1 text-xs text-primary">Current level: {rankInfo.rank.name}</p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-secondary/30 p-4">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Target role</p>
                <p className="mt-1 font-display text-lg font-bold">{role?.title ?? "Not selected yet"}</p>
              </div>
              <div className="rounded-xl border border-primary/40 bg-primary/10 p-4">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Career readiness</p>
                <p className="mt-1 font-display text-lg font-bold gold-text">{readiness.overall}%</p>
              </div>
            </div>

            <p className="mt-6 text-sm font-semibold">Skills</p>
            <div className="mt-3 space-y-2.5">
              {topSkills.map(([k, v]) => (
                <div key={k} className="flex items-center gap-3 text-sm">
                  <span className="w-40 shrink-0 truncate">{k}</span>
                  <Meter className="flex-1" value={v} />
                  <span className="w-10 text-right text-xs font-semibold">{v}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col items-center rounded-xl border border-border bg-secondary/30 p-4">
              <QrCode className="h-24 w-24 text-primary" />
              <p className="mt-2 text-center text-[10px] text-muted-foreground">
                Scan to verify (demo QR placeholder)
              </p>
            </div>
            <div className="rounded-xl border border-border bg-secondary/30 p-4 text-center">
              <p className="font-display text-2xl font-bold">{projectsDone}</p>
              <p className="text-[11px] text-muted-foreground">Projects</p>
            </div>
            <div className="rounded-xl border border-border bg-secondary/30 p-4 text-center">
              <p className="font-display text-2xl font-bold">{assessments}</p>
              <p className="text-[11px] text-muted-foreground">Assessments</p>
            </div>
            <div className="rounded-xl border border-border bg-secondary/30 p-4 text-center">
              <p className="font-display text-2xl font-bold">{s.badges.length}</p>
              <p className="text-[11px] text-muted-foreground">Achievements</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border/70 px-6 py-5">
          <p className="text-sm font-semibold">Achievements &amp; certificates</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {s.badges.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No achievements yet — clear a lesson or assessment to earn your first badge.
              </p>
            ) : (
              s.badges.map((b) => (
                <span key={b} className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                  {ACHIEVEMENTS.find((a) => a.id === b)?.name ?? b}
                </span>
              ))
            )}
          </div>

          <p className="mt-5 text-sm font-semibold">Projects</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {projectsDone === 0 ? (
              <p className="text-xs text-muted-foreground">Start a project in the Project Arena to list it here.</p>
            ) : (
              Object.entries(s.projectProgress)
                .filter(([, m]) => m.length > 0)
                .map(([id, m]) => {
                  const p = PROJECTS.find((x) => x.id === id);
                  if (!p) return null;
                  return (
                    <span key={id} className="rounded-lg border border-border bg-secondary/40 px-3 py-1.5 text-xs">
                      {p.title} · {m.length}/{p.milestones.length} milestones
                    </span>
                  );
                })
            )}
          </div>
        </div>
      </Panel>

      {msg ? <p className="text-xs font-semibold text-primary">{msg}</p> : null}

      <div className="flex flex-wrap gap-3">
        <Btn onClick={() => setMsg("Prototype: a PDF export of this passport would download here.")}>
          <Download className="h-4 w-4" /> DOWNLOAD
        </Btn>
        <Btn variant="outline" onClick={() => setMsg("Prototype: a public share link would be copied to your clipboard.")}>
          <Share2 className="h-4 w-4" /> SHARE
        </Btn>
        <LinkBtn to="/app/king" variant="ghost">
          View final transformation
        </LinkBtn>
      </div>
    </div>
  );
}
