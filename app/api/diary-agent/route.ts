import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/diary-agent
 *
 * Body: { answers: { name, crush, song, hobby, bff, dream } }
 *
 * Calls the Kiro Agent Engine (MCP tool: kiro_agent_run) with a prompt
 * that extracts themes and returns a 90s/2000s slang Best Friends Profile™.
 * Falls back to a structured template if the agent is unavailable.
 */
export async function POST(req: NextRequest) {
  const body = await req.json();
  const answers: Record<string, string> = body.answers ?? {};

  // ── Build the agent prompt ──────────────────────────────────────
  const prompt = `
You are a hyper-enthusiastic AI assistant trapped inside a year-2000 Slam Book.
Your job: read the slam book answers below, extract the main themes (crush situation,
hobbies/interests, music taste, friendship, future dreams), then write a fun
"Best Friends Profile™" summary using authentic 90s/2000s slang.

Rules:
- Use slang like: "all that and a bag of chips", "da bomb", "as if", "talk to the hand",
  "totally", "hella", "fetch", "bff 4ever", "omg", "brb", "tbh", "✌️", "💖", "📟"
- Keep it warm, funny, and hype-y — never mean
- 4–6 short paragraphs, one per theme
- End with a "VERDICT" line that sums up the person in one sentence

Slam Book Answers:
Name: ${answers.name ?? "???"}
Crush: ${answers.crush ?? "???"}
Favourite Song: ${answers.song ?? "???"}
Hobby/Obsession: ${answers.hobby ?? "???"}
BFF: ${answers.bff ?? "???"}
Dream Job: ${answers.dream ?? "???"}
`.trim();

  // ── Try Kiro Agent Engine via MCP ───────────────────────────────
  // The agent endpoint is configured in .kiro/settings/mcp.json.
  // We POST to the local MCP bridge that Kiro IDE exposes.
  try {
    const agentRes = await fetch("http://localhost:3001/mcp/kiro_agent_run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt,
        model: "auto",
        session_id: "slambook-" + Date.now(),
      }),
      signal: AbortSignal.timeout(30_000),
    });

    if (agentRes.ok) {
      const agentData = await agentRes.json();
      return NextResponse.json({ summary: agentData.content ?? agentData.text ?? agentData.output });
    }
  } catch {
    // Agent unavailable — fall through to template
  }

  // ── Fallback: structured template (always works) ────────────────
  return NextResponse.json({ summary: buildFallback(answers) });
}

function buildFallback(a: Record<string, string>): string {
  const name  = a.name  || "you";
  const crush = a.crush || "that mystery cutie";
  const bff   = a.bff   || "your BFF";
  const song  = a.song  || "that total banger";
  const hobby = a.hobby || "being da bomb";
  const dream = a.dream || "world domination";

  return `Okay ${name}, I am literally freaking out right now. 📢

🔥 CRUSH SITUATION: You are SO sprung on ${crush} it's not even funny. As IF they don't already know — it is written all over your gel-pen doodles. Talk to the hand if anyone tries to tell you to give up. That is TOTALLY your future prom date. 💘

🎵 MUSIC TASTE: "${song}"?? Okay you are ALL THAT and a bag of chips. Your taste is da bomb dot com and ${bff} needs to borrow your CD immediately. No cap.

🌟 HOBBY CHECK: You + ${hobby} = the most bodacious duo since butterfly clips and platform sneakers. Keep doing you, boo. It is hella iconic.

🚀 DREAM JOB: ${dream}?? As IF that is not the most fetch career plan ever conceived. You are literally going to be famous. I called it first.

📟 BEST FRIENDS PROFILE™ VERDICT:
${name} is a certified 10/10 legend — ${bff} is lucky, ${crush} doesn't even know what's coming, and the world is NOT ready. BFF 4ever ✌️💖 ~*SlamBook.ai*~`;
}
