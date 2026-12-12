import { describe, expect, it } from "vitest";
import { MAX_MESSAGE_LENGTH, MAX_MESSAGES, MAX_TOTAL_LENGTH, validateChatRequest } from "./validate";

const user = (content: string) => ({ role: "user", content });

describe("validateChatRequest", () => {
  it("accepts a valid conversation and trims content", () => {
    const result = validateChatRequest({
      messages: [user(" hi "), { role: "assistant", content: "hello" }, user("runs?")],
    });
    expect(result).toEqual({
      ok: true,
      messages: [
        { role: "user", content: "hi" },
        { role: "assistant", content: "hello" },
        { role: "user", content: "runs?" },
      ],
    });
  });

  it.each([
    ["null body", null],
    ["missing messages", {}],
    ["empty messages", { messages: [] }],
    ["non-array messages", { messages: "hi" }],
    ["bad role", { messages: [{ role: "system", content: "x" }] }],
    ["blank content", { messages: [user("   ")] }],
    ["non-string content", { messages: [{ role: "user", content: 42 }] }],
    ["too long", { messages: [user("x".repeat(MAX_MESSAGE_LENGTH + 1))] }],
    ["too many", { messages: Array.from({ length: MAX_MESSAGES + 1 }, () => user("x")) }],
    [
      "too long in total",
      { messages: Array.from({ length: Math.ceil(MAX_TOTAL_LENGTH / MAX_MESSAGE_LENGTH) + 1 }, () => user("x".repeat(MAX_MESSAGE_LENGTH))) },
    ],
    ["last not user", { messages: [user("q"), { role: "assistant", content: "a" }] }],
  ])("rejects %s", (_name, body) => {
    expect(validateChatRequest(body).ok).toBe(false);
  });
});
