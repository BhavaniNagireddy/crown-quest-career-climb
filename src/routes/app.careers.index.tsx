import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, TrendingUp } from "lucide-react";
import { useState } from "react";
import { Chip, LinkBtn, Panel, SectionTitle } from "@/components/royal";
import { CAREERS } from "@/lib/data";

export const Route = createFileRoute("/app/careers/")({
  head: () => ({
    meta: [
      { title: "Career Explorer — Rise to the Crown" },
      { name: "description", content: "Explore software careers with demand, salary bands, required skills and top companies." },
      { property: "og:title", content: "Career Explorer — Rise to the Crown" },
      { property: "og:description", content: "Find the kingdom you want to rule." },
    ],
  }),
  component: CareersPage,
});

const tabs = ["All", "IT", "Core Tech", "Emerging", "Business"] as const;

function CareersPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const list = tab === "All" ? CAREERS : CAREERS.filter((c) => c.category === tab);

  return (
    <div>
      <SectionTitle
        eyebrow="Career Explorer"
        title="EXPLORE THE KINGDOMS"
        subtitle="Every card is a real software career path with demo market data. Open one to see the full brief and claim it as your dream role."
      />
      <div className="mb-5 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Chip key={t} active={tab === t} onClick={() => setTab(t)}>
            {t}
          </Chip>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => (
          <Panel key={c.id} hover className="flex flex-col">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display text-lg font-bold">{c.title}</h2>
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                  c.demand === "Very High"
                    ? "bg-success/20 text-success"
                    : c.demand === "High"
                      ? "bg-primary/20 text-primary"
                      : "bg-accent/25 text-foreground"
                }`}
              >
                {c.demand}
              </span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{c.summary}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {c.skills.slice(0, 4).map((sk) => (
                <span key={sk} className="rounded-md bg-secondary/60 px-2 py-0.5 text-[10px] font-medium">
                  {sk}
                </span>
              ))}
            </div>
            <dl className="mt-4 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Salary</dt>
                <dd className="font-semibold text-primary">{c.salary}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="flex items-center gap-1 text-muted-foreground">
                  <TrendingUp className="h-3 w-3" /> Growth
                </dt>
                <dd className="font-semibold">{c.growth}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="flex items-center gap-1 text-muted-foreground">
                  <Building2 className="h-3 w-3" /> Companies
                </dt>
                <dd className="truncate text-right font-medium">{c.companies.slice(0, 3).join(", ")}</dd>
              </div>
            </dl>
            <Link
              to="/app/careers/$careerId"
              params={{ careerId: c.id }}
              className="mt-4 inline-flex h-9 items-center justify-center rounded-xl bg-primary/15 text-xs font-bold text-primary transition-colors hover:bg-primary/25"
            >
              EXPLORE ROLE
            </Link>
          </Panel>
        ))}
      </div>
      <Panel className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">Already know what you want?</p>
        <LinkBtn to="/app/dream-role">CHOOSE YOUR DREAM ROLE</LinkBtn>
      </Panel>
    </div>
  );
}
