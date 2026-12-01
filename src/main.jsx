import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight, Award, Bot, CheckCircle2, ChevronLeft, Crown, Flame,
  GraduationCap, Headphones, Lock, Mic, MicOff, Play, RotateCcw,
  Sparkles, Target, Trophy, Volume2, Zap
} from "lucide-react";
import "./styles.css";

const ranks = [
  { name: "SLAVE", sub: "Start", min: 0 },
  { name: "APPRENTICE", sub: "Learn Basics", min: 100 },
  { name: "WARRIOR", sub: "Build Skills", min: 250 },
  { name: "KNIGHT", sub: "Advanced Mastery", min: 500 },
  { name: "MASTER", sub: "Projects & Confidence", min: 800 },
  { name: "KING", sub: "Job Ready & Impact", min: 1200 }
];

const questions = [
  {
    id: 1,
    text: "What is the purpose of a variable in programming?",
    keywords: ["store", "data", "value", "information", "memory", "hold"],
    points: 60
  },
  {
    id: 2,
    text: "What does an if statement help a program do?",
    keywords: ["condition", "decision", "check", "choose", "branch", "true", "false"],
    points: 60
  },
  {
    id: 3,
    text: "What is a function used for?",
    keywords: ["reuse", "code", "task", "block", "execute", "perform"],
    points: 80
  }
];

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-IN";
  u.rate = 0.95;
  u.pitch = 1;
  window.speechSynthesis.speak(u);
}

function getRank(xp) {
  let current = ranks[0];
  for (const rank of ranks) if (xp >= rank.min) current = rank;
  return current;
}

function scoreAnswer(answer, keywords) {
  const normalized = answer.toLowerCase();
  const hits = keywords.filter(k => normalized.includes(k));
  return Math.min(100, Math.round((hits.length / Math.max(3, keywords.length)) * 100));
}

