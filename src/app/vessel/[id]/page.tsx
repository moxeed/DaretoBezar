"use client";

import { use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MagicalGlow } from "@/components/fantasy/magical-glow";
import { CustomizationWorkshop } from "@/features/customization/workshop";
import { AFFINITY_BONUS, VESSEL_TYPE_LABELS } from "@/types/game";
import { getVesselPower } from "@/lib/vessel-stats";
import { Swords, History, Shield, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/stores/game-store";

interface VesselDetail {
  vessel: import("@/types/game").Vessel;
  cap: import("@/types/game").Cap;
  owner: import("@/types/game").Player;
}

export default function VesselPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const setSelectedVessel = useGameStore((s) => s.setSelectedVessel);

  const { data, isLoading } = useQuery<VesselDetail>({
    queryKey: ["vesselDetail", id],
    queryFn: async () => {
      const res = await fetch(`/api/vessels/${id}`);
      if (!res.ok) throw new Error("Not found");
      return res.json();
    },
  });

  const handleChallenge = async () => {
    if (!data) return;
    setSelectedVessel(data.vessel);
    const res = await fetch("/api/duel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vesselId: data.vessel.id, attackerId: "player-0" }),
    });
    const duel = await res.json();
    sessionStorage.setItem("activeDuel", JSON.stringify(duel));
    router.push(`/duel/${duel.id}`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-2 border-amber-400 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!data) {
    return <div className="text-center py-20 text-purple-400">Vessel not found in the realm.</div>;
  }

  const { vessel, cap, owner } = data;
  const power = getVesselPower(vessel);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Artwork */}
        <MagicalGlow rarity={vessel.rarity} intensity="high">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative flex flex-col items-center p-8 rounded-2xl border border-purple-500/30 bg-slate-900/60"
          >
            <div
              className="w-64 h-80 animate-float"
              dangerouslySetInnerHTML={{ __html: vessel.svgArt }}
            />
            {cap && (
              <div className="absolute top-16 left-1/2 -translate-x-1/2 -translate-y-8">
                <div dangerouslySetInnerHTML={{ __html: cap.svgArt }} />
              </div>
            )}
            <div className="flex gap-2 mt-6 flex-wrap justify-center">
              <Badge rarity={vessel.rarity} className="capitalize">{vessel.rarity}</Badge>
              <Badge variant="default" className="capitalize">{vessel.affinity}</Badge>
              <Badge variant="default">{VESSEL_TYPE_LABELS[vessel.type]}</Badge>
            </div>
          </motion.div>
        </MagicalGlow>

        {/* Info */}
        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-cinzel)] text-amber-200">
                {vessel.name}
              </h1>
              <Badge variant="fire" className="text-sm tabular-nums">
                Power {power}
              </Badge>
            </div>
            <p className="text-purple-400 mt-2">
              Owned by{" "}
              <Link href={`/explore?player=${owner.id}`} className="text-amber-300 hover:underline">
                {owner.username}
              </Link>
              {" "}· {owner.title}
            </p>
            <p className="text-purple-300/70 mt-4 leading-relaxed">{vessel.lore}</p>
          </motion.div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-400" /> Cap Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cap && (
                <>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-purple-300">Durability</span>
                      <span className="text-amber-200">{cap.durability}/{cap.maxDurability}</span>
                    </div>
                    <Progress value={(cap.durability / cap.maxDurability) * 100} />
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 rounded-lg bg-slate-800/50">
                      <span className="text-purple-400">Defense</span>
                      <p className="text-xl font-bold text-amber-200">{cap.defense}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-800/50">
                      <span className="text-purple-400">Magic Resist</span>
                      <p className="text-xl font-bold text-amber-200">{cap.magicResistance}</p>
                    </div>
                  </div>
                  <p className="text-sm text-purple-300">
                    <Sparkles className="w-3 h-3 inline mr-1" />
                    {AFFINITY_BONUS[vessel.affinity]}
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button size="lg" variant="destructive" onClick={handleChallenge} className="flex-1">
              <Swords className="w-5 h-5" /> Challenge for Vessel
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs: History & Customization */}
      <Tabs defaultValue="history" className="mt-12">
        <TabsList>
          <TabsTrigger value="history">
            <History className="w-4 h-4 mr-1" /> Ownership History
          </TabsTrigger>
          <TabsTrigger value="customize">Customization</TabsTrigger>
          <TabsTrigger value="battles">Battle Records</TabsTrigger>
        </TabsList>

        <TabsContent value="history">
          <Card>
            <CardContent className="pt-6">
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-purple-500/30" />
                <div className="space-y-6">
                  {vessel.history.map((record, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="relative pl-10"
                    >
                      <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-amber-400 ring-4 ring-slate-900" />
                      <div className="p-4 rounded-lg bg-slate-800/40 border border-purple-500/10">
                        <p className="font-semibold text-amber-100">{record.playerName}</p>
                        <p className="text-sm text-purple-400">Cap: {record.capName}</p>
                        <p className="text-xs text-purple-500 mt-1">
                          {new Date(record.acquiredAt).toLocaleDateString()}
                          {record.lostAt && ` — ${new Date(record.lostAt).toLocaleDateString()}`}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customize">
          <CustomizationWorkshop vessel={vessel} cap={cap} />
        </TabsContent>

        <TabsContent value="battles">
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-lg bg-slate-800/40">
                  <p className="text-2xl font-bold text-amber-200">{vessel.battleCount}</p>
                  <p className="text-sm text-purple-400">Total Battles</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-800/40">
                  <p className="text-2xl font-bold text-red-400">{vessel.conquestCount}</p>
                  <p className="text-sm text-purple-400">Conquests</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-800/40">
                  <p className="text-2xl font-bold text-emerald-400">{vessel.value}</p>
                  <p className="text-sm text-purple-400">Value (Gold)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
