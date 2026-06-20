"use client";

import { cn } from "@/lib/utils";
import { getCardDisplayStats } from "@/lib/card-stats";
import type { Card as GameCard } from "@/types/game";

interface CardStatBadgesProps {
  card: GameCard;
  compact?: boolean;
}

function StatCell({
  label,
  value,
  color,
  compact,
  signed,
}: {
  label: string;
  value: number;
  color: string;
  compact?: boolean;
  signed?: boolean;
}) {
  const display =
    signed && value > 0 ? `+${value}` : signed && value < 0 ? `${value}` : value;

  return (
    <div
      className={cn(
        "flex flex-col items-center rounded bg-slate-950/60 border border-slate-700/50",
        compact ? "px-0.5 py-0.5 min-w-[1.4rem]" : "px-1.5 py-1 min-w-[2rem]"
      )}
    >
      <span className={cn("font-bold uppercase opacity-60", color, compact ? "text-[5px]" : "text-[7px]")}>
        {label}
      </span>
      <span className={cn("font-bold tabular-nums", color, compact ? "text-[8px]" : "text-[10px]")}>
        {display}
      </span>
    </div>
  );
}

export function CardStatBadges({ card, compact }: CardStatBadgesProps) {
  const stats = getCardDisplayStats(card);

  if (stats.heal && stats.heal > 0) {
    return (
      <div className={cn("flex justify-center gap-0.5", compact ? "mt-0.5" : "mt-1")}>
        <StatCell label="DEF" value={stats.defense} color="text-blue-300" compact={compact} signed />
        <StatCell label="HEAL" value={stats.heal} color="text-emerald-300" compact={compact} />
        <StatCell label="MR" value={stats.magicResistance} color="text-purple-300" compact={compact} signed />
      </div>
    );
  }

  return (
    <div className={cn("flex justify-center gap-0.5", compact ? "mt-0.5" : "mt-1")}>
      <StatCell label="DMG" value={stats.damage} color="text-red-300" compact={compact} />
      <StatCell
        label="DEF"
        value={stats.defense}
        color={stats.defense < 0 ? "text-orange-300" : "text-blue-300"}
        compact={compact}
        signed={stats.defense !== 0}
      />
      <StatCell label="MR" value={stats.magicResistance} color="text-purple-300" compact={compact} signed />
    </div>
  );
}
