"use client";

import { useState } from "react";
import SpiralColumn from "./SpiralColumn";
import AgentModal from "./AgentModal";

type Answers = Record<string, string>;

function todayLabel() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

export default function NotebookPage() {
  const [showModal, setShowModal] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [summary,   setSummary]   = useState<string | null>(null);
  const [answers,   setAnswers]   = useState<Answers | null>(null);

  async function handleComplete(a: Answers) {
    setShowModal(false);
    setAnswers(a);
    setLoading(true);
    setSummary(null);
    try {
      const res = await fetch("/api/diary-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: a }),
      });
      if (!res.ok) throw new Error("server");
      const data = await res.json();
      setSummary(data.summary);
    } catch {
      setSummary(localAgent(a));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* notebook wrapper — inline-flex so it shrinks to content width/height */}
      <div style={{
        display: "inline-flex",
        width: "100%",
        maxWidth: "768px",
        alignItems: "stretch",
        borderRadius: "0.5rem",
        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.4)",
      }}>

        <SpiralColumn />

        {/* paper-wrap sizes to its content; ::after draws lines over it */}
        <div className="paper-wrap">
          <div className="paper-content">

            {/* Header */}
            <div style={{ paddingBottom: "0.5rem", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem" }}>
              <div>
                <h1 className="sticker" style={{ fontSize: "1.75rem", fontWeight: 800, color: "#ec4899", margin: 0 }}>
                  ✨ SlamBook.ai ✨
                </h1>
                <p style={{ fontSize: "0.75rem", color: "#60a5fa", fontStyle: "italic", margin: "2px 0 0" }}>
                  — a y2k digital slam book, resurrected 👾 —
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingTop: 4 }}>
                <div className="hole" />
                <div className="hole" />
                <div className="hole" />
              </div>
            </div>

            {/* Date */}
            <div style={{ display: "flex", alignItems: "center", height: "2rem", fontSize: "0.875rem", color: "#818cf8", fontStyle: "italic" }}>
              <span>Dear SlamBook,</span>
              <span style={{ marginLeft: "auto", fontSize: "0.75rem", color: "#9ca3af" }}>{todayLabel()}</span>
            </div>

            {/* Intro */}
            <div style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#4338ca", lineHeight: "2rem" }}>
              <p style={{ margin: 0 }}>Welcome to the most legendary Slam Book on the internet. 💅</p>
              <p style={{ margin: 0 }}>Answer the questions and our AI agent will read ur vibes,</p>
              <p style={{ margin: 0 }}>extract ur themes, and spit out ur <strong>Best Friends Profile™</strong></p>
              <p style={{ margin: 0 }}>in full 2000s slang. As if you could resist. 🙄✌️</p>
            </div>

            {/* Divider */}
            <div style={{ textAlign: "center", fontSize: "1.1rem", margin: "0.75rem 0", color: "#f9a8d4", letterSpacing: "0.15em", userSelect: "none" }}>
              ✿ ★ ✿ ★ ✿ ★ ✿ ★ ✿
            </div>

            {/* CTA */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <button
                onClick={() => { setSummary(null); setShowModal(true); }}
                style={{ background: "#f472b6", color: "white", fontWeight: 700, padding: "0.4rem 1.5rem", borderRadius: "9999px", border: "none", fontSize: "0.875rem", cursor: "pointer", boxShadow: "0 4px 6px rgba(0,0,0,0.15)", transition: "background 0.15s" }}
                onMouseOver={e => (e.currentTarget.style.background = "#ec4899")}
                onMouseOut={e  => (e.currentTarget.style.background = "#f472b6")}
              >
                🤖 Start the AI Interview →
              </button>
            </div>

            {/* Loading */}
            {loading && (
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "1.5rem", color: "#a855f7", fontStyle: "italic", fontSize: "0.875rem" }}>
                <span className="spinner" />
                <span>omg hold on brb, agent is reading ur aura...</span>
              </div>
            )}

            {/* Result */}
            {summary && answers && (
              <div className="agent-bubble">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                  <span style={{ color: "#9333ea", fontWeight: 700, fontSize: "0.875rem" }}>🤖 Kiro Agent — Best Friends Profile™</span>
                  <span className="sticker" style={{ fontSize: "1.1rem" }}>📟</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
                  {answers.name  && <Pill color="pink"   label={`✏️ ${answers.name}`} />}
                  {answers.crush && <Pill color="red"    label={`💘 ${answers.crush}`} />}
                  {answers.bff   && <Pill color="purple" label={`👯 ${answers.bff}`} />}
                  {answers.song  && <Pill color="blue"   label={`🎵 ${answers.song}`} />}
                </div>
                <div style={{ color: "#4338ca", fontSize: "0.875rem", lineHeight: "1.75rem", whiteSpace: "pre-line" }}>
                  {summary}
                </div>
              </div>
            )}

            {/* Footer */}
            <div style={{ textAlign: "center", fontSize: "0.75rem", color: "#f9a8d4", paddingTop: "1.5rem", lineHeight: "2rem", userSelect: "none" }}>
              💖 BFF 4EVER 💖 &nbsp;☎️ call me &nbsp;🌈 ~*~*~
            </div>

          </div>{/* /paper-content */}
        </div>{/* /paper-wrap */}
      </div>

      {showModal && (
        <AgentModal onComplete={handleComplete} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}

const pillStyles: Record<string, React.CSSProperties> = {
  pink:   { background: "#fce7f3", color: "#be185d", border: "1px solid #fbcfe8" },
  red:    { background: "#fee2e2", color: "#b91c1c", border: "1px solid #fecaca" },
  purple: { background: "#f3e8ff", color: "#7e22ce", border: "1px solid #e9d5ff" },
  blue:   { background: "#dbeafe", color: "#1d4ed8", border: "1px solid #bfdbfe" },
};

function Pill({ color, label }: { color: string; label: string }) {
  return (
    <span style={{ ...(pillStyles[color] ?? pillStyles.blue), fontSize: "0.75rem", padding: "2px 10px", borderRadius: "9999px", fontWeight: 600 }}>
      {label}
    </span>
  );
}

function localAgent(a: Answers): string {
  const name  = a.name  || "you";
  const crush = a.crush || "that mystery person";
  const bff   = a.bff   || "your BFF";
  const song  = a.song  || "that banger";
  const hobby = a.hobby || "being awesome";
  const dream = a.dream || "world domination";

  return `Okay ${name}, listen up because I'm only saying this once. 📢

🔥 CRUSH ALERT: You are SO sprung on ${crush} it is NOT even funny. Talk to the hand if anyone tries to tell you otherwise — that is TOTALLY your future prom date, I called it. 💘

🎵 MUSIC TASTE: "${song}"?? Okay you are ALL THAT and a bag of chips. Your walkman stays SLAPPING and ${bff} better recognize.

🌟 HOBBY VIBES: You + ${hobby} = the most bodacious combo since frosted tips and cargo shorts. Keep doing you boo, it's hella fetch.

🚀 DREAM JOB: ${dream}?? As IF that's not literally the most da-bomb-dot-com career plan ever. You go glen coco.

📟 BEST FRIENDS PROFILE™ VERDICT:
You are a certified 10/10 banger of a human. ${bff} is lucky to have you, ${crush} doesn't even know what's coming, and the world is NOT READY. Peace out ✌️🤙 ~*SlamBook.ai*~`;
}
