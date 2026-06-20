"use client";

import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VesselCard } from "@/components/fantasy/vessel-card";
import { InventoryCardTile } from "@/components/fantasy/inventory-card-tile";
import { useCurrentPlayer, useVessels } from "@/hooks/use-game-data";
import { useQuery } from "@tanstack/react-query";
import type { Cap, Card as GameCard } from "@/types/game";
import { Package, Crown, Layers, Gift } from "lucide-react";

export default function InventoryPage() {
  const { data: player } = useCurrentPlayer();
  const { data: allVessels } = useVessels();

  const { data: caps } = useQuery<Cap[]>({
    queryKey: ["playerCaps", player?.id],
    queryFn: async () => {
      const res = await fetch("/api/caps");
      const all = await res.json();
      return all.filter((c: Cap) => player?.capIds.includes(c.id));
    },
    enabled: !!player,
  });

  const { data: cards } = useQuery<GameCard[]>({
    queryKey: ["playerCards", player?.id],
    queryFn: async () => {
      const res = await fetch("/api/cards");
      const all = await res.json();
      return all.filter((c: GameCard) => player?.cardIds.includes(c.id));
    },
    enabled: !!player,
  });

  const myVessels = allVessels?.filter((v) => player?.vesselIds.includes(v.id)) ?? [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-cinzel)] text-amber-200 mb-2 flex items-center gap-3">
          <Package className="w-8 h-8" /> Inventory
        </h1>
        <p className="text-purple-400/70 mb-8">
          Your collection of vessels, caps, and battle cards.
        </p>
      </motion.div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Vessels", value: myVessels.length, icon: Package, color: "text-purple-400" },
          { label: "Caps", value: caps?.length ?? 0, icon: Crown, color: "text-amber-400" },
          { label: "Cards", value: cards?.length ?? 0, icon: Layers, color: "text-blue-400" },
          { label: "Gold", value: player?.gold ?? 0, icon: Gift, color: "text-emerald-400" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-5 flex items-center gap-3">
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
              <div>
                <p className="text-2xl font-bold text-amber-100">{stat.value}</p>
                <p className="text-xs text-purple-400">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="vessels">
        <TabsList className="mb-6">
          <TabsTrigger value="vessels">Vessels ({myVessels.length})</TabsTrigger>
          <TabsTrigger value="caps">Caps ({caps?.length ?? 0})</TabsTrigger>
          <TabsTrigger value="cards">Cards ({cards?.length ?? 0})</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
        </TabsList>

        <TabsContent value="vessels">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {myVessels.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <VesselCard vessel={v} />
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="caps">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {caps?.map((cap) => (
              <Card key={cap.id} glow>
                <CardContent className="pt-4 flex flex-col items-center">
                  <div dangerouslySetInnerHTML={{ __html: cap.svgArt }} />
                  <p className="text-sm font-semibold text-amber-100 mt-2 text-center truncate w-full">
                    {cap.name}
                  </p>
                  <Badge rarity={cap.rarity} className="mt-1 capitalize text-[10px]">
                    {cap.rarity}
                  </Badge>
                  <div className="text-[10px] text-purple-400 mt-2 space-y-0.5 w-full">
                    <p>DEF: {cap.defense} · MR: {cap.magicResistance}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cards">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {cards?.map((card) => (
              <InventoryCardTile key={card.id} card={card} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="rewards">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: "Victory Bonus", desc: "+500 Gold from last duel", type: "gold" },
              { name: "XP Boost", desc: "+250 XP earned", type: "xp" },
              { name: "Rare Card Pack", desc: "Unopened pack with 3 cards", type: "card" },
            ].map((reward) => (
              <Card key={reward.name} glow>
                <CardHeader>
                  <CardTitle className="text-base">{reward.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-purple-400">{reward.desc}</p>
                  <Badge className="mt-3 capitalize">{reward.type}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
