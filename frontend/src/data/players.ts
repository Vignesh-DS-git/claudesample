import type { Player } from "@/lib/types";

/**
 * Bundled sample dataset for the prototype.
 *
 * Career figures are an approximate snapshot of men's international cricket and
 * are not updated live; figures for active players will drift over time.
 */
export const DATA_NOTE =
  "Sample data: approximate career figures for men's international cricket, not updated live.";

export const players: Player[] = [
  {
    id: "sachin-tendulkar",
    name: "Sachin Tendulkar",
    country: "India",
    role: "Batter",
    active: false,
    bio: "The 'Little Master' played international cricket for 24 years and holds the records for most runs in both Tests and ODIs.",
    highlights: [
      "First player to score 100 international centuries",
      "First man to score an ODI double century (200* v South Africa, 2010)",
      "Most Test matches played (200)",
    ],
    stats: {
      test: { matches: 200, runs: 15921, battingAverage: 53.78, hundreds: 51, highestScore: "248*", wickets: 46, bowlingAverage: 54.17, bestBowling: "3/10" },
      odi: { matches: 463, runs: 18426, battingAverage: 44.83, hundreds: 49, highestScore: "200*", wickets: 154, bowlingAverage: 44.48, bestBowling: "5/32" },
      t20i: { matches: 1, runs: 10, battingAverage: 10, hundreds: 0, highestScore: "10", wickets: 1, bowlingAverage: 12, bestBowling: "1/12" },
    },
  },
  {
    id: "virat-kohli",
    name: "Virat Kohli",
    country: "India",
    role: "Batter",
    active: true,
    bio: "A prolific run-chaser and former India captain, renowned for his consistency across all three formats.",
    highlights: [
      "Most ODI centuries (passed Tendulkar's 49 in the 2023 World Cup)",
      "Player of the Tournament at the 2014 and 2016 T20 World Cups",
      "Fastest to 8,000 through 13,000 ODI runs",
    ],
    stats: {
      test: { matches: 123, runs: 9230, battingAverage: 46.85, hundreds: 30, highestScore: "254*", wickets: 0, bowlingAverage: null },
      odi: { matches: 302, runs: 14181, battingAverage: 57.88, hundreds: 51, highestScore: "183", wickets: 5, bowlingAverage: 166.25, bestBowling: "1/13" },
      t20i: { matches: 125, runs: 4188, battingAverage: 48.69, hundreds: 1, highestScore: "122*", wickets: 4, bowlingAverage: 51.0, bestBowling: "1/13" },
    },
  },
  {
    id: "rohit-sharma",
    name: "Rohit Sharma",
    country: "India",
    role: "Batter",
    active: true,
    bio: "An elegant opener and India captain who led the side to the 2024 T20 World Cup title.",
    highlights: [
      "Highest individual ODI score: 264 v Sri Lanka (2014)",
      "Only player with three ODI double centuries",
      "Five T20I centuries",
    ],
    stats: {
      test: { matches: 67, runs: 4301, battingAverage: 40.57, hundreds: 12, highestScore: "212", wickets: 2, bowlingAverage: 112.0, bestBowling: "1/26" },
      odi: { matches: 273, runs: 11168, battingAverage: 48.76, hundreds: 32, highestScore: "264", wickets: 9, bowlingAverage: 57.11, bestBowling: "2/27" },
      t20i: { matches: 159, runs: 4231, battingAverage: 32.05, hundreds: 5, highestScore: "121*", wickets: 1, bowlingAverage: 113.0, bestBowling: "1/22" },
    },
  },
  {
    id: "ms-dhoni",
    name: "MS Dhoni",
    country: "India",
    role: "Wicket-keeper batter",
    active: false,
    bio: "A calm finisher and wicket-keeper who captained India to the 2007 T20 World Cup, the 2011 World Cup and the 2013 Champions Trophy.",
    highlights: [
      "Only captain to win all three ICC white-ball trophies",
      "Hit the winning six in the 2011 World Cup final",
      "Most stumpings in international cricket",
    ],
    stats: {
      test: { matches: 90, runs: 4876, battingAverage: 38.09, hundreds: 6, highestScore: "224", wickets: 0, bowlingAverage: null },
      odi: { matches: 350, runs: 10773, battingAverage: 50.57, hundreds: 10, highestScore: "183*", wickets: 1, bowlingAverage: 31.0, bestBowling: "1/14" },
      t20i: { matches: 98, runs: 1617, battingAverage: 37.6, hundreds: 0, highestScore: "56", wickets: 0, bowlingAverage: null },
    },
  },
  {
    id: "ricky-ponting",
    name: "Ricky Ponting",
    country: "Australia",
    role: "Batter",
    active: false,
    bio: "An aggressive No. 3 and captain who led Australia to back-to-back World Cup wins in 2003 and 2007.",
    highlights: [
      "Won three World Cups as a player (1999, 2003, 2007)",
      "Second-highest Test run-scorer of all time on retirement",
      "Most Test wins as a player (108)",
    ],
    stats: {
      test: { matches: 168, runs: 13378, battingAverage: 51.85, hundreds: 41, highestScore: "257", wickets: 5, bowlingAverage: 54.6, bestBowling: "1/0" },
      odi: { matches: 375, runs: 13704, battingAverage: 42.03, hundreds: 30, highestScore: "164", wickets: 3, bowlingAverage: 34.66, bestBowling: "1/12" },
      t20i: { matches: 17, runs: 401, battingAverage: 28.64, hundreds: 0, highestScore: "98*", wickets: 0, bowlingAverage: null },
    },
  },
  {
    id: "brian-lara",
    name: "Brian Lara",
    country: "West Indies",
    role: "Batter",
    active: false,
    bio: "A flamboyant left-hander who holds the record for the highest individual score in Test cricket.",
    highlights: [
      "Highest Test score: 400* v England (2004)",
      "Only player to reclaim the Test record score (375 in 1994, 400* in 2004)",
      "Highest first-class score: 501*",
    ],
    stats: {
      test: { matches: 131, runs: 11953, battingAverage: 52.88, hundreds: 34, highestScore: "400*", wickets: 0, bowlingAverage: null },
      odi: { matches: 299, runs: 10405, battingAverage: 40.48, hundreds: 19, highestScore: "169", wickets: 4, bowlingAverage: 15.25, bestBowling: "2/5" },
    },
  },
  {
    id: "jacques-kallis",
    name: "Jacques Kallis",
    country: "South Africa",
    role: "All-rounder",
    active: false,
    bio: "Widely regarded as the greatest all-rounder of the modern era, combining a huge run tally with nearly 600 international wickets.",
    highlights: [
      "Only player with 10,000+ runs and 250+ wickets in both Tests and ODIs",
      "45 Test centuries, third-most of all time",
      "Player of the Tournament at the 1998 ICC KnockOut Trophy",
    ],
    stats: {
      test: { matches: 166, runs: 13289, battingAverage: 55.37, hundreds: 45, highestScore: "224", wickets: 292, bowlingAverage: 32.65, bestBowling: "6/54" },
      odi: { matches: 328, runs: 11579, battingAverage: 44.36, hundreds: 17, highestScore: "139", wickets: 273, bowlingAverage: 31.79, bestBowling: "5/30" },
      t20i: { matches: 25, runs: 666, battingAverage: 35.05, hundreds: 0, highestScore: "73", wickets: 12, bowlingAverage: 27.66, bestBowling: "4/15" },
    },
  },
  {
    id: "muttiah-muralitharan",
    name: "Muttiah Muralitharan",
    country: "Sri Lanka",
    role: "Bowler",
    active: false,
    bio: "An off-spinner with a unique wrist action who is the leading wicket-taker in both Test and ODI cricket.",
    highlights: [
      "Most Test wickets: 800, taken with his final ball in Tests",
      "Most ODI wickets: 534",
      "67 five-wicket hauls in Tests",
    ],
    stats: {
      test: { matches: 133, runs: 1261, battingAverage: 11.67, hundreds: 0, highestScore: "67", wickets: 800, bowlingAverage: 22.72, bestBowling: "9/51" },
      odi: { matches: 350, runs: 674, battingAverage: 6.81, hundreds: 0, highestScore: "33*", wickets: 534, bowlingAverage: 23.08, bestBowling: "7/30" },
      t20i: { matches: 12, runs: 3, battingAverage: 1.5, hundreds: 0, highestScore: "2*", wickets: 13, bowlingAverage: 22.07, bestBowling: "3/29" },
    },
  },
  {
    id: "shane-warne",
    name: "Shane Warne",
    country: "Australia",
    role: "Bowler",
    active: false,
    bio: "The leg-spinner who revived the art of wrist spin, famous for the 'Ball of the Century' to Mike Gatting in 1993.",
    highlights: [
      "First bowler to 700 Test wickets",
      "Player of the Match in the 1999 World Cup final",
      "Named one of Wisden's five Cricketers of the Century",
    ],
    stats: {
      test: { matches: 145, runs: 3154, battingAverage: 17.32, hundreds: 0, highestScore: "99", wickets: 708, bowlingAverage: 25.41, bestBowling: "8/71" },
      odi: { matches: 194, runs: 1018, battingAverage: 13.05, hundreds: 0, highestScore: "55", wickets: 293, bowlingAverage: 25.73, bestBowling: "5/33" },
    },
  },
  {
    id: "james-anderson",
    name: "James Anderson",
    country: "England",
    role: "Bowler",
    active: false,
    bio: "A master of swing bowling and the most successful fast bowler in Test history, with a career spanning more than two decades.",
    highlights: [
      "Most Test wickets by a fast bowler: 704",
      "Second-most Test matches played (188)",
      "Took his 700th Test wicket in 2024",
    ],
    stats: {
      test: { matches: 188, runs: 1353, battingAverage: 8.91, hundreds: 0, highestScore: "81", wickets: 704, bowlingAverage: 26.45, bestBowling: "7/42" },
      odi: { matches: 194, runs: 273, battingAverage: 7.58, hundreds: 0, highestScore: "28", wickets: 269, bowlingAverage: 29.22, bestBowling: "5/23" },
      t20i: { matches: 19, runs: 1, battingAverage: null, hundreds: 0, highestScore: "1*", wickets: 18, bowlingAverage: 30.66, bestBowling: "3/23" },
    },
  },
];
