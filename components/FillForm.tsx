"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/lib/questions";

const GEL_COLORS = ["#ec4899","#8b5cf6","#3b82f6","#10b981","#f59e0b","#ef4444","#f97316","#06b6d4"];

interface Props { takenNumbers: number[]; }

type Step = "intro" | "questions" | "done";

export default function FillForm({ takenNumbers }: Props) {
  const router = useRouter();

  const [step,     setStep]     = useState<Step>("intro");
  const [number,   setNumber]   = useState<number | "">("");
  const [nickname, setNickname] = useState("");
  const [color,    setColor]    = useState(GEL_COLORS[0]);
  const [qIndex,   setQIndex]   = useState(0);
  const [answers,  setAnswers]  = useState<Record<string, string>>({});
  const [current,  setCurrent]  = useState("");
  const [error,    setError]    = useState("");
  const [saving,   setSaving]   = useState(false);

  const available = Array.from({ length: 30 }, (_, i) => i + 1)
    .filter(n => !takenNumbers.includes(n));

  // ── Step 1: pick number + nickname ──────────────────────────────
  function handleIntro() {
    if (!number) { setError("Pick your number!"); return; }
    if (!nickname.trim()) { setError("Add a nickname!"); return; }
    setError("");
    setStep("questions");
  }

  // ── Step 2: answer each question ────────────────────────────────
  function handleAnswer() {
    if (!current.trim()) { setError("Write something! Even one word 😄"); return; }
    setError("");
    const q = QUESTIONS[qIndex];
    const updated = { ...answers, [q.id]: current.trim() };
    setAnswers(updated);
    setCurrent("");

    if (qIndex < QUESTIONS.length - 1) {
      setQIndex(qIndex + 1);
    } else {
      submit(updated);
    }
  }

  // ── Submit ───────────────────────────────────────────────────────
  async function submit(finalAnswers: Record<string, string>) {
    setSaving(true);
    try {
      await fetch("/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number, nickname: nickname.trim(), color, answers: finalAnswers }),
      });
      setStep("done");
    } catch {
      setError("Something went wrong. Try again!");
      setSaving(false);
    }
  }

  const progress = step === "intro" ? 0 : ((qIndex + 1) / QUESTIONS.length) * 100;
  const q = QUESTIONS[qIndex];

  // ── INTRO ────────────────────────────────────────────────────────
  if (step === "intro") return (
    <div className="fill-card fade-in">
      <div className="fill-header">
        <h2 style={{ margin: 0, fontSize: "1.2rem" }}>✏️ Sign the SlamBook!</h2>
        <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", opacity: 0.7 }}>
          Pick your number, add a nickname, choose your gel-pen color
        </p>
      </div>
      <div className="fill-body">

        {/* Number picker */}
        <div style={{ marginBottom: "1.25rem" }}>
          <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "#374151", display: "block", marginBottom: "0.4rem" }}>
            Your number (1–30)
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
            {Array.from({ length: 30 }, (_, i) => i + 1).map(n => {
              const taken = takenNumbers.includes(n);
              return (
                <button
                  key={n}
                  disabled={taken}
                  onClick={() => setNumber(n)}
                  style={{
                    width: "2rem", height: "2rem",
                    borderRadius: "50%",
                    border: number === n ? `2px solid ${color}` : "2px solid #e5e7eb",
                    background: taken ? "#f3f4f6" : number === n ? color : "white",
                    color: taken ? "#d1d5db" : number === n ? "white" : "#374151",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    cursor: taken ? "not-allowed" : "pointer",
                    fontFamily: "inherit",
                    transition: "all 0.1s",
                  }}
                >
                  {n}
                </button>
              );
            })}
          </div>
          <p style={{ fontSize: "0.7rem", color: "#9ca3af", margin: "0.3rem 0 0" }}>
            {available.length} spots left
          </p>
        </div>

        {/* Nickname */}
        <div style={{ marginBottom: "1.25rem" }}>
          <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "#374151", display: "block", marginBottom: "0.4rem" }}>
            Nickname
          </label>
          <input
            className="fill-input"
            placeholder="e.g. Steph ✨ or Mike D 🏀"
            value={nickname}
            onChange={e => setNickname(e.target.value)}
            maxLength={30}
          />
        </div>

        {/* Color picker */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ fontSize: "0.8rem", fontWeight: 700, color: "#374151", display: "block", marginBottom: "0.5rem" }}>
            Gel-pen color
          </label>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {GEL_COLORS.map(c => (
              <button
                key={c}
                className={`color-swatch ${color === c ? "selected" : ""}`}
                style={{ background: c, border: `3px solid ${color === c ? "white" : "transparent"}`, outline: color === c ? `2px solid ${c}` : "none" }}
                onClick={() => setColor(c)}
              />
            ))}
          </div>
        </div>

        {error && <p style={{ color: "#ef4444", fontSize: "0.8rem", margin: "0 0 0.75rem" }}>{error}</p>}

        <button className="btn btn-pink" onClick={handleIntro} style={{ width: "100%" }}>
          Let&apos;s go! → Answer the questions
        </button>
      </div>
    </div>
  );

  // ── QUESTIONS ────────────────────────────────────────────────────
  if (step === "questions") return (
    <div className="fill-card fade-in">
      <div className="fill-header" style={{ background: `linear-gradient(135deg, ${color}, #8b5cf6)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "0.75rem", opacity: 0.85 }}>#{number} · {nickname}</span>
          <span style={{ fontSize: "0.75rem", opacity: 0.85 }}>Question {qIndex + 1} of {QUESTIONS.length}</span>
        </div>
        <div className="fill-progress" style={{ marginTop: "0.6rem", marginBottom: 0 }}>
          <div className="fill-progress-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="fill-body">
        <div style={{ background: q.color, borderLeft: `4px solid ${color}`, borderRadius: "0 6px 6px 0", padding: "0.6rem 0.75rem", marginBottom: "1.25rem" }}>
          <span style={{ fontSize: "1.3rem" }}>{q.emoji}</span>
          <span style={{ fontWeight: 800, color: "#1e293b", marginLeft: "0.4rem", fontSize: "1rem" }}>{q.text}</span>
        </div>

        {/* Show previous answers for context */}
        <div style={{ marginBottom: "1rem", maxHeight: "8rem", overflowY: "auto" }}>
          {Object.entries(answers).map(([id, val]) => {
            const prev = QUESTIONS.find(x => x.id === id);
            return prev ? (
              <div key={id} style={{ fontSize: "0.75rem", color: "#6b7280", display: "flex", gap: "0.4rem", padding: "0.1rem 0" }}>
                <span>{prev.emoji}</span>
                <span style={{ color: color, fontWeight: 700 }}>{val}</span>
              </div>
            ) : null;
          })}
        </div>

        <input
          className="fill-input"
          autoFocus
          placeholder={`Write ur answer here... 🖊️`}
          value={current}
          onChange={e => setCurrent(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleAnswer()}
          disabled={saving}
        />

        {error && <p style={{ color: "#ef4444", fontSize: "0.8rem", margin: "0.5rem 0 0" }}>{error}</p>}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1.25rem" }}>
          {qIndex > 0 ? (
            <button className="btn btn-dark btn-sm" onClick={() => { setQIndex(qIndex - 1); setCurrent(answers[QUESTIONS[qIndex - 1].id] || ""); }}>
              ← Back
            </button>
          ) : <span />}

          <button
            className="btn btn-pink"
            onClick={handleAnswer}
            disabled={saving}
          >
            {saving ? <span className="spinner" /> : qIndex === QUESTIONS.length - 1 ? "✨ Submit!" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );

  // ── DONE ─────────────────────────────────────────────────────────
  return (
    <div className="fill-card fade-in">
      <div className="fill-header" style={{ background: "linear-gradient(135deg, #10b981, #3b82f6)", textAlign: "center" }}>
        <div style={{ fontSize: "2.5rem" }}>🎉</div>
        <h2 style={{ margin: "0.5rem 0 0", fontSize: "1.1rem" }}>You signed the SlamBook!</h2>
        <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", opacity: 0.8 }}>
          #{number} · {nickname}
        </p>
      </div>
      <div className="fill-body" style={{ textAlign: "center", padding: "2rem 1.5rem" }}>
        <p style={{ fontSize: "0.875rem", color: "#374151", lineHeight: 1.6 }}>
          Ur answers are saved! Pass the SlamBook to the next person 📓✌️
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginTop: "1.25rem" }}>
          <a href={`/book/${QUESTIONS[0].id}`} className="btn btn-pink" style={{ display: "block", textDecoration: "none" }}>
            📖 Read everyone&apos;s answers
          </a>
          <a href="/profile" className="btn btn-purple" style={{ display: "block", textDecoration: "none" }}>
            🤖 Get the Agent Profile
          </a>
          <a href="/" className="btn btn-dark" style={{ display: "block", textDecoration: "none" }}>
            📓 Back to cover
          </a>
        </div>
      </div>
    </div>
  );
}
