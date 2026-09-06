import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { RANKS } from "@/lib/data";

export function Panel({
  children,
  className,
  hover,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div className={cn("glass rounded-2xl p-5", hover && "hover-lift", className)}>{children}</div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-6", className)}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary/80">{eyebrow}</p>
      ) : null}
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{title}</h1>
      {subtitle ? <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}

type BtnProps = {
  children: ReactNode;
  className?: string;
  variant?: "gold" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants: Record<string, string> = {
  gold: "bg-gradient-to-b from-[oklch(0.9_0.11_88)] to-[oklch(0.76_0.15_78)] text-primary-foreground shadow-[0_10px_30px_-12px_oklch(0.8_0.14_84/0.8)] hover:brightness-110",
  outline: "gold-border bg-transparent text-foreground hover:bg-primary/10",
  ghost: "bg-secondary/60 text-foreground hover:bg-secondary",
  danger: "bg-destructive text-destructive-foreground hover:brightness-110",
};

const sizes: Record<string, string> = {
  sm: "h-9 px-3 text-xs",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base py-3.5",
};

export function Btn({ children, className, variant = "gold", size = "md", ...rest }: BtnProps) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} type={rest.type ?? "button"} {...rest}>
      {children}
    </button>
  );
}

export function LinkBtn({
  to,
  children,
  className,
  variant = "gold",
  size = "md",
  params,
  search,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  variant?: "gold" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  params?: Record<string, string>;
  search?: Record<string, unknown>;
}) {
  return (
    <Link
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      to={to as any}
      params={params as never}
      search={search as never}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
    </Link>
  );
}

export function Meter({
  value,
  label,
  right,
  color,
  className,
}: {
  value: number;
  label?: string;
  right?: string;
  color?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {(label || right) && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">{label}</span>
          <span className="font-semibold text-foreground">{right}</span>
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary/70">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${Math.max(0, Math.min(100, value))}%`,
            background: color ?? "linear-gradient(90deg, oklch(0.7 0.14 84), oklch(0.9 0.1 90))",
          }}
        />
      </div>
    </div>
  );
}

export function RankBadge({ rankName, size = "md" }: { rankName: string; size?: "sm" | "md" | "lg" }) {
  const rank = RANKS.find((r) => r.name === rankName) ?? RANKS[0]!;
  const dims = size === "lg" ? "h-16 w-16 text-sm" : size === "sm" ? "h-8 w-8 text-[9px]" : "h-11 w-11 text-[10px]";
  return (
    <div
      className={cn("flex shrink-0 items-center justify-center rounded-xl font-display font-bold", dims)}
      style={{
        background: `linear-gradient(150deg, ${rank.color}33, ${rank.color}0d)`,
        border: `1px solid ${rank.color}66`,
        color: rank.color,
      }}
    >
      {rank.name.slice(0, size === "sm" ? 2 : 3)}
    </div>
  );
}

export function Chip({
  children,
  active,
  onClick,
  className,
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
        active
          ? "border-primary/70 bg-primary/20 text-primary"
          : "border-border bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:text-foreground",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <Panel className="p-4">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold gold-text">{value}</p>
      {hint ? <p className="mt-0.5 text-[11px] text-muted-foreground">{hint}</p> : null}
    </Panel>
  );
}

export function AIBubble({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-accent/40 bg-accent/10 p-4 text-sm leading-relaxed">
      <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-accent-foreground/70">
        AI Insight · simulated
      </p>
      {children}
    </div>
  );
}
