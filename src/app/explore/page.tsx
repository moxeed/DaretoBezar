"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePlayers, useSearchPlayers } from "@/hooks/use-game-data";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { VesselCard } from "@/components/fantasy/vessel-card";
import { useVessels } from "@/hooks/use-game-data";
import { Search, Swords, Circle } from "lucide-react";
import type { Player, Vessel } from "@/types/game";

function PlayerRow({ player, vessels }: { player: Player; vessels: Vessel[] | undefined }) {
  const playerVessels = vessels?.filter((v) => v.ownerId === player.id).slice(0, 3) ?? [];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-4 rounded-xl border border-purple-500/20 bg-slate-900/40 hover:bg-slate-900/60 transition-all"
    >
      <div className="flex items-center gap-4 flex-wrap">
        <div
          className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-purple-500/30"
          dangerouslySetInnerHTML={{ __html: player.avatar }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-amber-100 truncate">{player.username}</h3>
            <Badge variant={player.isOnline ? "online" : "offline"} className="text-[10px]">
              <Circle className={`w-2 h-2 mr-1 ${player.isOnline ? "fill-emerald-400" : "fill-slate-500"}`} />
              {player.isOnline ? "Online" : "Offline"}
            </Badge>
          </div>
          <p className="text-xs text-purple-400">{player.title} · Lv.{player.level}</p>
        </div>
        <div className="flex gap-2">
          {playerVessels.map((v) => (
            <Link key={v.id} href={`/vessel/${v.id}`}>
              <div
                className="w-10 h-12 opacity-70 hover:opacity-100 transition-opacity"
                dangerouslySetInnerHTML={{ __html: v.thumbnail }}
              />
            </Link>
          ))}
        </div>
        <Link href={`/explore?player=${player.id}`}>
          <Button size="sm" variant="destructive">
            <Swords className="w-3 h-3" /> Challenge
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "online">("all");
  const { data: players, isLoading } = usePlayers();
  const { data: searchResults } = useSearchPlayers(search);
  const { data: vessels } = useVessels();

  const displayed: Player[] | undefined = search.length > 0
    ? searchResults
    : filter === "online"
      ? players?.filter((p) => p.isOnline)
      : players;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-cinzel)] text-amber-200 mb-2">
          Explore Players
        </h1>
        <p className="text-purple-400/70 mb-8">
          Find rivals, inspect their vessels, and challenge them to cap battles.
        </p>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
          <Input
            placeholder="Search players by name or title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "secondary"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            All Players
          </Button>
          <Button
            variant={filter === "online" ? "default" : "secondary"}
            size="sm"
            onClick={() => setFilter("online")}
          >
            Online Now
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-3">
          {isLoading ? (
            <div className="text-purple-400 text-center py-12">Summoning players...</div>
          ) : (
            displayed?.map((player) => (
              <PlayerRow key={player.id} player={player} vessels={vessels} />
            ))
          )}
        </div>

        <div>
          <Card glow>
            <CardContent className="pt-5">
              <h3 className="font-bold text-amber-200 mb-4 font-[family-name:var(--font-cinzel)]">
                Featured Vessels
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {vessels?.slice(0, 4).map((v) => (
                  <VesselCard key={v.id} vessel={v} showChallenge />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
