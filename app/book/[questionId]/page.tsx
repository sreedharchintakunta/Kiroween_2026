import { notFound } from "next/navigation";
import Link from "next/link";
import { QUESTIONS } from "@/lib/questions";
import { store } from "@/lib/store";
import NavBar from "@/components/NavBar";
import SpiralBinding from "@/components/SpiralBinding";

export const dynamic = "force-dynamic";

interface Props {
  params: { questionId: string };
}

export default function QuestionPage({ params }: Props) {
  const q = QUESTIONS.find(q => q.id === params.questionId);
  if (!q) notFound();

  const entries  = store.getAll().sort((a, b) => a.number - b.number);
  const answered = new Set(entries.map(e => e.number));

  // All 30 slots
  const slots = Array.from({ length: 30 }, (_, i) => i + 1);

  const qIndex   = QUESTIONS.findIndex(x => x.id === q.id);
  const prevQ    = QUESTIONS[qIndex - 1];
  const nextQ    = QUESTIONS[qIndex + 1];

  const accentColors = ["#ec4899","#8b5cf6","#f59e0b","#10b981","#3b82f6","#f97316"];
  const accent = accentColors[qIndex];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <NavBar active={q.id} />

      <div style={{ flex: 1, display: "flex", justifyContent: "center", padding: "1.5rem 1rem" }}>
        <div className="book-wrap" style={{ alignSelf: "flex-start" }}>
          <SpiralBinding />

          <div className="page-paper">

            {/* Page tab */}
            <div style={{ paddingTop: "0.75rem" }}>
              <span className="page-tab" style={{ background: accent }}>
                Question {q.number} of {QUESTIONS.length}
              </span>
            </div>

            {/* Question banner */}
            <div
              className="question-banner"
              style={{ borderColor: accent, background: q.color, color: "#1e293b" }}
            >
              {q.emoji} {q.text}
            </div>

            {/* Answer rows — all 30 slots */}
            <div>
              {slots.map(n => {
                const entry = entries.find(e => e.number === n);
                return (
                  <div key={n} className="answer-row">
                    <span className="answer-number">{n}.</span>
                    {entry ? (
                      <>
                        <span className="answer-nick" style={{ color: entry.color }}>
                          {entry.nickname}
                        </span>
                        <span className="answer-text">
                          {entry.answers[q.id] || <em style={{ color: "#d1d5db" }}>left blank</em>}
                        </span>
                      </>
                    ) : (
                      <span className="blank-line" style={{ flex: 1 }}>
                        {answered.size < 30 ? "— sign to claim this spot →" : ""}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer nav */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
              <div>
                {prevQ ? (
                  <Link href={`/book/${prevQ.id}`} className="btn btn-dark btn-sm" style={{ textDecoration: "none" }}>
                    ← {prevQ.emoji} Q{prevQ.number}
                  </Link>
                ) : (
                  <Link href="/" className="btn btn-dark btn-sm" style={{ textDecoration: "none" }}>
                    ← Cover
                  </Link>
                )}
              </div>

              <Link href="/fill" className="btn btn-pink btn-sm" style={{ textDecoration: "none" }}>
                ✏️ Sign this page
              </Link>

              <div>
                {nextQ ? (
                  <Link href={`/book/${nextQ.id}`} className="btn btn-dark btn-sm" style={{ textDecoration: "none" }}>
                    Q{nextQ.number} {nextQ.emoji} →
                  </Link>
                ) : (
                  <Link href="/profile" className="btn btn-purple btn-sm" style={{ textDecoration: "none" }}>
                    🤖 Agent Profile →
                  </Link>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
