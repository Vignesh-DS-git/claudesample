"use client";

import Link from "next/link";
import { useState } from "react";
import { formatMetric, searchPlayers } from "@/lib/stats";
import { FORMAT_LABELS, FORMATS, type Format, type PlayerSummary } from "@/lib/types";

export function PlayerExplorer({ players }: { players: PlayerSummary[] }) {
  const [query, setQuery] = useState("");
  const [format, setFormat] = useState<Format>("test");
  const visible = searchPlayers(players, query);

  return (
    <section aria-labelledby="players-heading" className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="players-heading" className="text-xl font-semibold">
          Players
        </h2>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, country or role"
            aria-label="Search players"
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900 sm:w-64"
          />
          <div role="group" aria-label="Format" className="inline-flex rounded-lg border border-zinc-300 p-0.5 dark:border-zinc-700">
            {FORMATS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFormat(f)}
                aria-pressed={format === f}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  format === f
                    ? "bg-emerald-600 text-white"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                }`}
              >
                {FORMAT_LABELS[f]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-zinc-500">No players match “{query}”.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((player) => (
            <li key={player.id}>
              <PlayerCard player={player} format={format} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function PlayerCard({ player, format }: { player: PlayerSummary; format: Format }) {
  const stats = player.stats[format];
  const isBowler = player.role === "Bowler";

  return (
    <Link
      href={`/players/${player.id}`}
      className="block h-full rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-emerald-500 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold">{player.name}</h3>
          <p className="text-sm text-zinc-500">
            {player.country} · {player.role}
          </p>
        </div>
        {player.active && (
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">
            Active
          </span>
        )}
      </div>

      {stats ? (
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          <Stat label="Matches" value={formatMetric("matches", stats.matches)} />
          {isBowler ? (
            <>
              <Stat label="Wickets" value={formatMetric("wickets", stats.wickets)} />
              <Stat label="Bowl avg" value={formatMetric("bowlingAverage", stats.bowlingAverage)} />
            </>
          ) : (
            <>
              <Stat label="Runs" value={formatMetric("runs", stats.runs)} />
              <Stat label="Bat avg" value={formatMetric("battingAverage", stats.battingAverage)} />
            </>
          )}
        </dl>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">No {FORMAT_LABELS[format]} matches played.</p>
      )}
    </Link>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-zinc-50 py-2 dark:bg-zinc-800">
      <dt className="text-xs text-zinc-500">{label}</dt>
      <dd className="font-mono text-lg font-semibold">{value}</dd>
    </div>
  );
}
