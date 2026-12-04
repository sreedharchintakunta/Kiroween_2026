import { NextRequest, NextResponse } from "next/server";
import { Entry } from "@/lib/store";
import { Question } from "@/lib/questions";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const entries: Entry[]     = body.entries   ?? [];
  const questions: Question[] = body.questions ?? [];

  const prompt = `
You are a hyper-enthusiastic AI assistant trapped inside a year-2000 Slam Book.
Your job: read ALL the slam book entries below, extract the main themes across
the whole class (crush situations, music taste, hobbies, friendships, dreams),
then write a fun "Best Friends Profile™" class report using authentic 90s/2000s slang.

Rules:
- Use slang: "all that and a bag of chips", "da bomb", "as if", "talk to the hand",
  "totally", "hella", "fetch", "bff 4ever", "omg", "tbh", "booyah", "fly", "LYLAS"
- Reference specific answers by nickname where funny/interesting
- One paragraph per theme, then a final VERDICT line
- Warm, funny, never mean

Slam Book Entries:
${entries.map(e =>
  `#${e.number} ${e.nickname}:\n` +
  questions.map(q => `  ${q.emoji} ${q.text}: ${e.answers[q.id] || "(blank)"}`).join("\n")
).join("\n\n")}
`.trim();

  try {
    const res = await fetch("http://localhost:3001/mcp/kiro_agent_run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, model: "auto", session_id: "slambook-" + Date.now() }),
      signal: AbortSignal.timeout(30_000),
    });
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json({ summary: data.content ?? data.text ?? data.output });
    }
  } catch { /* fall through */ }

  // Fallback
  return NextResponse.json({ summary: buildFallback(entries, questions) });
}

function buildFallback(entries: Entry[], questions: Question[]): string {
  const count = entries.length;
  const songs    = entries.map(e => e.answers.song).filter(Boolean).slice(0, 2).join(" & ");
  const hobbies  = entries.map(e => e.answers.hobby).filter(Boolean).slice(0, 2).join(" and ");
  const crushTea = entries.some(e => e.answers.crush?.length > 5);

  return `Okay class, Kiro Agent has READ THE ROOM and the results are IN. 📢

👥 CLASS REPORT — ${count} classmates signed:

💘 CRUSH SITUATION: ${crushTea ? "OMGGGG the crush energy in this SlamBook is giving full soap opera. I see you, I know what's going on, and it is SO fetch. Talk to the hand if you say you have no feelings rn. 💅" : "Very chill on the crush front. Mysterious. I respect it."}

🎵 MUSIC TASTE: ${songs || "total bangers across the board"} — this class playlist would go OFF at the school dance. All that and a bag of chips, no cap. 🎧

🌟 HOBBY VIBES: ${hobbies || "so many interests"} — the most bodacious combo since frosted tips and cargo pants. This class could start a band AND a business AND still have time for AIM. Booyah!

👯 FRIENDSHIP ENERGY: The BFF bonds in this SlamBook are absolutely ICONIC. LYLAS energy is off the charts. If friendship were a sport y'all would be state champs.

📟 BEST FRIENDS PROFILE™ VERDICT:
Class of '00 is da bomb dot com certified. ${count} signatures deep and still going strong — keep passing the book, keep the vibes alive. Peace out ✌️💖 ~*SlamBook.ai*~`;
}
