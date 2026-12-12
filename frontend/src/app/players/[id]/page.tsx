import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPlayer, getPlayers } from "@/lib/players";
import { careerTotals, formatMetric, formatNumber } from "@/lib/stats";
import { FORMAT_LABELS, FORMATS } from "@/lib/types";

export function generateStaticParams() {
  return getPlayers().map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/players/[id]">): Promise<Metadata> {
  const { id } = await params;
  const player = getPlayer(id);
  return { title: player ? `${player.name} | Cricket Stars` : "Player not found | Cricket Stars" };
}

export default async function PlayerPage({ params }: PageProps<"/players/[id]">) {
  const { id } = await params;
  const player = getPlayer(id);
  if (!player) notFound();

  const totals = careerTotals(player);
  const formats = FORMATS.filter((f) => player.stats[f]);

  return (
    <article className="space-y-8">
      <Link href="/" className="text-sm text-emerald-600 hover:underline">
        ← All players
      </Link>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">{player.name}</h1>
        <p className="text-zinc-500">
          {player.country} · {player.role} · {player.active ? "Active" : "Retired"}
        </p>
        <p className="max-w-2xl text-zinc-700 dark:text-zinc-300">{player.bio}</p>
      </header>

      <section aria-label="Career totals" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {(
          [
            ["Matches", totals.matches],
            ["Runs", totals.runs],
            ["Hundreds", totals.hundreds],
            ["Wickets", totals.wickets],
          ] as const
        ).map(([label, value]) => (
          <div key={label} className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-500">{label} (all formats)</p>
            <p className="font-mono text-2xl font-semibold">{formatNumber(value)}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="formats-heading" className="space-y-3">
        <h2 id="formats-heading" className="text-xl font-semibold">
          By format
        </h2>
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50 text-left text-zinc-500 dark:bg-zinc-800">
              <tr>
                <th className="px-4 py-2">Format</th>
                <th className="px-4 py-2 text-right">Matches</th>
                <th className="px-4 py-2 text-right">Runs</th>
                <th className="px-4 py-2 text-right">Bat avg</th>
                <th className="px-4 py-2 text-right">100s</th>
                <th className="px-4 py-2 text-right">HS</th>
                <th className="px-4 py-2 text-right">Wickets</th>
                <th className="px-4 py-2 text-right">Bowl avg</th>
                <th className="px-4 py-2 text-right">Best</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {formats.map((f) => {
                const s = player.stats[f]!;
                return (
                  <tr key={f} className="border-t border-zinc-100 dark:border-zinc-800">
                    <th scope="row" className="px-4 py-2 text-left font-sans font-medium">
                      {FORMAT_LABELS[f]}
                    </th>
                    <td className="px-4 py-2 text-right">{formatMetric("matches", s.matches)}</td>
                    <td className="px-4 py-2 text-right">{formatMetric("runs", s.runs)}</td>
                    <td className="px-4 py-2 text-right">{formatMetric("battingAverage", s.battingAverage)}</td>
                    <td className="px-4 py-2 text-right">{s.hundreds}</td>
                    <td className="px-4 py-2 text-right">{s.highestScore}</td>
                    <td className="px-4 py-2 text-right">{formatMetric("wickets", s.wickets)}</td>
                    <td className="px-4 py-2 text-right">{formatMetric("bowlingAverage", s.bowlingAverage)}</td>
                    <td className="px-4 py-2 text-right">{s.bestBowling ?? "–"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="highlights-heading" className="space-y-3">
        <h2 id="highlights-heading" className="text-xl font-semibold">
          Highlights
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
          {player.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
