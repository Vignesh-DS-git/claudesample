import Link from "next/link";
import { formatMetric, getLeaders } from "@/lib/stats";
import { FORMAT_LABELS, METRIC_LABELS, type Format, type Metric, type Player } from "@/lib/types";

const BOARDS: { format: Format; metric: Metric }[] = [
  { format: "test", metric: "runs" },
  { format: "odi", metric: "runs" },
  { format: "test", metric: "wickets" },
  { format: "odi", metric: "hundreds" },
];

/** "Did you know" leaderboards computed from the dataset. */
export function StatLeaders({ players }: { players: Player[] }) {
  return (
    <section aria-labelledby="leaders-heading" className="space-y-4">
      <h2 id="leaders-heading" className="text-xl font-semibold">
        Stat leaders
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BOARDS.map(({ format, metric }) => {
          const leaders = getLeaders(players, format, metric, 3);
          return (
            <div
              key={`${format}-${metric}`}
              className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <h3 className="text-sm font-medium text-zinc-500">
                Most {FORMAT_LABELS[format]} {METRIC_LABELS[metric].toLowerCase()}
              </h3>
              <ol className="mt-3 space-y-2">
                {leaders.map(({ player, value }, i) => (
                  <li key={player.id} className="flex items-baseline justify-between gap-2 text-sm">
                    <Link href={`/players/${player.id}`} className="truncate hover:text-emerald-600">
                      <span className="mr-1 text-zinc-400">{i + 1}.</span>
                      {player.name}
                    </Link>
                    <span className={`font-mono ${i === 0 ? "text-lg font-semibold text-emerald-600" : ""}`}>
                      {formatMetric(metric, value)}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </div>
    </section>
  );
}
