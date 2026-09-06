import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ACHIEVEMENTS, CAREERS, PROJECTS, RANKS, rankForXp } from "./data";

export type TestResult = {
  id: string;
  title: string;
  score: number;
  correct: number;
  incorrect: number;
  weakAreas: string[];
  passed: boolean;
  attempt: number;
};

export type AppState = {
  authed: boolean;
  firstName: string;
  lastName: string;
  email: string;
  branch: string;
  gradYear: string;
  skillLevel: string;
  dreamIndustry: string;
  existingSkills: string[];
  interests: string[];
  hasSkills: boolean | null;
  dreamRole: string | null;
  assessmentScore: number | null;
  skills: Record<string, number>;
  xp: number;
  coins: number;
  streak: number;
  completedLessons: string[];
  completedCourses: string[];
  badges: string[];
  projectProgress: Record<string, number[]>;
  lastTest: TestResult | null;
  pendingReward: { xp: number; coins: number; badge: string | null; label: string } | null;
  mockInterviews: number;
  resumeBuilt: boolean;
  roadmapStage: number;
  failedOnce: boolean;
  crowned: boolean;
};

const DEFAULT_SKILLS: Record<string, number> = {
  Python: 0,
  DSA: 0,
  "Web Development": 0,
  Database: 0,
  Cloud: 0,
  "Machine Learning": 0,
  "Deep Learning": 0,
  GenAI: 0,
  Communication: 0,
};

const initial: AppState = {
  authed: false,
  firstName: "Nandini",
  lastName: "Sharma",
  email: "nandini@student.edu",
  branch: "",
  gradYear: "",
  skillLevel: "",
  dreamIndustry: "",
  existingSkills: [],
  interests: [],
  hasSkills: null,
  dreamRole: null,
  assessmentScore: null,
  skills: { ...DEFAULT_SKILLS },
  xp: 0,
  coins: 0,
  streak: 1,
  completedLessons: [],
  completedCourses: [],
  badges: [],
  projectProgress: {},
  lastTest: null,
  pendingReward: null,
  mockInterviews: 0,
  resumeBuilt: false,
  roadmapStage: 1,
  failedOnce: false,
  crowned: false,
};

const KEY = "rttc-state-v1";

type Ctx = {
  s: AppState;
  set: (patch: Partial<AppState>) => void;
  addXp: (amount: number, coins?: number) => void;
  boostSkill: (skill: string, amount: number) => void;
  unlockBadge: (id: string) => void;
  reset: () => void;
  applyDemoStage: (rankIndex: number) => void;
  readiness: ReturnType<typeof computeReadiness>;
  rankInfo: ReturnType<typeof rankForXp>;
  hydrated: boolean;
};

export function computeReadiness(s: AppState) {
  const skillVals = Object.values(s.skills);
  const skills = Math.round(skillVals.reduce((a, b) => a + b, 0) / Math.max(skillVals.length, 1));
  const totalMilestones = PROJECTS.reduce((a, p) => a + p.milestones.length, 0);
  const doneMilestones = Object.values(s.projectProgress).reduce((a, m) => a + m.length, 0);
  const projects = Math.min(100, Math.round((doneMilestones / Math.max(totalMilestones * 0.4, 1)) * 100));
  const assessments = s.assessmentScore != null || s.lastTest ? Math.min(100, Math.round(((s.assessmentScore ?? 0) + (s.lastTest?.score ?? 0)) / (s.assessmentScore != null && s.lastTest ? 2 : 1))) : 0;
  const resume = s.resumeBuilt ? 88 : Math.min(70, skills);
  const interview = Math.min(100, s.mockInterviews * 35 + (s.lastTest?.passed ? 25 : 0));
  const overall = Math.round(skills * 0.3 + projects * 0.2 + assessments * 0.2 + resume * 0.15 + interview * 0.15);
  return { skills, projects, assessments, resume, interview, overall };
}

