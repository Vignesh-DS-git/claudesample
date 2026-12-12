"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { MAX_TOTAL_LENGTH } from "@/lib/chat/validate";
import type { ChatMessage, ChatResponse, ChatSource } from "@/lib/types";

/** How many earlier messages to send with each question, to keep requests small. */
const HISTORY_LIMIT = 10;

/** The most recent messages that fit the server's limits, starting with a user turn. */
function recentHistory(messages: ChatMessage[]): ChatMessage[] {
  const history = messages.slice(-HISTORY_LIMIT).map(({ role, content }) => ({ role, content }));
  while (
    history.length > 1 &&
    (history[0].role !== "user" || history.reduce((n, m) => n + m.content.length, 0) > MAX_TOTAL_LENGTH)
  ) {
    history.shift();
  }
  return history;
}

interface DisplayMessage extends ChatMessage {
  source?: ChatSource;
}

const SUGGESTIONS = [
  "Who has the most Test wickets?",
  "How many ODI hundreds does Virat Kohli have?",
  "Tell me about Jacques Kallis",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, pending]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || pending) return;

    const next: DisplayMessage[] = [...messages, { role: "user", content: question }];
    setMessages(next);
    setInput("");
    setError(null);
    setPending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: recentHistory(next) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
      const { reply, source } = data as ChatResponse;
      setMessages([...next, { role: "assistant", content: reply, source }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setPending(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 rounded-full bg-emerald-600 px-5 py-3 font-medium text-white shadow-lg hover:bg-emerald-700"
      >
        Ask about cricket
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Cricket chat"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      className="fixed inset-x-4 bottom-4 flex h-[32rem] max-h-[80vh] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96"
    >
      <header className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
        <h2 className="font-semibold">Ask Cricket Stars</h2>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="text-xl leading-none">
          ×
        </button>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-zinc-500">Ask anything about the players in this app. Try:</p>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => void send(s)}
                className="block w-full rounded-lg border border-zinc-200 px-3 py-2 text-left hover:border-emerald-500 dark:border-zinc-700"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div role="log" aria-label="Conversation" className="space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <div
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 ${
                  m.role === "user" ? "bg-emerald-600 text-white" : "bg-zinc-100 dark:bg-zinc-800"
                }`}
              >
                {m.content}
                {m.source === "local" && (
                  <p className="mt-1 text-xs text-zinc-500">Basic answer from local data (AI unavailable)</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {pending && (
          <p role="status" className="text-zinc-500">
            Thinking…
          </p>
        )}
        {error && (
          <p role="alert" className="text-red-600">
            {error}
          </p>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={onSubmit} className="flex gap-2 border-t border-zinc-200 p-3 dark:border-zinc-800">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question…"
          aria-label="Your question"
          autoFocus
          maxLength={1000}
          className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-950"
        />
        <button
          type="submit"
          disabled={pending || !input.trim()}
          className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}
