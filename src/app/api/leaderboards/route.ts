import { NextResponse } from "next/server";
import { fetchLeaderboards } from "@/lib/api/game-api";

export async function GET() {
  const data = await fetchLeaderboards();
  return NextResponse.json(data);
}
