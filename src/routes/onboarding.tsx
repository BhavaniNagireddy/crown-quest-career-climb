import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Crown, Rocket, Sparkles } from "lucide-react";
import { useState } from "react";
import { Btn, Chip, Panel } from "@/components/royal";
import { ALL_SKILLS, CAREERS, INTERESTS } from "@/lib/data";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Onboarding — Rise to the Crown" },
      {
        name: "description",
        content: "Tell us your branch, dream role and current skills so the AI can build your personalised path.",
      },
      { property: "og:title", content: "Onboarding — Rise to the Crown" },
      { property: "og:description", content: "Set up your profile and choose your path." },
    ],
  }),
  component: Onboarding,
});

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputCls =
  "h-11 w-full rounded-xl border border-input bg-secondary/40 px-3.5 text-sm outline-none focus:border-primary/60";

function Onboarding() {
  const { s, set } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    firstName: s.firstName,
    lastName: s.lastName,
    branch: s.branch || "B.Tech Computer Science",
    gradYear: s.gradYear || "2027",
    skillLevel: s.skillLevel || "Beginner",
    dreamIndustry: s.dreamIndustry || "Artificial Intelligence",
    dreamRole: s.dreamRole || "",
  });
  const [skills, setSkills] = useState<string[]>(s.existingSkills);
  const [interests, setInterests] = useState<string[]>(s.interests);

  const toggle = (list: string[], setList: (v: string[]) => void, v: string) =>
    setList(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const choosePath = (has: boolean) => {
    set({
      ...form,
      authed: true,
      existingSkills: skills,
      interests,
      hasSkills: has,
      dreamRole: form.dreamRole || null,
    });
    navigate({ to: has ? "/app/assessment" : "/app/interests" });
  };

  return (
    <div className="mx-auto min-h-screen w-full max-w-3xl px-4 py-10">
      <div className="mb-6 flex items-center gap-2.5">
        <Crown className="h-6 w-6 text-primary" />
        <span className="font-display text-sm font-bold gold-text">RISE TO THE CROWN</span>
      </div>

      <div className="mb-6 flex gap-2">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className={`h-1.5 flex-1 rounded-full ${n <= step ? "bg-primary" : "bg-secondary"}`}
          />
        ))}
      </div>

      {step === 1 && (
        <Panel className="p-6">
          <h1 className="font-display text-2xl font-bold">Who are you, traveller?</h1>
          <p className="mt-1 text-sm text-muted-foreground">Step 1 of 3 · Basic details</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="First Name">
              <input
                className={inputCls}
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              />
            </Field>
            <Field label="Last Name">
              <input
                className={inputCls}
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              />
            </Field>
            <Field label="Branch / Degree">
              <input
                className={inputCls}
                value={form.branch}
                onChange={(e) => setForm({ ...form, branch: e.target.value })}
              />
            </Field>
            <Field label="Graduation Year">
              <select
                className={inputCls}
                value={form.gradYear}
                onChange={(e) => setForm({ ...form, gradYear: e.target.value })}
              >
                {["2026", "2027", "2028", "2029"].map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Current Skill Level">
              <select
                className={inputCls}
                value={form.skillLevel}
                onChange={(e) => setForm({ ...form, skillLevel: e.target.value })}
              >
                {["Absolute Beginner", "Beginner", "Intermediate", "Advanced"].map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Dream Industry">
              <select
                className={inputCls}
                value={form.dreamIndustry}
                onChange={(e) => setForm({ ...form, dreamIndustry: e.target.value })}
              >
                {["Artificial Intelligence", "Product / SaaS", "Cloud & DevOps", "Cybersecurity", "Consulting"].map(
                  (y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ),
                )}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field label="Dream Role (optional — you can choose later)">
                <select
                  className={inputCls}
                  value={form.dreamRole}
                  onChange={(e) => setForm({ ...form, dreamRole: e.target.value })}
                >
                  <option value="">Not sure yet</option>
                  {CAREERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <Btn onClick={() => setStep(2)}>Continue</Btn>
          </div>
        </Panel>
      )}

      {step === 2 && (
        <Panel className="p-6">
          <h1 className="font-display text-2xl font-bold">What's already in your armoury?</h1>
          <p className="mt-1 text-sm text-muted-foreground">Step 2 of 3 · Existing skills &amp; interests</p>

          <p className="mt-6 text-sm font-semibold">Existing skills</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {ALL_SKILLS.map((sk) => (
              <Chip key={sk} active={skills.includes(sk)} onClick={() => toggle(skills, setSkills, sk)}>
                {sk}
              </Chip>
            ))}
          </div>

          <p className="mt-6 text-sm font-semibold">Areas of interest</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {INTERESTS.map((i) => (
              <Chip key={i.id} active={interests.includes(i.id)} onClick={() => toggle(interests, setInterests, i.id)}>
                {i.label}
              </Chip>
            ))}
          </div>

          <div className="mt-7 flex justify-between">
            <Btn variant="ghost" onClick={() => setStep(1)}>
              Back
            </Btn>
            <Btn onClick={() => setStep(3)}>Continue</Btn>
          </div>
        </Panel>
      )}

      {step === 3 && (
        <Panel className="p-6">
          <h1 className="font-display text-2xl font-bold">Do you already have skills?</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Step 3 of 3 · This decides how the AI starts working for you.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => choosePath(true)}
              className="glass hover-lift rounded-2xl p-6 text-left"
            >
              <Sparkles className="h-7 w-7 text-primary" />
              <p className="mt-3 font-display text-lg font-bold">I HAVE SKILLS</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                We run an <b>AI Skill Assessment</b> to measure what you know, then compute your skill gap against
                your dream role.
              </p>
              <p className="mt-3 text-xs font-semibold text-primary">→ AI Skill Assessment</p>
            </button>
            <button
              type="button"
              onClick={() => choosePath(false)}
              className="glass hover-lift rounded-2xl p-6 text-left"
            >
              <Rocket className="h-7 w-7 text-primary" />
              <p className="mt-3 font-display text-lg font-bold">I'M JUST STARTING</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                We run <b>Interest Discovery</b> instead, match you to career domains, and build a beginner-safe
                roadmap.
              </p>
              <p className="mt-3 text-xs font-semibold text-primary">→ Interest Discovery</p>
            </button>
          </div>

          <div className="mt-7">
            <Btn variant="ghost" onClick={() => setStep(2)}>
              Back
            </Btn>
          </div>
        </Panel>
      )}
    </div>
  );
}
