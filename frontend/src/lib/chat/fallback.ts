import { careerTotals, formatMetric, formatNumber, getLeaders } from "@/lib/stats";
import { FORMAT_LABELS, FORMATS, METRIC_LABELS, type Format, type Metric, type Player } from "@/lib/types";

/**
 * Keyword-based answers over the bundled dataset. Used when no OpenAI key is
 * configured or the OpenAI call fails, so the chat still works in a demo.
 */

const ALIASES: Record<string, string[]> = {
  "sachin-tendulkar": ["little master"],
  "muttiah-muralitharan": ["murali"],
  "ms-dhoni": ["mahi"],
  "virat-kohli": ["king kohli"],
  "james-anderson": ["jimmy"],
};

const MAX_PLAYERS_IN_ANSWER = 3;

function words(text: string): string[] {
  return text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

export function detectPlayers(question: string, players: Player[]): Player[] {
  const q = question.toLowerCase();
  const qWords = new Set(words(question));
  return players.filter((p) => {
    // Short tokens such as "MS" are too ambiguous to match on their own.
    const nameTokens = words(p.name).filter((t) => t.length >= 3);
    return (
      q.includes(p.name.toLowerCase()) ||
      nameTokens.some((t) => qWords.has(t)) ||
      (ALIASES[p.id] ?? []).some((alias) => q.includes(alias))
    );
  });
}

export function detectFormat(question: string): Format | undefined {
  const q = question.toLowerCase();
  if (/\bt20i?s?\b|\btwenty20\b/.test(q)) return "t20i";
  if (/\bodis?\b|\bone[- ]day/.test(q)) return "odi";
  if (/\btests?\b/.test(q)) return "test";
  return undefined;
}

/** Per-format records stored as text, e.g. "248*" or "9/51". */
export type RecordStat = "highestScore" | "bestBowling";

const RECORD_LABELS: Record<RecordStat, string> = {
  highestScore: "highest score",
  bestBowling: "best bowling",
};

export function detectRecord(question: string): RecordStat | undefined {
  const q = question.toLowerCase();
  if (/(highest|best|top) (individual )?score/.test(q)) return "highestScore";
  if (/best bowling|best figures/.test(q)) return "bestBowling";
  return undefined;
}

/** Stats people ask about that the dataset does not contain. */
export function asksForUnsupportedStat(question: string): boolean {
  return /economy|strike[- ]rate|fifties|\b50s\b|catches|stumpings|ducks/.test(question.toLowerCase());
}

export const UNSUPPORTED_TEXT =
  "Sorry, I don't have that stat. I can answer about matches, runs, batting and bowling averages, " +
  "hundreds, wickets, highest scores and best bowling figures.";

export function detectMetric(question: string): Metric | undefined {
  const q = question.toLowerCase();
  if (/bowling average/.test(q)) return "bowlingAverage";
  if (/batting average|\baverages?\b/.test(q)) return "battingAverage";
  if (/wicket/.test(q)) return "wickets";
  if (/centur|hundreds|\b100s\b|tons\b/.test(q)) return "hundreds";
  if (/\bruns?\b|scored|score/.test(q)) return "runs";
  if (/matches|games|caps|played/.test(q)) return "matches";
  return undefined;
}

function describeMetric(player: Player, metric: Metric, format?: Format): string {
  const formats = format ? [format] : FORMATS.filter((f) => player.stats[f]);
  const parts = formats.map((f) => {
    const stats = player.stats[f];
    if (!stats) return `no ${FORMAT_LABELS[f]} record`;
    return `${formatMetric(metric, stats[metric])} in ${FORMAT_LABELS[f]}s`;
  });
  return `${player.name} — ${METRIC_LABELS[metric].toLowerCase()}: ${parts.join(", ")}.`;
}

function describeRecord(player: Player, record: RecordStat, format?: Format): string {
  const formats = format ? [format] : FORMATS.filter((f) => player.stats[f]);
  const parts = formats.map((f) => {
    const value = player.stats[f]?.[record];
    if (!player.stats[f]) return `no ${FORMAT_LABELS[f]} record`;
    return `${value ?? "–"} in ${FORMAT_LABELS[f]}s`;
  });
  return `${player.name} — ${RECORD_LABELS[record]}: ${parts.join(", ")}.`;
}

function describePlayer(player: Player): string {
  const totals = careerTotals(player);
  const status = player.active ? "an active" : "a retired";
  return (
    `${player.name} is ${status} ${player.role.toLowerCase()} from ${player.country}. ` +
    `Across formats: ${formatNumber(totals.matches)} matches, ${formatNumber(totals.runs)} runs, ` +
    `${formatNumber(totals.hundreds)} hundreds and ${formatNumber(totals.wickets)} wickets. ` +
    `Highlight: ${player.highlights[0]}.`
  );
}

function describeLeaders(players: Player[], metric: Metric, format: Format): string {
  const leaders = getLeaders(players, format, metric, 3);
  if (leaders.length === 0) {
    return `I don't have enough ${FORMAT_LABELS[format]} data to rank ${METRIC_LABELS[metric].toLowerCase()}.`;
  }
  const list = leaders
    .map((l, i) => `${i + 1}. ${l.player.name} (${formatMetric(metric, l.value)})`)
    .join(", ");
  return `Top ${METRIC_LABELS[metric].toLowerCase()} in ${FORMAT_LABELS[format]} cricket among the players I know: ${list}.`;
}

export const HELP_TEXT =
  "I can answer questions about the players in this app, for example: " +
  "\"How many ODI runs did Sachin Tendulkar score?\", " +
  "\"Who has the most Test wickets?\" or \"Tell me about Jacques Kallis\".";

export function answerLocally(question: string, players: Player[]): string {
  // Checked first so "best economy" is not answered with a different stat.
  if (asksForUnsupportedStat(question)) return UNSUPPORTED_TEXT;

  const matched = detectPlayers(question, players).slice(0, MAX_PLAYERS_IN_ANSWER);
  const record = detectRecord(question);
  const metric = detectMetric(question);
  const format = detectFormat(question);

  if (matched.length > 0) {
    return matched
      .map((p) => {
        if (record) return describeRecord(p, record, format);
        return metric ? describeMetric(p, metric, format) : describePlayer(p);
      })
      .join("\n");
  }

  if (record) {
    return `Name a player and I'll tell you their ${RECORD_LABELS[record]}, e.g. "Brian Lara's highest Test score".`;
  }

  if (metric) {
    const chosenFormat = format ?? "test";
    const note = format ? "" : " (Ask about ODI or T20I for other formats.)";
    return describeLeaders(players, metric, chosenFormat) + note;
  }

  return HELP_TEXT;
}
