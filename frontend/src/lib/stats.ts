/**
 * Pure helpers over player data. This module must not import the dataset, so
 * client components can use it without bundling every player.
 */
import type { Format, FormatStats, Metric, Player, PlayerSummary } from "./types";

/** Case-insensitive match on name, country or role. An empty query matches everyone. */
export function searchPlayers<T extends PlayerSummary>(players: T[], query: string): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return players;
  return players.filter((p) =>
    [p.name, p.country, p.role].some((field) => field.toLowerCase().includes(q)),
  );
}

/**
 * Minimum volume for an average to count in a leaderboard, so that a player
 * with one innings or a handful of wickets does not top the table.
 */
const QUALIFIERS: Partial<Record<Metric, (s: FormatStats) => boolean>> = {
  battingAverage: (s) => s.runs >= 1000,
  bowlingAverage: (s) => s.wickets >= 50,
};

/** Metrics where a lower value is better. */
const LOWER_IS_BETTER: ReadonlySet<Metric> = new Set(["bowlingAverage"]);

export interface LeaderEntry {
  player: Player;
  value: number;
}

/** Ranks players on one metric in one format, best first. */
export function getLeaders(
  players: Player[],
  format: Format,
  metric: Metric,
  limit = 3,
): LeaderEntry[] {
  const qualifies = QUALIFIERS[metric] ?? (() => true);
  const direction = LOWER_IS_BETTER.has(metric) ? 1 : -1;

  return players
    .flatMap((player) => {
      const stats = player.stats[format];
      const value = stats?.[metric];
      if (!stats || value == null || !qualifies(stats)) return [];
      // Counting stats of 0 (e.g. a batter's wickets) are not worth ranking.
      if (value === 0) return [];
      return [{ player, value }];
    })
    .sort((a, b) => direction * (a.value - b.value))
    .slice(0, limit);
}

/** Totals across every format the player has played. */
export function careerTotals(player: Player): Pick<FormatStats, "matches" | "runs" | "hundreds" | "wickets"> {
  return Object.values(player.stats).reduce(
    (acc, s) => ({
      matches: acc.matches + s.matches,
      runs: acc.runs + s.runs,
      hundreds: acc.hundreds + s.hundreds,
      wickets: acc.wickets + s.wickets,
    }),
    { matches: 0, runs: 0, hundreds: 0, wickets: 0 },
  );
}

export function formatNumber(value: number | null | undefined, fractionDigits = 0): string {
  if (value == null) return "–";
  return value.toLocaleString("en-US", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}

export function formatMetric(metric: Metric, value: number | null | undefined): string {
  const isAverage = metric === "battingAverage" || metric === "bowlingAverage";
  return formatNumber(value, isAverage ? 2 : 0);
}
