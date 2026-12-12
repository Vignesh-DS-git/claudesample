import type { ChatMessage } from "@/lib/types";

export const MAX_MESSAGES = 20;
export const MAX_MESSAGE_LENGTH = 1000;
/** Caps the size of one request, which bounds what each OpenAI call costs. */
export const MAX_TOTAL_LENGTH = 6000;

export type ValidationResult =
  | { ok: true; messages: ChatMessage[] }
  | { ok: false; error: string };

/** Validates the untrusted JSON body sent to POST /api/chat. */
export function validateChatRequest(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null || !("messages" in body)) {
    return { ok: false, error: "Request body must be an object with a 'messages' array." };
  }
  const { messages } = body as { messages: unknown };
  if (!Array.isArray(messages) || messages.length === 0) {
    return { ok: false, error: "'messages' must be a non-empty array." };
  }
  if (messages.length > MAX_MESSAGES) {
    return { ok: false, error: `At most ${MAX_MESSAGES} messages are allowed.` };
  }

  const parsed: ChatMessage[] = [];
  for (const m of messages) {
    if (typeof m !== "object" || m === null) {
      return { ok: false, error: "Each message must be an object." };
    }
    const { role, content } = m as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") {
      return { ok: false, error: "Message role must be 'user' or 'assistant'." };
    }
    if (typeof content !== "string" || !content.trim()) {
      return { ok: false, error: "Message content must be a non-empty string." };
    }
    if (content.length > MAX_MESSAGE_LENGTH) {
      return { ok: false, error: `Messages must be at most ${MAX_MESSAGE_LENGTH} characters.` };
    }
    parsed.push({ role, content: content.trim() });
  }

  if (parsed.reduce((sum, m) => sum + m.content.length, 0) > MAX_TOTAL_LENGTH) {
    return { ok: false, error: `The conversation is too long (max ${MAX_TOTAL_LENGTH} characters). Start a new chat.` };
  }
  if (parsed[parsed.length - 1].role !== "user") {
    return { ok: false, error: "The last message must come from the user." };
  }
  return { ok: true, messages: parsed };
}
