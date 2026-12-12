import { describe, expect, it } from "vitest";
import { getPlayer, getPlayers } from "./players";
import { careerTotals, formatMetric, getLeaders, searchPlayers } from "./stats";
import type { Player } from "./types";

const players = getPlayers();

describe("dataset", () => {
  it("has unique ids and at least one format per player", () => {
    const ids = players.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of players) expect(Object.keys(p.stats).length).toBeGreaterThan(0);
  });
});

describe("getPlayer", () => {
  it("finds a player by id", () => {
    expect(getPlayer("brian-lara")?.name).toBe("Brian Lara");
  });
  it("returns undefined for an unknown id", () => {
    expect(getPlayer("nobody")).toBeUndefined();
  });
});

describe("searchPlayers", () => {
  it("returns everyone for an empty query", () => {
    expect(searchPlayers(players, "  ")).toHaveLength(players.length);
  });
  it("matches name, country and role case-insensitively", () => {
    expect(searchPlayers(players, "KOHLI").map((p) => p.id)).toEqual(["virat-kohli"]);
    expect(searchPlayers(players, "australia").map((p) => p.id)).toEqual(["ricky-ponting", "shane-warne"]);
    expect(searchPlayers(players, "all-rounder").map((p) => p.id)).toEqual(["jacques-kallis"]);
  });
});

describe("getLeaders", () => {
  it("ranks Test runs highest first", () => {
    const leaders = getLeaders(players, "test", "runs", 3);
    expect(leaders.map((l) => l.player.id)).toEqual(["sachin-tendulkar", "ricky-ponting", "jacques-kallis"]);
    expect(leaders[0].value).toBe(15921);
  });

  it("ranks bowling average lowest first and requires 50 wickets", () => {
    const leaders = getLeaders(players, "test", "bowlingAverage", 10);
    expect(leaders[0].player.id).toBe("muttiah-muralitharan");
    expect(leaders.every((l) => (l.player.stats.test?.wickets ?? 0) >= 50)).toBe(true);
  });

  it("requires 1000 runs for batting average", () => {
    // Tendulkar's T20I average of 10 from one match must not qualify.
    const leaders = getLeaders(players, "t20i", "battingAverage", 20);
    expect(leaders.some((l) => l.player.id === "sachin-tendulkar")).toBe(false);
  });

  it("skips players without the format and zero counting stats", () => {
    const leaders = getLeaders(players, "t20i", "wickets", 20);
    expect(leaders.some((l) => l.player.id === "shane-warne")).toBe(false); // never played T20Is
    expect(leaders.some((l) => l.player.id === "ms-dhoni")).toBe(false); // 0 wickets
  });
});

describe("careerTotals", () => {
  it("sums every format", () => {
    const player = {
      stats: {
        test: { matches: 2, runs: 100, battingAverage: 50, hundreds: 1, highestScore: "60", wickets: 3, bowlingAverage: 20 },
        odi: { matches: 1, runs: 10, battingAverage: 10, hundreds: 0, highestScore: "10", wickets: 1, bowlingAverage: 30 },
      },
    } as unknown as Player;
    expect(careerTotals(player)).toEqual({ matches: 3, runs: 110, hundreds: 1, wickets: 4 });
  });
});

describe("formatMetric", () => {
  it("formats counts with separators and averages to two decimals", () => {
    expect(formatMetric("runs", 15921)).toBe("15,921");
    expect(formatMetric("battingAverage", 53.78)).toBe("53.78");
    expect(formatMetric("bowlingAverage", 51)).toBe("51.00");
    expect(formatMetric("battingAverage", null)).toBe("–");
  });
});
