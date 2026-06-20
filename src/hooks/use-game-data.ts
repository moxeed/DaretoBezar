"use client";

import { useQuery } from "@tanstack/react-query";
import type { Player, Vessel } from "@/types/game";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export function usePlayers() {
  return useQuery<Player[]>({
    queryKey: ["players"],
    queryFn: () => fetchJson<Player[]>("/api/players"),
  });
}

export function usePlayer(id: string) {
  return useQuery<Player>({
    queryKey: ["player", id],
    queryFn: () => fetchJson<Player>(`/api/players/${id}`),
    enabled: !!id,
  });
}

export function useVessels() {
  return useQuery<Vessel[]>({
    queryKey: ["vessels"],
    queryFn: () => fetchJson<Vessel[]>("/api/vessels"),
  });
}

export function useVessel(id: string) {
  return useQuery({
    queryKey: ["vessel", id],
    queryFn: () => fetchJson(`/api/vessels/${id}`),
    enabled: !!id,
  });
}

export function useCurrentPlayer() {
  return useQuery<Player>({
    queryKey: ["currentPlayer"],
    queryFn: () => fetchJson<Player>("/api/players/me"),
  });
}

interface LeaderboardData {
  topAttackers: Array<{ rank: number; playerId: string; username: string; title: string; value: number; avatar: string }>;
  topDefenders: Array<{ rank: number; playerId: string; username: string; title: string; value: number; avatar: string }>;
  mostValuable: Array<{ rank: number; vesselId: string; name: string; value: number; ownerName: string; rarity: string }>;
  rarestCaps: Array<{ rank: number; capId: string; name: string; rarity: string; ownerName: string }>;
}

export function useLeaderboards() {
  return useQuery<LeaderboardData>({
    queryKey: ["leaderboards"],
    queryFn: () => fetchJson<LeaderboardData>("/api/leaderboards"),
  });
}

export function useSearchPlayers(query: string) {
  return useQuery<Player[]>({
    queryKey: ["searchPlayers", query],
    queryFn: () => fetchJson<Player[]>(`/api/players/search?q=${encodeURIComponent(query)}`),
    enabled: query.length > 0,
  });
}