function App() {
  const [step, setStep] = useState("welcome");
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");
  const [xp, setXp] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState("");
  const recognitionRef = useRef(null);

  const currentRank = useMemo(() => getRank(xp), [xp]);
  const nextRank = ranks.find(r => r.min > xp);
  const progress = nextRank
    ? Math.min(100, Math.round(((xp - currentRank.min) / (nextRank.min - currentRank.min)) * 100))
    : 100;

  useEffect(() => {
    if (step === "goal") speak("Welcome to Rise to the Crown. Tell me your dream career.");
    if (step === "level") speak("Great choice. Tell me your current level: beginner, intermediate, or advanced.");
    if (step === "assessment") speak(`Quest ${qIndex + 1}. ${questions[qIndex].text}`);
    if (step === "quest") speak("Your first career quest is ready. Complete the task and earn Crown XP.");
  }, [step, qIndex]);

  function startListening(onResult) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Voice input is not supported in this browser. Use Chrome or Edge on desktop.");
      return;
    }
    setError("");
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognitionRef.current = recognition;
    setListening(true);
    recognition.onresult = (event) => {
      let finalText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) finalText += event.results[i][0].transcript;
      }
      if (finalText) {
        setTranscript(finalText);
        onResult(finalText);
      } else {
        setTranscript(event.results[0]?.[0]?.transcript || "");
      }
    };
    recognition.onerror = (e) => {
      setListening(false);
      if (e.error !== "no-speech") setError("I couldn't hear that. Please try again.");
    };
    recognition.onend = () => setListening(false);
    recognition.start();
  }

  function stopListening() {
    recognitionRef.current?.stop();
    setListening(false);
  }

  function handleGoal(text) {
    const clean = text.trim();
    if (!clean) return;
    setGoal(clean);
    setTranscript(clean);
    setStep("level");
  }

  function handleLevel(text) {
    const clean = text.trim();
    if (!clean) return;
    setLevel(clean);
    setTranscript(clean);
    setStep("assessment");
    setQIndex(0);
  }

  function submitAnswer(text = answer) {
    const clean = text.trim();
    if (!clean) {
      setError("Please answer by voice or type a short answer.");
      return;
    }
    const q = questions[qIndex];
    const score = scoreAnswer(clean, q.keywords);
    const earned = Math.max(20, Math.round(q.points * score / 100));
    setXp(v => v + earned);
    setFeedback({ score, earned, answer: clean, strong: score >= 55 });
    speak(score >= 55
      ? `Good answer. You earned ${earned} Crown XP.`
      : `Good attempt. You earned ${earned} Crown XP. Keep learning and try again.`);
  }

  function nextQuestion() {
    if (qIndex < questions.length - 1) {
      setAnswer("");
      setTranscript("");
      setFeedback(null);
      setQIndex(v => v + 1);
    } else {
      setFeedback(null);
      setStep("quest");
    }
  }

  function reset() {
    setStep("welcome");
    setGoal("");
    setLevel("");
    setXp(0);
    setQIndex(0);
    setAnswer("");
    setFeedback(null);
    setTranscript("");
    setError("");
  }

  const voiceButton = (label, onVoice) => (
    <button
      className={`voice-btn ${listening ? "listening" : ""}`}
      onClick={() => listening ? stopListening() : startListening(onVoice)}
    >
      {listening ? <MicOff size={28} /> : <Mic size={28} />}
      <span>{listening ? "Listening..." : label}</span>
      {listening && <span className="pulse-dot" />}
    </button>
  );

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand" onClick={reset}>
          <div className="brand-mark"><Crown size={22} /></div>
          <div>
            <div className="brand-title">RISE TO THE CROWN</div>
            <div className="brand-sub">VOICE QUEST • INDIA</div>
          </div>
        </div>
        <div className="top-stats">
          <div className="stat"><Zap size={16} /> {xp} XP</div>
          <div className="rank-pill">{currentRank.name}</div>
        </div>
      </header>

      <main className="shell">
        <div className="india-badge"><span>🇮🇳</span> Built for India • Voice-first career guidance</div>

        {step === "welcome" && (
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><Sparkles size={16} /> SMART CAREER QUEST</div>
              <h1>Your voice.<br /><span>Your skills.</span><br />Your crown.</h1>
              <p>
                A voice-first career companion that turns your dream role into
                a personalised skill quest — from your first answer to your next opportunity.
              </p>
              <button className="primary-btn" onClick={() => setStep("goal")}>
                <Mic size={20} /> Begin with your voice <ArrowRight size={20} />
              </button>
              <div className="trust-row">
                <span><CheckCircle2 size={16} /> No typing required</span>
                <span><CheckCircle2 size={16} /> English + Indian voice input</span>
              </div>
            </div>
            <div className="crown-card">
              <div className="orb"><Crown size={76} /></div>
              <div className="card-glow" />
              <div className="mini-label">YOUR JOURNEY</div>
              <div className="rank-track">
                {ranks.map((r, i) => (
                  <div className={`rank-node ${i === 0 ? "active" : ""}`} key={r.name}>
                    <div className="node"><span>{i + 1}</span></div>
                    <small>{r.name}</small>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {step === "goal" && (
          <section className="flow-card">
            <FlowHeader step="01" title="Name your dream" subtitle="Tell the Crown what career you want to build." />
            <div className="question-icon"><Target size={34} /></div>
            <h2>“What do you want to become?”</h2>
            <p className="muted">Try: “I want to become a Java developer.”</p>
            {voiceButton("Tap and speak your career goal", handleGoal)}
            <div className="or-line"><span>or type</span></div>
            <div className="input-row">
              <input
                value={goal}
                onChange={e => setGoal(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleGoal(goal)}
                placeholder="e.g. Java developer"
              />
              <button className="small-btn" onClick={() => handleGoal(goal)}><ArrowRight /></button>
            </div>
            {transcript && <Transcript text={transcript} />}
            {error && <div className="error">{error}</div>}
          </section>
        )}

        {step === "level" && (
          <section className="flow-card">
            <FlowHeader step="02" title={`Build your ${goal} path`} subtitle="Your answer decides where the quest begins." />
            <div className="ai-message">
              <div className="avatar"><Bot size={22} /></div>
              <div><b>AI Career Companion</b><p>“Tell me your current level: beginner, intermediate, or advanced.”</p></div>
              <button className="icon-btn" onClick={() => speak("Tell me your current level: beginner, intermediate, or advanced.")}><Volume2 /></button>
            </div>
            <div className="level-grid">
              {["Beginner", "Intermediate", "Advanced"].map(l => (
                <button key={l} className="level-btn" onClick={() => handleLevel(l)}>
                  <GraduationCap size={24} />
                  <b>{l}</b>
                  <span>{l === "Beginner" ? "Starting from basics" : l === "Intermediate" ? "I know the fundamentals" : "I can build projects"}</span>
                </button>
              ))}
            </div>
            {voiceButton("Or tell me your level", handleLevel)}
            {transcript && <Transcript text={transcript} />}
          </section>
        )}

        {step === "assessment" && (
          <section className="flow-card wide">
            <FlowHeader step={`03 / 05`} title="Voice skill assessment" subtitle={`Checking your starting point for ${goal}.`} />
            <div className="progressbar"><div style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }} /></div>
            <div className="question-card">
              <div className="q-number">QUEST {qIndex + 1}</div>
              <h2>{questions[qIndex].text}</h2>
              <button className="speak-question" onClick={() => speak(questions[qIndex].text)}><Volume2 size={18} /> Hear question</button>
              {voiceButton("Answer by voice", (text) => { setAnswer(text); setTranscript(text); submitAnswer(text); })}
              <div className="or-line"><span>or type your answer</span></div>
              <div className="input-row">
                <input
                  value={answer}
                  onChange={e => setAnswer(e.target.value)}
                  placeholder="Say or type your answer..."
                />
                <button className="small-btn" onClick={() => submitAnswer()}><ArrowRight /></button>
              </div>
              {transcript && <Transcript text={transcript} />}
              {feedback && (
                <div className={`feedback ${feedback.strong ? "good" : "retry"}`}>
                  <div className="feedback-icon">{feedback.strong ? <CheckCircle2 /> : <Flame />}</div>
                  <div>
                    <b>{feedback.strong ? "Strong foundation!" : "Good attempt!"}</b>
                    <p>Score: {feedback.score}% • <strong>+{feedback.earned} XP</strong></p>
                  </div>
                  <button className="small-btn" onClick={nextQuestion}>
                    {qIndex < questions.length - 1 ? "Next" : "Build quest"} <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </div>
            {error && <div className="error">{error}</div>}
          </section>
        )}

        {step === "quest" && (
          <section className="flow-card wide">
            <FlowHeader step="04 / 05" title="Your first Crown Quest" subtitle="One practical action that moves you toward the real world." />
            <div className="quest-banner">
              <div className="quest-crown"><Crown size={36} /></div>
              <div><div className="q-number">QUEST UNLOCKED</div><h2>Build a mini {goal} project</h2></div>
              <div className="xp-reward">+100 XP</div>
            </div>
            <div className="quest-grid">
              <div className="quest-step"><span>1</span><div><b>Choose a tiny real-world problem</b><p>Example: a student expense tracker, job tracker, or skill quiz.</p></div></div>
              <div className="quest-step"><span>2</span><div><b>Build the first working version</b><p>Keep the scope small. The goal is proof, not perfection.</p></div></div>
              <div className="quest-step"><span>3</span><div><b>Explain what you built by voice</b><p>Record a 30-second explanation of your project and what you learned.</p></div></div>
            </div>
            <div className="voice-callout">
              <Headphones size={22} />
              <div><b>Voice-first checkpoint</b><p>When you're ready, tell your Crown companion: “I completed my quest.”</p></div>
              {voiceButton("Complete by voice", () => {
                setXp(v => v + 100);
                setStep("complete");
              })}
            </div>
          </section>
        )}

        {step === "complete" && (
          <section className="complete-card">
            <div className="confetti"><Trophy size={58} /></div>
            <div className="eyebrow"><Sparkles size={16} /> QUEST COMPLETE</div>
            <h1>You are on your way to <span>King.</span></h1>
            <p>You earned <b>{xp} Crown XP</b> on your voice-first journey toward becoming a {goal}.</p>
            <div className="rank-result">
              <div className="big-crown"><Crown size={48} /></div>
              <div><small>CURRENT RANK</small><strong>{currentRank.name}</strong></div>
              <div className="rank-progress"><div><span style={{ width: `${progress}%` }} /></div><small>{nextRank ? `${nextRank.min - xp} XP to ${nextRank.name}` : "Maximum rank unlocked"}</small></div>
            </div>
            <div className="next-actions">
              <button className="primary-btn" onClick={() => { setStep("quest"); speak("Your next Crown Quest is ready."); }}>
                <Play size={18} /> Continue the quest
              </button>
              <button className="secondary-btn" onClick={reset}><RotateCcw size={18} /> Start again</button>
            </div>
          </section>
        )}

        <footer>
          <div>RISE TO THE CROWN • Software Prototype</div>
          <div>One core flow • Voice-first • India</div>
        </footer>
      </main>
    </div>
  );
}

function FlowHeader({ step, title, subtitle }) {
  return (
    <div className="flow-header">
      <div className="step-tag">{step}</div>
      <div><h1>{title}</h1><p>{subtitle}</p></div>
    </div>
  );
}

function Transcript({ text }) {
  return <div className="transcript"><Mic size={15} /><span>“{text}”</span></div>;
}

createRoot(document.getElementById("root")).render(<App />);
