"use client";

import { motion } from "framer-motion";
import { useCurrentPlayer, useVessels } from "@/hooks/use-game-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { VesselCard } from "@/components/fantasy/vessel-card";
import { formatNumber } from "@/lib/utils";
import { Trophy, Swords, Shield, Star, Award } from "lucide-react";

export default function ProfilePage() {
  const { data: player, isLoading } = useCurrentPlayer();
  const { data: vessels } = useVessels();

  if (isLoading || !player) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-purple-400">
        Loading profile...
      </div>
    );
  }

  const favoriteVessel = vessels?.find((v) => v.id === player.favoriteVesselId);
  const xpToNext = (player.level + 1) * 1000;
  const xpProgress = ((player.xp % 1000) / 1000) * 100;
  const winRate = player.stats.battlesWon + player.stats.battlesLost > 0
    ? Math.round((player.stats.battlesWon / (player.stats.battlesWon + player.stats.battlesLost)) * 100)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row items-start gap-8 mb-12"
      >
        <div
          className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-amber-500/30 flex-shrink-0"
          dangerouslySetInnerHTML={{ __html: player.avatar }}
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold font-[family-name:var(--font-cinzel)] text-amber-200">
            {player.username}
          </h1>
          <p className="text-purple-400 mt-1">{player.title}</p>
          <div className="flex gap-3 mt-3 flex-wrap">
            <Badge>Level {player.level}</Badge>
            <Badge variant="default">Rank #{player.rank}</Badge>
            <Badge variant="online">{formatNumber(player.gold)} Gold</Badge>
          </div>
          <div className="mt-4 max-w-md">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-purple-400">XP Progress</span>
              <span className="text-amber-200">{player.xp} / {xpToNext}</span>
            </div>
            <Progress value={xpProgress} />
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { label: "Battles Won", value: player.stats.battlesWon, icon: Swords, color: "text-red-400" },
          { label: "Vessels Conquered", value: player.stats.vesselsConquered, icon: Trophy, color: "text-amber-400" },
          { label: "Vessels Defended", value: player.stats.vesselsDefended, icon: Shield, color: "text-blue-400" },
          { label: "Win Rate", value: `${winRate}%`, icon: Star, color: "text-emerald-400" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <CardContent className="pt-5 text-center">
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-2`} />
                <p className="text-2xl font-bold text-amber-100">{stat.value}</p>
                <p className="text-xs text-purple-400">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" /> Achievements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {player.achievements.map((ach) => (
              <div
                key={ach.id}
                className={`flex items-center gap-3 p-3 rounded-lg border ${
                  ach.unlockedAt
                    ? "border-amber-500/30 bg-amber-950/20"
                    : "border-purple-500/10 bg-slate-900/40 opacity-50"
                }`}
              >
                <span className="text-2xl">{ach.icon}</span>
                <div>
                  <p className="font-semibold text-amber-100">{ach.name}</p>
                  <p className="text-xs text-purple-400">{ach.description}</p>
                </div>
                {ach.unlockedAt && (
                  <Badge variant="online" className="ml-auto text-[10px]">Unlocked</Badge>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Favorite Vessel */}
        <div>
          <h2 className="text-xl font-bold text-amber-200 mb-4 font-[family-name:var(--font-cinzel)]">
            Favorite Vessel
          </h2>
          {favoriteVessel ? (
            <VesselCard vessel={favoriteVessel} />
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-purple-400">
                No favorite vessel selected
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
