import { players } from "@/data/players";
import type { Player, PlayerSummary } from "./types";

/** Server-side access to the bundled dataset. Client components get data via props. */
export function getPlayers(): Player[] {
  return players;
}

export function getPlayer(id: string): Player | undefined {
  return players.find((p) => p.id === id);
}

/** Only the fields a player card needs, to keep client props small. */
export function toSummary({ id, name, country, role, active, stats }: Player): PlayerSummary {
  return { id, name, country, role, active, stats };
}
