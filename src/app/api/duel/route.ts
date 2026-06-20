import { NextRequest, NextResponse } from "next/server";
import { getGameDatabase } from "@/lib/mock-data/database";
import { createDuel } from "@/lib/duel-engine";

export async function POST(req: NextRequest) {
  const { vesselId, attackerId } = await req.json();
  const db = getGameDatabase();
  const vessel = db.vessels.find((v) => v.id === vesselId);
  if (!vessel) return NextResponse.json({ error: "Vessel not found" }, { status: 404 });

  const cap = db.caps.find((c) => c.id === vessel.capId);
  const attacker = db.players.find((p) => p.id === attackerId);
  const defender = db.players.find((p) => p.id === vessel.ownerId);
  if (!cap || !attacker || !defender) {
    return NextResponse.json({ error: "Invalid duel params" }, { status: 400 });
  }

  const attackerCards = db.cards.filter((c) => attacker.attackDeck.includes(c.id));
  const defenderCards = db.cards.filter((c) => defender.defenseDeck.includes(c.id));

  const duel = createDuel({
    id: `duel-${Date.now()}`,
    vesselId,
    attackerId,
    defenderId: defender.id,
    attackerDeck: attackerCards.length > 0 ? attackerCards : db.cards.filter((c) => c.deckType === "attack").slice(0, 20),
    defenderDeck: defenderCards.length > 0 ? defenderCards : db.cards.filter((c) => c.deckType === "defense").slice(0, 20),
    capDurability: cap.durability,
    capDefense: cap.defense,
    capMagicResistance: cap.magicResistance,
  });

  return NextResponse.json(duel);
}
