import { createFileRoute } from "@tanstack/react-router";
import { Crown, Send, Sparkles } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Btn, Panel, SectionTitle } from "@/components/royal";
import { CAREERS, ROADMAP_STAGES } from "@/lib/data";
import { useApp, type AppState } from "@/lib/state";

export const Route = createFileRoute("/app/coach")({
  head: () => ({
    meta: [
      { title: "AI Career Coach — Rise to the Crown" },
      { name: "description", content: "Ask what to learn next, why your readiness is low, or which project to build." },
      { property: "og:title", content: "AI Career Coach — Rise to the Crown" },
      { property: "og:description", content: "Guidance grounded in your own profile and progress." },
    ],
  }),
  component: CoachPage,
});

const suggestions = [
  "What should I learn next?",
  "How can I become an AI Engineer?",
  "What skills am I missing?",
  "Why is my readiness score low?",
  "What project should I build?",
];

function answerFor(question: string, s: AppState, readinessOverall: number, rankName: string) {
  const q = question.toLowerCase();
  const role = CAREERS.find((c) => c.id === s.dreamRole);
  const sorted = Object.entries(s.skills).sort((a, b) => a[1] - b[1]);
  const weakest = sorted[0]?.[0] ?? "Database";
  const strongest = [...sorted].reverse()[0]?.[0] ?? "Python";
  const stage = ROADMAP_STAGES.find((st) => st.id === s.roadmapStage) ?? ROADMAP_STAGES[0]!;

  if (q.includes("learn next") || q.includes("what should i learn")) {
    return `You are at stage ${stage.id} — ${stage.title}. The highest-leverage move right now is ${weakest} (currently ${s.skills[weakest] ?? 0}%). Finish the ${weakest} quest in the Learning Arena, then clear the AI assessment at 70%+ to convert it into XP and rank progress.`;
  }
  if (q.includes("ai engineer") || q.includes("become")) {
    const target = role ?? CAREERS[0]!;
    const gaps = target.skills.filter((sk) => (s.skills[sk] ?? 0) < 60);
    return `For ${target.title}: the market pays ${target.salary} with ${target.demand.toLowerCase()} demand. You already hold ground in ${strongest}. Remaining gaps: ${gaps.join(", ") || "none — you meet the entry bar"}. Plan: fundamentals → core skills → one flagship project (AI Chatbot) → mock interviews → apply. Estimated ${Math.max(8, gaps.length * 4 + 6)} weeks at your current pace.`;
  }
  if (q.includes("missing") || q.includes("gap")) {
    const gaps = sorted.filter(([, v]) => v < 60).map(([k, v]) => `${k} (${v}%)`);
    return `Skill-gap detection returns: ${gaps.length ? gaps.join(", ") : "no critical gaps — you are above the 60% bar everywhere"}. Priority order is weakest-first, because your job match score is dragged down by the lowest required skill, not the average.`;
  }
  if (q.includes("readiness") || q.includes("score low")) {
    return `Your readiness is ${readinessOverall}%. It is computed as skills 30%, projects 20%, assessments 20%, resume 15%, interview 15%. The cheapest points available to you: complete a mock interview (+~10) and finish one project's milestones (+~12). Open Job Readiness to act on these directly.`;
  }
  if (q.includes("project")) {
    return `Build the AI Chatbot if you are targeting ${role?.title ?? "AI Engineer"} — it forces you to combine Python, an LLM API, and a frontend, which is exactly what interviewers probe. Start with the prompt engine milestone; it produces a demoable result in the first week.`;
  }
  if (q.includes("rank") || q.includes("king")) {
    return `You are ${rankName} with ${s.xp} XP. Ranks are earned, not granted: lessons (+60), assessments (+150), project milestones (+~120) and readiness actions all contribute. Keep the streak alive — consistency is what carries most learners from WARRIOR to KNIGHT.`;
  }
  return `Here is what I see in your profile: rank ${rankName}, ${s.xp} XP, readiness ${readinessOverall}%, strongest skill ${strongest}, weakest ${weakest}. If you do one thing today, make it the ${weakest} quest — it unblocks your roadmap stage "${stage.title}" and lifts several job match scores at once.`;
}

function CoachPage() {
  const { s, readiness, rankInfo } = useApp();
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    {
      role: "ai",
      text: `Greetings, ${s.firstName}. I'm your AI Career Coach. I can see your assessment results, skill gaps, roadmap and progress. Ask me anything — or tap a suggestion below.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const context = useMemo(
    () => ({ readiness: readiness.overall, rank: rankInfo.rank.name }),
    [readiness.overall, rankInfo.rank.name],
  );

  const ask = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setThinking(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", text: answerFor(text, s, context.readiness, context.rank) }]);
      setThinking(false);
    }, 700);
  };

  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow="AI & Intelligence Layer"
        title="AI CAREER COACH"
        subtitle="Responses are simulated for this prototype but generated from your real in-app profile, gaps and progress."
      />

      <Panel className="flex h-[520px] flex-col p-0">
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
              {m.role === "ai" ? (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20">
                  <Crown className="h-4 w-4 text-primary" />
                </span>
              ) : null}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-primary/20 text-foreground"
                    : "border border-border bg-secondary/40 text-foreground"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {thinking ? (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-primary" /> Coach is analysing your profile…
            </div>
          ) : null}
        </div>

        <div className="border-t border-border p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => ask(q)}
                className="rounded-full border border-border bg-secondary/40 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                {q}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") ask(input);
              }}
              placeholder="Ask your coach anything…"
              className="h-11 flex-1 rounded-xl border border-input bg-secondary/40 px-4 text-sm outline-none focus:border-primary/60"
            />
            <Btn onClick={() => ask(input)}>
              <Send className="h-4 w-4" />
            </Btn>
          </div>
        </div>
      </Panel>
    </div>
  );
}