const AppCtx = createContext<Ctx | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<AppState>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setS({ ...initial, ...JSON.parse(raw) });
    } catch {
      /* demo prototype: ignore corrupt local state */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      /* storage unavailable — prototype still works in memory */
    }
  }, [s, hydrated]);

  const set = useCallback((patch: Partial<AppState>) => setS((p) => ({ ...p, ...patch })), []);

  const addXp = useCallback((amount: number, coins = 0) => {
    setS((p) => ({ ...p, xp: p.xp + amount, coins: p.coins + coins }));
  }, []);

  const boostSkill = useCallback((skill: string, amount: number) => {
    setS((p) => ({ ...p, skills: { ...p.skills, [skill]: Math.min(100, (p.skills[skill] ?? 0) + amount) } }));
  }, []);

  const unlockBadge = useCallback((id: string) => {
    setS((p) => (p.badges.includes(id) ? p : { ...p, badges: [...p.badges, id] }));
  }, []);

  const reset = useCallback(() => setS(initial), []);

  const applyDemoStage = useCallback((rankIndex: number) => {
    const rank = RANKS[Math.max(0, Math.min(RANKS.length - 1, rankIndex))]!;
    const factor = rankIndex / (RANKS.length - 1);
    const pct = (base: number) => Math.min(100, Math.round(base * factor));
    const projectProgress: Record<string, number[]> = {};
    PROJECTS.slice(0, Math.round(factor * 5)).forEach((p) => {
      projectProgress[p.id] = p.milestones.map((_, i) => i);
    });
    setS((p) => ({
      ...p,
      authed: true,
      hasSkills: p.hasSkills ?? true,
      dreamRole: p.dreamRole ?? CAREERS[0]!.id,
      branch: p.branch || "B.Tech Computer Science",
      gradYear: p.gradYear || "2027",
      dreamIndustry: p.dreamIndustry || "Artificial Intelligence",
      xp: rank.xp + (rankIndex === RANKS.length - 1 ? 3500 : 120),
      coins: Math.round(factor * 2400),
      streak: 3 + Math.round(factor * 18),
      assessmentScore: rankIndex === 0 ? 40 : Math.min(95, 55 + rankIndex * 8),
      skills: {
        Python: pct(96),
        DSA: pct(84),
        "Web Development": pct(78),
        Database: pct(74),
        Cloud: pct(70),
        "Machine Learning": pct(88),
        "Deep Learning": pct(82),
        GenAI: pct(80),
        Communication: pct(86),
      },
      completedLessons: ["intro", "variables", "data-types", "conditions", "loops", "functions"].slice(
        0,
        Math.round(factor * 6),
      ),
      completedCourses: factor >= 0.8 ? ["python-basics"] : [],
      badges: ACHIEVEMENTS.slice(0, Math.round(factor * ACHIEVEMENTS.length)).map((a) => a.id),
      projectProgress,
      mockInterviews: Math.round(factor * 3),
      resumeBuilt: factor >= 0.6,
      roadmapStage: Math.max(1, Math.round(factor * 7)),
      crowned: rankIndex === RANKS.length - 1,
      lastTest:
        rankIndex === 0
          ? null
          : {
              id: "python-basics",
              title: "Python Basics Assessment",
              score: Math.min(96, 60 + rankIndex * 7),
              correct: Math.min(10, 6 + rankIndex),
              incorrect: Math.max(0, 4 - rankIndex),
              weakAreas: rankIndex > 3 ? [] : ["Functions", "Exception Handling"],
              passed: true,
              attempt: 1,
            },
    }));
  }, []);

  const readiness = useMemo(() => computeReadiness(s), [s]);
  const rankInfo = useMemo(() => rankForXp(s.xp), [s.xp]);

  const value = useMemo(
    () => ({ s, set, addXp, boostSkill, unlockBadge, reset, applyDemoStage, readiness, rankInfo, hydrated }),
    [s, set, addXp, boostSkill, unlockBadge, reset, applyDemoStage, readiness, rankInfo, hydrated],
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp must be used inside AppStateProvider");
  return ctx;
}

export function jobMatch(base: number, skills: Record<string, number>, jobSkills: string[]) {
  const avg =
    jobSkills.reduce((a, sk) => a + (skills[sk] ?? skills["Python"] ?? 0), 0) / Math.max(jobSkills.length, 1);
  return Math.max(28, Math.min(99, Math.round(base * 0.45 + avg * 0.55)));
}
