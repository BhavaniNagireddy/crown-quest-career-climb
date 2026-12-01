import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Crown } from "lucide-react";
import { useState } from "react";
import { Btn, Panel } from "@/components/royal";
import { useApp } from "@/lib/state";
import { AuthField, SocialRow } from "./login";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create Account — Rise to the Crown" },
      {
        name: "description",
        content: "Create your free account and begin the quest from Slave to King with AI-guided career readiness.",
      },
      { property: "og:title", content: "Create Account — Rise to the Crown" },
      { property: "og:description", content: "Begin your quest — assessment, roadmap, quests and job matching." },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  const { set } = useApp();
  const navigate = useNavigate();
  const [f, setF] = useState({
    firstName: "Nandini",
    lastName: "Sharma",
    email: "nandini@student.edu",
    password: "demo1234",
    confirm: "demo1234",
  });
  const [error, setError] = useState("");

  const upd = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: v }));

  const submit = () => {
    if (!f.firstName || !f.lastName || !f.email || !f.password) {
      setError("Please fill every field to create your account.");
      return;
    }
    if (f.password !== f.confirm) {
      setError("Passwords do not match.");
      return;
    }
    set({ authed: true, firstName: f.firstName, lastName: f.lastName, email: f.email });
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
          <h1 className="font-display text-2xl font-bold">Begin your quest</h1>
          <p className="mt-1 text-sm text-muted-foreground">Every king started at level one.</p>

          <div className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <AuthField label="First Name" value={f.firstName} onChange={upd("firstName")} />
              <AuthField label="Last Name" value={f.lastName} onChange={upd("lastName")} />
            </div>
            <AuthField label="Email" type="email" value={f.email} onChange={upd("email")} />
            <AuthField label="Password" type="password" value={f.password} onChange={upd("password")} />
            <AuthField label="Confirm Password" type="password" value={f.confirm} onChange={upd("confirm")} />
            {error ? <p className="text-xs font-semibold text-destructive">{error}</p> : null}
            <Btn className="w-full" size="lg" onClick={submit}>
              CREATE ACCOUNT
            </Btn>
          </div>

          <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-widest text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or sign up with <span className="h-px flex-1 bg-border" />
          </div>
          <SocialRow />

          <p className="mt-5 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Login
            </Link>
          </p>
        </Panel>
      </div>
    </div>
  );
}
