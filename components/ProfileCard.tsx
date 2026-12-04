"use client";

import { useState } from "react";
import { Entry } from "@/lib/store";
import { Question } from "@/lib/questions";

interface Props {
  entries: Entry[];
  questions: Question[];
}

export default function ProfileCard({ entries, questions }: Props) {
  const [loading,  setLoading]  = useState(false);
  const [summary,  setSummary]  = useState<string | null>(null);
  const [error,    setError]    = useState("");

  async function generate() {
    if (!entries.length) { setError("No entries yet — sign the SlamBook first!"); return; }
    setLoading(true);
    setError("");
    setSummary(null);

    try {
      const res = await fetch("/api/diary-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entries, questions }),
      });
      if (!res.ok) throw new Error("server");
      const data = await res.json();
      setSummary(data.summary);
    } catch {
      setSummary(localAgent(entries, questions));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="profile-card fade-in" style={{ width: "100%", maxWidth: 600 }}>
      <div className="profile-header">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span style={{ fontSize: "2rem" }}>🤖</span>
          <div>
            <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Kiro Agent Analysis</h2>
            <p style={{ margin: "0.2rem 0 0", fontSize: "0.75rem", opacity: 0.8 }}>
              Reads all {entries.length} entries · extracts themes · generates Best Friends Profile™
            </p>
          </div>
        </div>
      </div>

      <div className="profile-body" style={{ padding: "1.5rem" }}>

        {/* Entry summary */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.25rem" }}>
          {entries.map(e => (
            <span
              key={e.number}
              className="pill"
              style={{ color: e.color, borderColor: e.color, background: `${e.color}18` }}
            >
              #{e.number} {e.nickname}
            </span>
          ))}
          {!entries.length && (
            <span style={{ color: "#9ca3af", fontSize: "0.8rem", fontStyle: "italic" }}>
              No entries yet
            </span>
          )}
        </div>

        {!summary && (
          <button
            className="btn btn-pink"
            onClick={generate}
            disabled={loading || !entries.length}
            style={{ width: "100%", marginBottom: "1rem" }}
          >
            {loading
              ? <><span className="spinner" style={{ marginRight: "0.5rem" }} /> omg hold on brb...</>
              : "✨ Generate Best Friends Profile™"}
          </button>
        )}

        {error && <p style={{ color: "#ef4444", fontSize: "0.8rem" }}>{error}</p>}

        {summary && (
          <div style={{ lineHeight: "1.75rem", color: "#1e3a5f", fontSize: "0.875rem", whiteSpace: "pre-line" }}>
            {summary}
            <div style={{ marginTop: "1.25rem", display: "flex", gap: "0.5rem" }}>
              <button className="btn btn-dark btn-sm" onClick={() => setSummary(null)}>
                ↺ Regenerate
              </button>
              <a href={`/book/crush`} className="btn btn-pink btn-sm" style={{ textDecoration: "none" }}>
                📖 Back to SlamBook
              </a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

function localAgent(entries: Entry[], questions: Question[]): string {
  const count = entries.length;

  // Collect all answers per question
  const themes: Record<string, string[]> = {};
  questions.forEach(q => {
    themes[q.id] = entries.map(e => e.answers[q.id]).filter(Boolean);
  });

  // Find most common crush words
  const crushWords = themes.crush?.join(" ").toLowerCase() ?? "";
  const hasCrush   = crushWords.length > 10;

  // Music mentions
  const songs = themes.song?.slice(0, 3).join(", ") ?? "";

  // Hobby spread
  const hobbies = themes.hobby?.slice(0, 3).join(", ") ?? "";

  return `Okay class, listen up — Kiro Agent has READ THE ROOM and here's the full report. 📢

👥 CLASS REPORT (${count} classmates signed):

💘 CRUSH SITUATION: ${hasCrush ? `OMGGGG this class is SO sprung it is not even funny. The drama is giving telenovela energy and I am absolutely HERE for it. Talk to the hand if you say you have no feelings rn. 💅` : `Y'all are playing it real cool on the crush front. Very mysterious. Very fetch.`}

🎵 MUSIC TASTE: "${songs}" — okay this class has BOPS on lock. Your combined playlist would go SO hard at the school dance. All that and a bag of chips fr. 🎧

🌟 HOBBY VIBES: ${hobbies} — the most bodacious spread of interests since the invention of the butterfly clip. This class could literally start a band, a business, AND a TV show. Booyah!

👯 FRIENDSHIP ENERGY: The BFF bonds in this SlamBook are ICONIC. LYLAS energy is OFF THE CHARTS. If friendship were a sport, this class would be state champs no cap.

📟 FINAL VERDICT:
Class of '00 is certified da bomb dot com. ${count} signatures deep and still going — keep passing the book, keep the vibes alive. Peace out ✌️💖 ~*SlamBook.ai*~`;
}
