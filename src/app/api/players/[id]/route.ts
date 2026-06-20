import { NextResponse } from "next/server";
import { getGameDatabase } from "@/lib/mock-data/database";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = getGameDatabase();
  const player = db.players.find((p) => p.id === id);
  if (!player) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(player);
}
