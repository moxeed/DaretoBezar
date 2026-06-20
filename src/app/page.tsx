"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { VesselCard } from "@/components/fantasy/vessel-card";
import { useVessels } from "@/hooks/use-game-data";
import { Swords, Shield, Sparkles, Crown, Users, BookOpen } from "lucide-react";

const floatingVessels = [
  { delay: 0, x: "10%", y: "20%" },
  { delay: 1, x: "80%", y: "15%" },
  { delay: 2, x: "70%", y: "60%" },
  { delay: 0.5, x: "15%", y: "70%" },
  { delay: 1.5, x: "50%", y: "10%" },
];

export default function LandingPage() {
  const { data: vessels } = useVessels();
  const featured = vessels?.slice(0, 6) ?? [];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4">
        {floatingVessels.map((v, i) => (
          <motion.div
            key={i}
            className="absolute opacity-20 pointer-events-none"
            style={{ left: v.x, top: v.y }}
            animate={{ y: [0, -30, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6 + i, repeat: Infinity, delay: v.delay }}
          >
            <div className="w-16 h-20 bg-gradient-to-b from-purple-500/30 to-amber-500/20 rounded-full blur-sm" />
          </motion.div>
        ))}

        <div className="text-center max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 text-sm px-4 py-1">
              <Sparkles className="w-3 h-3 mr-1" /> Fantasy Collectible Game
            </Badge>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-[family-name:var(--font-cinzel)] mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-shimmer">DareTo Bezar</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-purple-300/80 mb-4 font-[family-name:var(--font-cinzel)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Put Your Cap On It
          </motion.p>

          <motion.p
            className="text-purple-400/60 max-w-2xl mx-auto mb-10 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Own magical vessels. Protect your caps. Challenge rivals in strategic duels.
            Every conquest becomes part of history forever.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Link href="/explore">
              <Button size="lg" variant="magical">
                <Swords className="w-5 h-5" /> Start Dueling
              </Button>
            </Link>
            <Link href="/inventory">
              <Button size="lg" variant="secondary">
                <Crown className="w-5 h-5" /> View Collection
              </Button>
            </Link>
            <Link href="/tutorial">
              <Button size="lg" variant="outline">
                <BookOpen className="w-5 h-5" /> Learn to Play
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Lore Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-cinzel)] text-amber-200 mb-4">
            The Realm of Caps & Vessels
          </h2>
          <p className="text-purple-300/70 max-w-3xl mx-auto text-lg leading-relaxed">
            In a world where magical vessels hold ancient power, ownership is marked by the cap upon each container.
            Challenge others, remove their caps through strategic card battles, and claim vessels as your own.
            Every vessel remembers its owners — your legend is written in cork and crystal.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: "Defend Your Caps",
              desc: "Build defensive decks with shields, traps, and guardians that protect even while you sleep.",
              color: "text-blue-400",
            },
            {
              icon: Swords,
              title: "Siege & Conquer",
              desc: "Attack with disarm cards, sabotage, tricks, and legendary siege weapons to break any seal.",
              color: "text-red-400",
            },
            {
              icon: Users,
              title: "Living History",
              desc: "Every vessel tracks its ownership lineage. Become part of a vessel's eternal lore.",
              color: "text-amber-400",
            },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="p-6 rounded-xl border border-purple-500/20 bg-gradient-to-b from-slate-900/60 to-purple-950/30 glow-border"
            >
              <feature.icon className={`w-10 h-10 ${feature.color} mb-4`} />
              <h3 className="text-xl font-bold text-amber-100 mb-2 font-[family-name:var(--font-cinzel)]">
                {feature.title}
              </h3>
              <p className="text-purple-300/60">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Vessels */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold font-[family-name:var(--font-cinzel)] text-amber-200 mb-8 text-center">
          Legendary Vessels
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {featured.map((vessel, i) => (
            <motion.div
              key={vessel.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <VesselCard vessel={vessel} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto p-10 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-900/20 to-purple-900/20"
        >
          <h2 className="text-3xl font-bold font-[family-name:var(--font-cinzel)] text-shimmer mb-4">
            Put Your Cap On It
          </h2>
          <p className="text-purple-300/70 mb-8">
            Join the realm. Collect vessels. Battle for glory. Become a Grand Bezar Master.
          </p>
          <Link href="/explore">
            <Button size="lg" variant="magical">
              Enter the Arena
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
