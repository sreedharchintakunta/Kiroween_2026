import Link from "next/link";
import { QUESTIONS } from "@/lib/questions";

export default function NavBar({ active }: { active?: string }) {
  const tabColors = ["#ec4899","#8b5cf6","#f59e0b","#10b981","#3b82f6","#f97316"];

  return (
    <nav className="nav-bar">
      <Link href="/" className="nav-tab btn-dark btn btn-sm" style={{ textDecoration: "none" }}>
        📓 Cover
      </Link>

      <div className="nav-tabs">
        {QUESTIONS.map((q, i) => (
          <Link
            key={q.id}
            href={`/book/${q.id}`}
            className="nav-tab"
            style={{
              background: tabColors[i],
              color: "white",
              opacity: active === q.id ? 1 : 0.6,
              outline: active === q.id ? "2px solid white" : "none",
              textDecoration: "none",
            }}
          >
            {q.emoji} Q{q.number}
          </Link>
        ))}
      </div>

      <Link href="/fill" className="btn btn-pink btn-sm" style={{ textDecoration: "none" }}>
        ✏️ Your Turn
      </Link>
    </nav>
  );
}
