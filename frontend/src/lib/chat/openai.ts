import "server-only";
import OpenAI from "openai";
import type { ChatMessage, Player } from "@/lib/types";
import { buildSystemPrompt } from "./prompt";

const DEFAULT_MODEL = "gpt-4o-mini";

export function isOpenAIConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY);
}

/** Sends the conversation to OpenAI, grounded in the dataset. Server-side only. */
export async function answerWithOpenAI(messages: ChatMessage[], players: Player[]): Promise<string> {
  // Fail fast so the route can fall back to local answers instead of hanging.
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, timeout: 15_000, maxRetries: 1 });
  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || DEFAULT_MODEL,
    // max_completion_tokens (not max_tokens) and no temperature, so newer
    // reasoning models set via OPENAI_MODEL are not rejected.
    max_completion_tokens: 800,
    messages: [{ role: "system", content: buildSystemPrompt(players) }, ...messages],
  });

  const reply = completion.choices[0]?.message?.content?.trim();
  if (!reply) throw new Error("OpenAI returned an empty response");
  return reply;
}
