import { getGameDatabase } from "@/lib/mock-data/database";
import type { Player, Vessel, Cap, Card } from "@/types/game";

export async function fetchPlayers(): Promise<Player[]> {
  const db = getGameDatabase();
  return db.players;
}

export async function fetchPlayer(id: string): Promise<Player | undefined> {
  const db = getGameDatabase();
  return db.players.find((p) => p.id === id);
}

export async function fetchVessels(): Promise<Vessel[]> {
  const db = getGameDatabase();
  return db.vessels;
}

export async function fetchVessel(id: string): Promise<Vessel | undefined> {
  const db = getGameDatabase();
  return db.vessels.find((v) => v.id === id);
}

export async function fetchCaps(): Promise<Cap[]> {
  const db = getGameDatabase();
  return db.caps;
}

export async function fetchCap(id: string): Promise<Cap | undefined> {
  const db = getGameDatabase();
  return db.caps.find((c) => c.id === id);
}

export async function fetchCards(): Promise<Card[]> {
  const db = getGameDatabase();
  return db.cards;
}

export async function fetchCurrentPlayer(): Promise<Player> {
  const db = getGameDatabase();
  return db.players.find((p) => p.id === db.currentPlayerId)!;
}

export async function searchPlayers(query: string): Promise<Player[]> {
  const db = getGameDatabase();
  const q = query.toLowerCase();
  return db.players.filter(
    (p) =>
      p.username.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q)
  );
}

export async function fetchOnlinePlayers(): Promise<Player[]> {
  const db = getGameDatabase();
  return db.players.filter((p) => p.isOnline);
}

export async function fetchLeaderboards() {
  const db = getGameDatabase();
  const players = db.players;

  return {
    topAttackers: [...players]
      .sort((a, b) => b.stats.vesselsConquered - a.stats.vesselsConquered)
      .slice(0, 10)
      .map((p, i) => ({
        rank: i + 1,
        playerId: p.id,
        username: p.username,
        title: p.title,
        value: p.stats.vesselsConquered,
        avatar: p.avatar,
      })),
    topDefenders: [...players]
      .sort((a, b) => b.stats.vesselsDefended - a.stats.vesselsDefended)
      .slice(0, 10)
      .map((p, i) => ({
        rank: i + 1,
        playerId: p.id,
        username: p.username,
        title: p.title,
        value: p.stats.vesselsDefended,
        avatar: p.avatar,
      })),
    mostValuable: [...db.vessels]
      .sort((a, b) => b.value - a.value)
      .slice(0, 10)
      .map((v, i) => {
        const owner = players.find((p) => p.id === v.ownerId);
        return {
          rank: i + 1,
          vesselId: v.id,
          name: v.name,
          value: v.value,
          ownerName: owner?.username ?? "Unknown",
          rarity: v.rarity,
        };
      }),
    rarestCaps: [...db.caps]
      .filter((c) => c.rarity === "legendary" || c.rarity === "mythic")
      .sort((a, b) => {
        const order = { mythic: 0, legendary: 1, epic: 2, rare: 3, common: 4 };
        return order[a.rarity] - order[b.rarity];
      })
      .slice(0, 10)
      .map((c, i) => {
        const owner = players.find((p) => p.id === c.ownerId);
        return {
          rank: i + 1,
          capId: c.id,
          name: c.name,
          rarity: c.rarity,
          ownerName: owner?.username ?? "Unknown",
        };
      }),
  };
}
