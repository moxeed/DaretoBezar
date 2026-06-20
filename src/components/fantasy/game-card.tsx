"use client";

import { motion } from "framer-motion";
import type { Card as GameCard } from "@/types/game";
import { RARITY_COLORS } from "@/types/game";
import { cn } from "@/lib/utils";
import { CardStatBadges } from "./card-stat-badges";

interface GameCardDisplayProps {
  card: GameCard;
  playable?: boolean;
  selected?: boolean;
  onClick?: () => void;
  size?: "xs" | "sm" | "md" | "lg" | "fill";
  className?: string;
  disposeMode?: boolean;
}

export function GameCardDisplay({
  card,
  playable = false,
  selected = false,
  onClick,
  size = "md",
  className,
  disposeMode = false,
}: GameCardDisplayProps) {
  const sizeClasses = {
    xs: "w-[5.5rem] h-[8rem] shrink-0",
    sm: "w-32 h-[10.5rem] shrink-0",
    md: "w-36 h-52 shrink-0",
    lg: "w-44 h-60 shrink-0",
    fill: "w-full h-full min-w-0 min-h-0 max-w-full max-h-full shrink",
  };

  const textScale = size === "xs" || size === "fill";
  const compactStats = size === "xs" || size === "fill";

  return (
    <motion.div
      whileHover={
        (playable || disposeMode) && !textScale
          ? { y: -8, scale: 1.04 }
          : playable || disposeMode
            ? { scale: 1.03 }
            : { scale: 1.02 }
      }
      whileTap={playable || disposeMode ? { scale: 0.95 } : undefined}
      onClick={playable || disposeMode ? onClick : undefined}
      className={cn(
        sizeClasses[size],
        "relative rounded-xl border-2 overflow-hidden cursor-default transition-shadow",
        (playable || disposeMode) && "cursor-pointer",
        selected && "ring-2 ring-amber-400 shadow-lg shadow-amber-400/30",
        disposeMode && "ring-2 ring-red-400/70 shadow-lg shadow-red-500/20",
        className
      )}
      style={{ borderColor: RARITY_COLORS[card.rarity] }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{ background: `linear-gradient(135deg, ${RARITY_COLORS[card.rarity]}, transparent)` }}
      />
      <div className="relative h-full flex flex-col p-1.5 sm:p-2 bg-gradient-to-b from-slate-900/90 to-purple-950/90">
        <div className="flex justify-between items-start gap-0.5">
          <span
            className={cn(
              "font-bold text-amber-300 bg-slate-800/80 rounded-full flex items-center justify-center shrink-0",
              textScale ? "text-[8px] w-4 h-4" : "text-[10px] w-5 h-5"
            )}
          >
            {card.manaCost}
          </span>
          <span
            className={cn(
              "capitalize text-purple-400 truncate text-right",
              textScale ? "text-[7px]" : "text-[9px]"
            )}
          >
            {card.category}
          </span>
        </div>
        <div
          className={cn(
            "flex items-center justify-center [&>svg]:max-h-full [&>svg]:max-w-full",
            textScale ? "h-10 my-0.5" : "flex-1 min-h-[3rem]"
          )}
          dangerouslySetInnerHTML={{ __html: card.svgArt }}
        />
        <div className="mt-auto">
          <p
            className={cn(
              "font-bold text-amber-100 truncate",
              textScale ? "text-[8px]" : "text-[11px]"
            )}
          >
            {card.name}
          </p>
          <CardStatBadges card={card} compact={compactStats} />
          {!textScale && (
            <p className="text-[9px] text-purple-300/70 line-clamp-1 mt-0.5">{card.description}</p>
          )}
        </div>
      </div>
      {playable && (
        <motion.div
          className="absolute inset-0 border-2 border-amber-400/0 rounded-xl pointer-events-none"
          animate={{ borderColor: ["rgba(251,191,36,0)", "rgba(251,191,36,0.5)", "rgba(251,191,36,0)"] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}
