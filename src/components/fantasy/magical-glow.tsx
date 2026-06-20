"use client";

import { motion } from "framer-motion";
import type { Rarity } from "@/types/game";
import { RARITY_COLORS } from "@/types/game";
import { cn } from "@/lib/utils";

interface MagicalGlowProps {
  rarity?: Rarity;
  color?: string;
  intensity?: "low" | "medium" | "high";
  className?: string;
  children: React.ReactNode;
}

export function MagicalGlow({
  rarity,
  color,
  intensity = "medium",
  className,
  children,
}: MagicalGlowProps) {
  const glowColor = color ?? (rarity ? RARITY_COLORS[rarity] : "#a855f7");
  const blur = intensity === "low" ? "blur-md" : intensity === "high" ? "blur-2xl" : "blur-xl";
  const opacity = intensity === "low" ? "opacity-30" : intensity === "high" ? "opacity-70" : "opacity-50";

  return (
    <div className={cn("relative", className)}>
      <motion.div
        className={cn("absolute inset-0 rounded-xl", blur, opacity)}
        style={{ backgroundColor: glowColor }}
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
