import { NextResponse } from "next/server";
import { getGameDatabase } from "@/lib/mock-data/database";

export async function GET() {
  const db = getGameDatabase();
  const player = db.players.find((p) => p.id === db.currentPlayerId);
  return NextResponse.json(player);
}
