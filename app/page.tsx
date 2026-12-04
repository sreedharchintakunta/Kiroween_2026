import Link from "next/link";
import { QUESTIONS } from "@/lib/questions";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function CoverPage() {
  const entries = store.getAll();
  const count   = entries.length;

  const stickers = ["💖","⭐","🌈","✌️","☎️","🎀","🔥","💅","👾","🎸","📟","💌","🌸","🤙","✨"];

  return (
    <div className="cover-wrap">
      <div style={{ width: "100%", maxWidth: 480 }}>

        {/* ── Composition notebook cover ── */}
        <div className="cover-book">
          <div className="cover-marble">

            {/* White label */}
            <div className="cover-label">
              <p className="cover-label-title">📓 SlamBook.ai</p>
              <p className="cover-label-sub">Resurrected Class of &apos;00 · Digital Edition</p>
              <hr style={{ margin: "0.5rem 0", borderColor: "#e5e7eb" }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.25rem 1rem", fontSize: "0.75rem", color: "#374151" }}>
                <span>Name: <strong>__________</strong></span>
                <span>Class: <strong>__________</strong></span>
                <span>Grade: <strong>__________</strong></span>
                <span>Year:  <strong>2000–&apos;01</strong></span>
              </div>
            </div>

            {/* Gel-pen stickers */}
            <div className="cover-doodles">
              {stickers.map((s, i) => (
                <span
                  key={i}
                  className="cover-sticker"
                  style={{ "--d": `${(i * 0.3) % 2}s` } as React.CSSProperties}
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <span style={{ background: "#ec4899", color: "white", fontSize: "0.7rem", fontWeight: 700, padding: "2px 10px", borderRadius: "9999px" }}>
                {count} classmates signed
              </span>
              <span style={{ background: "#8b5cf6", color: "white", fontSize: "0.7rem", fontWeight: 700, padding: "2px 10px", borderRadius: "9999px" }}>
                {QUESTIONS.length} questions
              </span>
              <span style={{ background: "#f59e0b", color: "white", fontSize: "0.7rem", fontWeight: 700, padding: "2px 10px", borderRadius: "9999px" }}>
                30 slots
              </span>
            </div>

          </div>
        </div>

        {/* ── Action buttons ── */}
        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.25rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Link href={`/book/${QUESTIONS[0].id}`} className="btn btn-pink">
            📖 Read the SlamBook
          </Link>
          <Link href="/fill" className="btn btn-purple">
            ✏️ Sign It!
          </Link>
          <Link href="/profile" className="btn btn-dark">
            🤖 Agent Profile
          </Link>
        </div>

        {/* ── Question index ── */}
        <div style={{ marginTop: "1.25rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
          {QUESTIONS.map((q, i) => {
            const colors = ["#ec4899","#8b5cf6","#f59e0b","#10b981","#3b82f6","#f97316"];
            return (
              <Link
                key={q.id}
                href={`/book/${q.id}`}
                style={{ textDecoration: "none" }}
              >
                <div style={{ background: colors[i], borderRadius: "8px", padding: "0.6rem 0.8rem", color: "white", fontSize: "0.78rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <span style={{ fontSize: "1rem" }}>{q.emoji}</span>
                  <span>Q{q.number}: {q.text}</span>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </div>
  );
}
