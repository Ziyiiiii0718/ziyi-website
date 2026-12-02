import { NextResponse } from "next/server";
import { buildSystemPrompt, fallbackAnswer } from "@/lib/profile";

export const runtime = "nodejs";

type Msg = { role: "user" | "assistant"; content: string };

// Simple per-IP rate limit (resets when the serverless instance restarts —
// enough to stop casual spamming of your API key).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, { count: number; reset: number }>();

function limited(ip: string): boolean {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || h.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  h.count += 1;
  return h.count > MAX_PER_WINDOW;
}

function parseMessages(body: unknown): Msg[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) return null;
  const raw = (body as { messages: unknown[] }).messages.slice(-10);
  const out: Msg[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, 500);
    if (text) out.push({ role, content: text });
  }
  // The API needs the conversation to start with the visitor.
  while (out.length && out[0].role !== "user") out.shift();
  return out.length && out[out.length - 1].role === "user" ? out : null;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ reply: "Mochi needs a little nap. Try again in a few minutes!" }, { status: 429 });
  }

  let messages: Msg[] | null = null;
  try {
    messages = parseMessages(await req.json());
  } catch {
    messages = null;
  }
  if (!messages) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  const question = messages[messages.length - 1].content;
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return NextResponse.json({ reply: fallbackAnswer(question), mode: "offline" });

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
        max_tokens: 300,
        system: buildSystemPrompt(),
        messages,
      }),
    });
    if (!res.ok) throw new Error(`Anthropic API ${res.status}`);
    const data = (await res.json()) as { content?: { type: string; text?: string }[] };
    const reply = data.content?.find((c) => c.type === "text")?.text?.trim();
    if (!reply) throw new Error("Empty reply");
    return NextResponse.json({ reply, mode: "llm" });
  } catch (err) {
    console.error("[mochi]", err);
    return NextResponse.json({ reply: fallbackAnswer(question), mode: "offline" });
  }
}
