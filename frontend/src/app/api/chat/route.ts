import { NextResponse } from "next/server";
import { answerLocally } from "@/lib/chat/fallback";
import { answerWithOpenAI, isOpenAIConfigured } from "@/lib/chat/openai";
import { clientKey, createRateLimiter } from "@/lib/chat/rate-limit";
import { validateChatRequest } from "@/lib/chat/validate";
import { getPlayers } from "@/lib/players";
import type { ChatResponse } from "@/lib/types";

/** Protects the OpenAI budget: 20 questions per minute per client. */
const limiter = createRateLimiter({ limit: 20, windowMs: 60_000 });

export async function POST(request: Request) {
  if (!limiter.allow(clientKey(request))) {
    return NextResponse.json(
      { error: "Too many questions. Please wait a minute and try again." },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const result = validateChatRequest(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  const players = getPlayers();
  const question = result.messages[result.messages.length - 1].content;

  if (isOpenAIConfigured()) {
    try {
      const reply = await answerWithOpenAI(result.messages, players);
      return NextResponse.json<ChatResponse>({ reply, source: "openai" });
    } catch (error) {
      // Keep the demo usable if OpenAI is down, rate-limited or the key is wrong.
      console.error("OpenAI request failed; using local answers instead.", error);
    }
  }

  return NextResponse.json<ChatResponse>({ reply: answerLocally(question, players), source: "local" });
}
