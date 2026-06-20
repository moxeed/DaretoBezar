import { NextResponse } from "next/server";
import { getGameDatabase } from "@/lib/mock-data/database";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = getGameDatabase();
  const vessel = db.vessels.find((v) => v.id === id);
  const cap = db.caps.find((c) => c.id === vessel?.capId);
  const owner = db.players.find((p) => p.id === vessel?.ownerId);
  if (!vessel) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ vessel, cap, owner });
}
