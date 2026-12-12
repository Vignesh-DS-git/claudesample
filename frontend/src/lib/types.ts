export const FORMATS = ["test", "odi", "t20i"] as const;
export type Format = (typeof FORMATS)[number];

export const FORMAT_LABELS: Record<Format, string> = {
  test: "Test",
  odi: "ODI",
  t20i: "T20I",
};

export type Role = "Batter" | "Bowler" | "All-rounder" | "Wicket-keeper batter";

export interface FormatStats {
  matches: number;
  runs: number;
  /** null when the player was never dismissed or the figure is not meaningful. */
  battingAverage: number | null;
  hundreds: number;
  highestScore: string;
  wickets: number;
  /** null when the player took no wickets. */
  bowlingAverage: number | null;
  bestBowling?: string;
}

export interface Player {
  id: string;
  name: string;
  country: string;
  role: Role;
  active: boolean;
  bio: string;
  highlights: string[];
  stats: Partial<Record<Format, FormatStats>>;
}

/** The fields shown on a player card. */
export type PlayerSummary = Pick<Player, "id" | "name" | "country" | "role" | "active" | "stats">;

/** Numeric stats that can be ranked. */
export type Metric = "runs" | "wickets" | "hundreds" | "matches" | "battingAverage" | "bowlingAverage";

export const METRIC_LABELS: Record<Metric, string> = {
  runs: "Runs",
  wickets: "Wickets",
  hundreds: "Hundreds",
  matches: "Matches",
  battingAverage: "Batting average",
  bowlingAverage: "Bowling average",
};

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

/** Who produced a chat reply: OpenAI, or the keyword fallback over local data. */
export type ChatSource = "openai" | "local";

export interface ChatResponse {
  reply: string;
  source: ChatSource;
}
