import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Crown, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { Btn, Panel } from "@/components/royal";
import { useApp } from "@/lib/state";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Rise to the Crown" },
      { name: "description", content: "Sign in to continue your career quest and keep your XP, rank and roadmap." },
      { property: "og:title", content: "Login — Rise to the Crown" },
      { property: "og:description", content: "Continue your quest from Slave to King." },
    ],
  }),
  component: LoginPage,
});

export function AuthField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border border-input bg-secondary/40 px-3.5 text-sm outline-none transition-colors focus:border-primary/60"
      />
    </label>
  );
}

export function SocialRow() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {[
        { icon: Mail, label: "Google" },
        { icon: Github, label: "GitHub" },
        { icon: Linkedin, label: "LinkedIn" },
      ].map((p) => (
        <div
          key={p.label}
          className="flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-secondary/40 text-xs font-semibold text-muted-foreground"
        >
          <p.icon className="h-4 w-4" />
          <span className="hidden sm:inline">{p.label}</span>
        </div>
      ))}
    </div>
  );
}

function LoginPage() {
  const { set } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("nandini@student.edu");
  const [password, setPassword] = useState("demo1234");
  const [error, setError] = useState("");

  const submit = () => {
    if (!email.trim() || !password.trim()) {
      setError("Enter your email/phone and password to continue.");
      return;
    }
    set({ authed: true, email });
    navigate({ to: "/onboarding" });
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2.5">
          <Crown className="h-7 w-7 text-primary" />
          <span className="font-display text-lg font-bold gold-text">RISE TO THE CROWN</span>
        </Link>
        <Panel className="p-6">
          <h1 className="font-display text-2xl font-bold">Welcome back, adventurer</h1>
          <p className="mt-1 text-sm text-muted-foreground">Continue your journey to the throne.</p>

          <div className="mt-6 space-y-4">
            <AuthField label="Email / Phone" value={email} onChange={setEmail} placeholder="you@college.edu" />
            <AuthField label="Password" type="password" value={password} onChange={setPassword} />
            {error ? <p className="text-xs font-semibold text-destructive">{error}</p> : null}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setError("Demo prototype: password reset is simulated. Use any password.")}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <Btn className="w-full" size="lg" onClick={submit}>
              LOGIN
            </Btn>
          </div>

          <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-widest text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or continue with <span className="h-px flex-1 bg-border" />
          </div>
          <SocialRow />
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Social sign-in is simulated in this prototype.
          </p>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link to="/signup" className="font-semibold text-primary hover:underline">
              Create an account
            </Link>
          </p>
        </Panel>
      </div>
    </div>
  );
}
