import { NextResponse } from "next/server";
import { getGameDatabase } from "@/lib/mock-data/database";

export async function GET() {
  const db = getGameDatabase();
  return NextResponse.json(db.vessels);
}
