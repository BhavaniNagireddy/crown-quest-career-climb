import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Flame, Pencil, Settings2 } from "lucide-react";
import { useState } from "react";
import { Btn, LinkBtn, Meter, Panel, RankBadge, SectionTitle } from "@/components/royal";
import { ACHIEVEMENTS, CAREERS, RANKS } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/app/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Rise to the Crown" },
      { name: "description", content: "Your education, target role, skills, rank, XP, achievements and preferences." },
      { property: "og:title", content: "Profile — Rise to the Crown" },
      { property: "og:description", content: "Everything about your quest in one place." },
    ],
  }),
  component: ProfilePage,
});

const inputCls = "h-10 w-full rounded-xl border border-input bg-secondary/40 px-3 text-sm outline-none focus:border-primary/60";

function ProfilePage() {
  const { s, set, readiness, rankInfo, applyDemoStage, reset } = useApp();
  const navigate = useNavigate();
  const [edit, setEdit] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const [form, setForm] = useState({
    firstName: s.firstName,
    lastName: s.lastName,
    branch: s.branch || "B.Tech Computer Science",
    gradYear: s.gradYear || "2027",
    dreamIndustry: s.dreamIndustry || "Artificial Intelligence",
    dreamRole: s.dreamRole ?? "",
  });
  const role = CAREERS.find((c) => c.id === s.dreamRole);
  const projects = Object.values(s.projectProgress).filter((m) => m.length > 0).length;

  const save = () => {
    set({ ...form, dreamRole: form.dreamRole || null });
    setEdit(false);
  };

  return (
    <div className="space-y-5">
      <SectionTitle eyebrow="User & Profile Service" title="YOUR PROFILE" />

      <Panel className="p-6">
        <div className="flex flex-wrap items-center gap-5">
          <RankBadge rankName={rankInfo.rank.name} size="lg" />
          <div className="min-w-[220px] flex-1">
            <h2 className="font-display text-2xl font-bold">
              {s.firstName} {s.lastName}
            </h2>
            <p className="text-sm text-muted-foreground">
              {s.branch || "B.Tech Computer Science"} · Class of {s.gradYear || "2027"}
            </p>
            <p className="mt-1 text-sm text-primary">Target role: {role?.title ?? "Not selected"}</p>
          </div>
          <Btn variant="outline" size="sm" onClick={() => setEdit((v) => !v)}>
            <Pencil className="h-3.5 w-3.5" /> Edit Profile
          </Btn>
        </div>

        {edit ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <input className={inputCls} value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="First name" />
            <input className={inputCls} value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Last name" />
            <input className={inputCls} value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} placeholder="Branch / Degree" />
            <input className={inputCls} value={form.gradYear} onChange={(e) => setForm({ ...form, gradYear: e.target.value })} placeholder="Graduation year" />
            <input className={inputCls} value={form.dreamIndustry} onChange={(e) => setForm({ ...form, dreamIndustry: e.target.value })} placeholder="Dream industry" />
            <select className={inputCls} value={form.dreamRole} onChange={(e) => setForm({ ...form, dreamRole: e.target.value })}>
              <option value="">No target role</option>
              {CAREERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
            <div className="sm:col-span-2">
              <Btn size="sm" onClick={save}>
                Save changes
              </Btn>
            </div>
          </div>
        ) : null}
      </Panel>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {[
          { l: "XP", v: `${s.xp}` },
          { l: "Rank", v: rankInfo.rank.name },
          { l: "Projects", v: `${projects}` },
          { l: "Achievements", v: `${s.badges.length}/${ACHIEVEMENTS.length}` },
          { l: "Readiness", v: `${readiness.overall}%` },
        ].map((x) => (
          <Panel key={x.l} className="p-4 text-center">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{x.l}</p>
            <p className="mt-1 font-display text-xl font-bold gold-text">{x.v}</p>
          </Panel>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <p className="text-sm font-semibold">Skills</p>
          <div className="mt-3 space-y-2.5">
            {Object.entries(s.skills).map(([k, v]) => (
              <div key={k} className="flex items-center gap-3 text-sm">
                <span className="w-36 shrink-0 truncate">{k}</span>
                <Meter className="flex-1" value={v} />
                <span className="w-9 text-right text-xs font-semibold">{v}%</span>
              </div>
            ))}
          </div>
        </Panel>
        <div className="space-y-4">
          <Panel>
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Flame className="h-4 w-4 text-warning" /> Learning streak
            </p>
            <p className="mt-1 font-display text-3xl font-bold">{s.streak} days</p>
            <p className="text-xs text-muted-foreground">Complete any quest today to keep it alive.</p>
          </Panel>
          <Panel>
            <p className="text-sm font-semibold">Career preferences</p>
            <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
              <li>Dream industry: <span className="text-foreground">{s.dreamIndustry || "Artificial Intelligence"}</span></li>
              <li>Path chosen: <span className="text-foreground">{s.hasSkills === false ? "Interest discovery (beginner)" : "Skill assessment"}</span></li>
              <li>Interests: <span className="text-foreground">{s.interests.length ? s.interests.join(", ") : "Not set"}</span></li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <LinkBtn to="/app/passport" size="sm">
                View Skill Passport
              </LinkBtn>
              <LinkBtn to="/app/careers" variant="outline" size="sm">
                Change career preferences
              </LinkBtn>
            </div>
          </Panel>
        </div>
      </div>

      <Panel className="p-4">
        <button
          type="button"
          onClick={() => setShowDemo((v) => !v)}
          className="flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-widest text-muted-foreground"
        >
          <span className="flex items-center gap-2">
            <Settings2 className="h-3.5 w-3.5" /> Presenter mode (SIH demo)
          </span>
          <ChevronDown className={`h-4 w-4 transition-transform ${showDemo ? "rotate-180" : ""}`} />
        </button>
        {showDemo ? (
          <div className="mt-4">
            <p className="text-xs text-muted-foreground">
              Jump the demo profile to any stage of the journey so judges can see each state without hours of
              learning. This panel is intentionally tucked away from the normal user experience.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {RANKS.map((r, i) => (
                <Btn key={r.name} size="sm" variant={rankInfo.rank.name === r.name ? "gold" : "outline"} onClick={() => applyDemoStage(i)}>
                  {r.name}
                </Btn>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Btn size="sm" variant="ghost" onClick={() => navigate({ to: "/app/king" })}>
                Open final KING screen
              </Btn>
              <Btn
                size="sm"
                variant="danger"
                onClick={() => {
                  reset();
                  navigate({ to: "/" });
                }}
              >
                Reset demo to zero
              </Btn>
            </div>
          </div>
        ) : null}
      </Panel>
    </div>
  );
}
