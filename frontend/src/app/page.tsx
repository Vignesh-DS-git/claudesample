import { PlayerExplorer } from "@/components/PlayerExplorer";
import { StatLeaders } from "@/components/StatLeaders";
import { getPlayers, toSummary } from "@/lib/players";

export default function Home() {
  const players = getPlayers();

  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Cricket&apos;s greatest, by the numbers</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">
          Explore career stats for {players.length} cricket stars across Tests, ODIs and T20Is, or ask a question in
          the chat.
        </p>
      </section>
      <StatLeaders players={players} />
      <PlayerExplorer players={players.map(toSummary)} />
    </div>
  );
}
