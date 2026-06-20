import { NextRequest, NextResponse } from "next/server";
import { searchPlayers } from "@/lib/api/game-api";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  const results = await searchPlayers(q);
  return NextResponse.json(results);
}
