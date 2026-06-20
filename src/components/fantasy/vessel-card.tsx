"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Vessel } from "@/types/game";
import { VESSEL_TYPE_LABELS } from "@/types/game";
import { Badge } from "@/components/ui/badge";
import { MagicalGlow } from "./magical-glow";
import { getVesselPower } from "@/lib/vessel-stats";
import { cn } from "@/lib/utils";

interface VesselCardProps {
  vessel: Vessel;
  ownerName?: string;
  showChallenge?: boolean;
  className?: string;
}

export function VesselCard({ vessel, ownerName, showChallenge, className }: VesselCardProps) {
  const power = getVesselPower(vessel);

  return (
    <MagicalGlow rarity={vessel.rarity} intensity="low">
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300 }}
        className={cn(
          "group relative overflow-hidden rounded-xl border border-purple-500/20 bg-gradient-to-b from-slate-900/80 to-purple-950/60 backdrop-blur-sm",
          className
        )}
      >
        <Link href={`/vessel/${vessel.id}`}>
          <div className="relative flex flex-col items-center p-4">
            <div
              className="w-full flex justify-center py-4 transition-transform group-hover:scale-110"
              dangerouslySetInnerHTML={{ __html: vessel.thumbnail || vessel.svgArt }}
            />
            <div className="flex items-center justify-center gap-2 w-full min-w-0">
              <h3 className="text-sm font-bold text-amber-100 truncate">{vessel.name}</h3>
              <span className="text-[10px] font-semibold text-orange-300 shrink-0 tabular-nums">
                Power {power}
              </span>
            </div>
            <p className="text-xs text-purple-400 mt-1">
              {VESSEL_TYPE_LABELS[vessel.type]}
            </p>
            <div className="flex gap-1.5 mt-2 flex-wrap justify-center">
              <Badge rarity={vessel.rarity} className="capitalize text-[10px]">
                {vessel.rarity}
              </Badge>
              <Badge variant="default" className="capitalize text-[10px]">
                {vessel.affinity}
              </Badge>
            </div>
            {ownerName && (
              <p className="text-xs text-purple-300/60 mt-2">Owned by {ownerName}</p>
            )}
          </div>
        </Link>
        {showChallenge && (
          <div className="absolute top-2 right-2">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50"
            />
          </div>
        )}
      </motion.div>
    </MagicalGlow>
  );
}
