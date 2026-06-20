"use client";

import { motion } from "framer-motion";
import { useLeaderboards } from "@/hooks/use-game-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Swords, Shield, Gem, Crown } from "lucide-react";

function RankRow({
  rank,
  name,
  value,
  avatar,
  subtitle,
  rarity,
}: {
  rank: number;
  name: string;
  value: number | string;
  avatar?: string;
  subtitle?: string;
  rarity?: string;
}) {
  const medalColors = ["text-amber-400", "text-slate-300", "text-amber-600"];

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: rank * 0.05 }}
      className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-800/40 transition-colors"
    >
      <span className={`text-lg font-bold w-8 text-center ${rank <= 3 ? medalColors[rank - 1] : "text-purple-400"}`}>
        {rank <= 3 ? ["🥇", "🥈", "🥉"][rank - 1] : `#${rank}`}
      </span>
      {avatar && (
        <div
          className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0"
          dangerouslySetInnerHTML={{ __html: avatar }}
        />
      )}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-amber-100 truncate">{name}</p>
        {subtitle && <p className="text-xs text-purple-400">{subtitle}</p>}
      </div>
      <div className="text-right">
        <p className="font-bold text-amber-200">{value}</p>
        {rarity && <Badge rarity={rarity as import("@/types/game").Rarity} className="text-[10px] capitalize">{rarity}</Badge>}
      </div>
    </motion.div>
  );
}

export default function LeaderboardsPage() {
  const { data, isLoading } = useLeaderboards();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-purple-400">
        Consulting the ancient rankings...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-cinzel)] text-amber-200 mb-2 flex items-center gap-3">
          <Trophy className="w-8 h-8" /> Leaderboards
        </h1>
        <p className="text-purple-400/70 mb-8">
          The greatest cappers and conquerors of the realm.
        </p>
      </motion.div>

      <Tabs defaultValue="attackers">
        <TabsList className="mb-6 flex-wrap">
          <TabsTrigger value="attackers">
            <Swords className="w-4 h-4 mr-1" /> Top Attackers
          </TabsTrigger>
          <TabsTrigger value="defenders">
            <Shield className="w-4 h-4 mr-1" /> Top Defenders
          </TabsTrigger>
          <TabsTrigger value="vessels">
            <Gem className="w-4 h-4 mr-1" /> Most Valuable
          </TabsTrigger>
          <TabsTrigger value="caps">
            <Crown className="w-4 h-4 mr-1" /> Rarest Caps
          </TabsTrigger>
        </TabsList>

        <TabsContent value="attackers">
          <Card glow>
            <CardHeader>
              <CardTitle>Top Attackers</CardTitle>
            </CardHeader>
            <CardContent>
              {data?.topAttackers.map((entry) => (
                <RankRow
                  key={entry.playerId}
                  rank={entry.rank}
                  name={entry.username}
                  value={`${entry.value} conquests`}
                  avatar={entry.avatar}
                  subtitle={entry.title}
                />
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="defenders">
          <Card glow>
            <CardHeader>
              <CardTitle>Top Defenders</CardTitle>
            </CardHeader>
            <CardContent>
              {data?.topDefenders.map((entry) => (
                <RankRow
                  key={entry.playerId}
                  rank={entry.rank}
                  name={entry.username}
                  value={`${entry.value} defended`}
                  avatar={entry.avatar}
                  subtitle={entry.title}
                />
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vessels">
          <Card glow>
            <CardHeader>
              <CardTitle>Most Valuable Vessels</CardTitle>
            </CardHeader>
            <CardContent>
              {data?.mostValuable.map((entry) => (
                <RankRow
                  key={entry.vesselId}
                  rank={entry.rank}
                  name={entry.name}
                  value={`${entry.value} gold`}
                  subtitle={`Owned by ${entry.ownerName}`}
                  rarity={entry.rarity}
                />
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="caps">
          <Card glow>
            <CardHeader>
              <CardTitle>Rarest Caps</CardTitle>
            </CardHeader>
            <CardContent>
              {data?.rarestCaps.map((entry) => (
                <RankRow
                  key={entry.capId}
                  rank={entry.rank}
                  name={entry.name}
                  value={entry.rarity}
                  subtitle={`Owned by ${entry.ownerName}`}
                  rarity={entry.rarity}
                />
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
