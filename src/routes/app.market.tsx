import { createFileRoute } from "@tanstack/react-router";
import { Info, TrendingUp } from "lucide-react";
import { AIBubble, LinkBtn, Panel, SectionTitle } from "@/components/royal";
import { MARKET } from "@/lib/data";

export const Route = createFileRoute("/app/market")({
  head: () => ({
    meta: [
      { title: "Market Pulse — Rise to the Crown" },
      { name: "description", content: "Role demand, salary bands, growth and openings — demo market data driving recommendations." },
      { property: "og:title", content: "Market Pulse — Rise to the Crown" },
      { property: "og:description", content: "See where the hiring demand actually is." },
    ],
  }),
  component: MarketPage,
});

const badge = (d: string) =>
  d === "Very High" ? "bg-success/20 text-success" : d === "High" ? "bg-primary/20 text-primary" : "bg-accent/25";

function MarketPage() {
  return (
    <div className="space-y-5">
      <SectionTitle
        eyebrow="Job Market Engine"
        title="MARKET PULSE"
        subtitle="How industry demand shapes your recommendations, roadmap priority and job matches."
      />

      <Panel className="flex items-start gap-3 border-accent/40 bg-accent/10 text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <p>
          Prototype notice: these are realistic <b>demo values</b>. No live market API is connected in this prototype —
          the Job Market Engine is shown as an integration point in the System Architecture.
        </p>
      </Panel>

      <Panel className="overflow-x-auto p-0">
        <table className="w-full min-w-[680px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Demand</th>
              <th className="px-5 py-3">Average Salary</th>
              <th className="px-5 py-3">Growth</th>
              <th className="px-5 py-3">Openings</th>
              <th className="px-5 py-3">Top Companies</th>
            </tr>
          </thead>
          <tbody>
            {MARKET.map((m) => (
              <tr key={m.role} className="border-b border-border/50 last:border-0 hover:bg-secondary/30">
                <td className="px-5 py-3.5 font-semibold">{m.role}</td>
                <td className="px-5 py-3.5">
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${badge(m.demand)}`}>{m.demand}</span>
                </td>
                <td className="px-5 py-3.5 font-semibold text-primary">{m.salary}</td>
                <td className="px-5 py-3.5">
                  <span className="flex items-center gap-1 text-success">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {m.growth}
                  </span>
                </td>
                <td className="px-5 py-3.5">{m.openings}</td>
                <td className="px-5 py-3.5 text-muted-foreground">{m.companies}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      <div className="grid gap-4 sm:grid-cols-3">
        {MARKET.slice(0, 3).map((m) => (
          <Panel key={m.role} hover>
            <p className="text-sm font-bold">{m.role}</p>
            <p className="mt-1 font-display text-2xl font-bold gold-text">{m.growth}</p>
            <p className="text-xs text-muted-foreground">year-on-year demand growth</p>
          </Panel>
        ))}
      </div>

      <AIBubble>
        Demand data feeds the Career Engine: roles with very high demand and a small gap to your current skills are
        promoted in your recommendations and job feed.
      </AIBubble>

      <div className="flex flex-wrap gap-3">
        <LinkBtn to="/app/careers">Explore these careers</LinkBtn>
        <LinkBtn to="/app/jobs" variant="outline">
          See matched jobs
        </LinkBtn>
      </div>
    </div>
  );
}
