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
  const [showModal,  setShowModal]  = useState(false);
  const [loading,    setLoading]    = useState(false);
  const [summary,    setSummary]    = useState<string | null>(null);
  const [answers,    setAnswers]    = useState<Answers | null>(null);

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
      {/* ══ NOTEBOOK ══ */}
      <div className="w-full max-w-3xl shadow-2xl rounded-lg flex" style={{ minHeight: "90vh" }}>

        <SpiralColumn />

        {/* Paper */}
        <div className="paper flex-1 flex flex-col px-6 sm:px-10 pb-8"
             style={{ paddingLeft: "3.5rem" }}>

          {/* Header row */}
          <div className="pt-4 pb-2 flex items-start justify-between flex-wrap gap-2"
               style={{ lineHeight: "2rem" }}>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-pink-500 sticker">
                ✨ SlamBook.ai ✨
              </h1>
              <p className="text-xs text-blue-400 italic">
                — a y2k digital slam book, resurrected 👾 —
              </p>
            </div>
            <div className="flex flex-col items-end gap-1 pt-1">
              <div className="hole" />
              <div className="hole" />
              <div className="hole" />
            </div>
          </div>

          {/* Date */}
          <div className="flex items-center text-sm text-indigo-400 italic"
               style={{ lineHeight: "2rem", height: "2rem" }}>
            <span>Dear SlamBook,</span>
            <span className="ml-auto text-xs text-gray-400">{todayLabel()}</span>
          </div>

          {/* Intro text — lines snap to ruled grid */}
          <div className="mt-2 text-sm text-indigo-700 leading-8">
            <p>Welcome to the most legendary Slam Book on the internet. 💅</p>
            <p>Answer the questions and our AI agent will read ur vibes,</p>
            <p>extract ur themes, and spit out ur <strong>Best Friends Profile™</strong></p>
            <p>in full 2000s slang. As if you could resist. 🙄✌️</p>
          </div>

          {/* Doodle divider */}
          <div className="text-center text-lg my-3 text-pink-300 select-none tracking-widest">
            ✿ ★ ✿ ★ ✿ ★ ✿ ★ ✿
          </div>

          {/* CTA button */}
          <div className="flex justify-center" style={{ lineHeight: "2rem" }}>
            <button
              onClick={() => { setSummary(null); setShowModal(true); }}
              className="bg-pink-400 hover:bg-pink-500 active:scale-95 text-white font-bold px-6 py-2 rounded-full text-sm shadow-md transition-all duration-150 cursor-pointer"
            >
              🤖 Start the AI Interview →
            </button>
          </div>

          {/* Loading state */}
          {loading && (
            <div className="mt-8 flex items-center gap-3 text-purple-500 italic text-sm">
              <span className="spinner" />
              <span>omg hold on brb, agent is reading ur aura...</span>
            </div>
          )}

          {/* Summary output */}
          {summary && answers && (
            <div className="mt-6 agent-bubble">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-purple-600 font-bold text-sm">🤖 Kiro Agent — Best Friends Profile™</span>
                <span className="sticker text-lg">📟</span>
              </div>

              {/* Quick stat pills */}
              <div className="flex flex-wrap gap-2 mb-3">
                {answers.name  && <Pill color="pink"   label={`✏️ ${answers.name}`} />}
                {answers.crush && <Pill color="red"    label={`💘 ${answers.crush}`} />}
                {answers.bff   && <Pill color="purple" label={`👯 ${answers.bff}`} />}
                {answers.song  && <Pill color="blue"   label={`🎵 ${answers.song}`} />}
              </div>

              {/* Slang summary */}
              <div className="text-indigo-700 text-sm leading-8 whitespace-pre-line">
                {summary}
              </div>
            </div>
          )}

          {/* Footer doodle */}
          <div className="text-center text-xs text-pink-300 mt-auto pt-6 select-none"
               style={{ lineHeight: "2rem" }}>
            💖 BFF 4EVER 💖 &nbsp;☎️ call me &nbsp;🌈 ~*~*~
          </div>

        </div>{/* /paper */}
      </div>{/* /notebook */}

      {/* ══ AGENT MODAL ══ */}
      {showModal && (
        <AgentModal
          onComplete={handleComplete}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}

/* ── Pill badge ── */
function Pill({ color, label }: { color: string; label: string }) {
  const colors: Record<string, string> = {
    pink:   "bg-pink-100 text-pink-700 border-pink-300",
    red:    "bg-red-100 text-red-700 border-red-300",
    purple: "bg-purple-100 text-purple-700 border-purple-300",
    blue:   "bg-blue-100 text-blue-700 border-blue-300",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${colors[color] ?? colors.blue}`}>
      {label}
    </span>
  );
}

/* ── Local fallback agent (no server needed) ── */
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
