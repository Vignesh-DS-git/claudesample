import { describe, expect, it } from "vitest";
import { getPlayers } from "@/lib/players";
import { answerLocally, detectFormat, detectMetric, detectPlayers, detectRecord, HELP_TEXT, UNSUPPORTED_TEXT } from "./fallback";

const players = getPlayers();

describe("detectPlayers", () => {
  it("matches full names, surnames and aliases", () => {
    expect(detectPlayers("Sachin Tendulkar stats", players).map((p) => p.id)).toEqual(["sachin-tendulkar"]);
    expect(detectPlayers("how good was dhoni?", players).map((p) => p.id)).toEqual(["ms-dhoni"]);
    expect(detectPlayers("tell me about murali", players).map((p) => p.id)).toEqual(["muttiah-muralitharan"]);
  });
  it("does not match on partial words", () => {
    expect(detectPlayers("who is the best batter?", players)).toEqual([]);
  });
  it("finds several players for comparisons", () => {
    const ids = detectPlayers("Compare Kohli and Ponting", players).map((p) => p.id);
    expect(ids).toEqual(expect.arrayContaining(["virat-kohli", "ricky-ponting"]));
  });
});

describe("detectFormat", () => {
  it.each([
    ["most test wickets", "test"],
    ["ODI runs", "odi"],
    ["one-day hundreds", "odi"],
    ["T20I average", "t20i"],
    ["t20 runs", "t20i"],
    ["career runs", undefined],
  ])("%s -> %s", (q, expected) => {
    expect(detectFormat(q)).toBe(expected);
  });
});

describe("detectMetric", () => {
  it.each([
    ["how many wickets", "wickets"],
    ["most centuries", "hundreds"],
    ["bowling average", "bowlingAverage"],
    ["batting average", "battingAverage"],
    ["how many runs", "runs"],
    ["matches played", "matches"],
    ["hello", undefined],
  ])("%s -> %s", (q, expected) => {
    expect(detectMetric(q)).toBe(expected);
  });
});

describe("detectRecord", () => {
  it.each([
    ["highest score", "highestScore"],
    ["best individual score", "highestScore"],
    ["best bowling figures", "bestBowling"],
    ["most runs", undefined],
  ])("%s -> %s", (q, expected) => {
    expect(detectRecord(q)).toBe(expected);
  });
});

describe("answerLocally", () => {
  it("answers a player stat in one format", () => {
    expect(answerLocally("How many ODI runs did Sachin Tendulkar score?", players)).toBe(
      "Sachin Tendulkar — runs: 18,426 in ODIs.",
    );
  });

  it("lists every format the player played when no format is given", () => {
    const reply = answerLocally("Lara hundreds", players);
    expect(reply).toBe("Brian Lara — hundreds: 34 in Tests, 19 in ODIs.");
  });

  it("says when a player has no record in the format", () => {
    expect(answerLocally("Warne T20I wickets", players)).toContain("no T20I record");
  });

  it("summarises a player when no metric is given", () => {
    const reply = answerLocally("Tell me about Jacques Kallis", players);
    expect(reply).toContain("retired all-rounder from South Africa");
    expect(reply).toContain("Highlight:");
  });

  it("answers leaderboard questions", () => {
    expect(answerLocally("Who has the most Test wickets?", players)).toContain(
      "1. Muttiah Muralitharan (800)",
    );
  });

  it("defaults leaderboards to Tests and says so", () => {
    expect(answerLocally("most hundreds", players)).toContain("Ask about ODI or T20I");
  });

  it("answers highest score and best bowling from the record fields", () => {
    expect(answerLocally("What is Kohli's highest score in Tests?", players)).toBe(
      "Virat Kohli — highest score: 254* in Tests.",
    );
    expect(answerLocally("Murali best bowling in Tests", players)).toBe(
      "Muttiah Muralitharan — best bowling: 9/51 in Tests.",
    );
  });

  it("asks for a player when a record question names none", () => {
    expect(answerLocally("highest score ever?", players)).toContain("Name a player");
  });

  it("refuses stats the dataset does not have instead of answering a different one", () => {
    expect(answerLocally("Who has the best economy?", players)).toBe(UNSUPPORTED_TEXT);
    expect(answerLocally("Kohli strike rate in T20Is", players)).toBe(UNSUPPORTED_TEXT);
  });

  it("falls back to help text", () => {
    expect(answerLocally("what's the weather?", players)).toBe(HELP_TEXT);
  });
});
