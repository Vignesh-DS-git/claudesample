import { DATA_NOTE } from "@/data/players";
import type { Player } from "@/lib/types";

/** System prompt that grounds the model in the bundled dataset. */
export function buildSystemPrompt(players: Player[]): string {
  const dataset = players.map(({ name, country, role, active, highlights, stats }) => ({
    name,
    country,
    role,
    active,
    highlights,
    stats,
  }));

  return [
    "You are Cricket Stars, a friendly assistant inside a cricket statistics web app.",
    "Answer questions about cricket players and their statistics concisely (at most a short paragraph or a brief list).",
    "Use the dataset below as your primary source and quote its numbers exactly.",
    "If a question needs information that is not in the dataset, you may use general cricket knowledge, but say clearly that it is not from the app's data and may be out of date.",
    "If a question is not about cricket, politely say you can only help with cricket questions.",
    `Note: ${DATA_NOTE}`,
    "",
    "Dataset (JSON; averages are null where not meaningful):",
    JSON.stringify(dataset),
  ].join("\n");
}
