import { NextRequest, NextResponse } from "next/server";
import { store, Entry } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ entries: store.getAll() });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { number, nickname, color, answers } = body;

  if (!number || !nickname || !answers) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  if (number < 1 || number > 30) {
    return NextResponse.json({ error: "Number must be 1–30" }, { status: 400 });
  }

  const entry: Entry = {
    number: Number(number),
    nickname: String(nickname).slice(0, 30),
    color: color || "#ec4899",
    answers,
    createdAt: Date.now(),
  };

  store.add(entry);
  return NextResponse.json({ ok: true, entry });
}
