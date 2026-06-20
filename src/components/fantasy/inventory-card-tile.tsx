"use client";

import type { Card as GameCard } from "@/types/game";
import { RARITY_COLORS } from "@/types/game";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CardStatBadges } from "./card-stat-badges";
import { getCardCategoryIcon } from "@/lib/card-icons";
import { cn } from "@/lib/utils";

interface InventoryCardTileProps {
  card: GameCard;
  className?: string;
}

export function InventoryCardTile({ card, className }: InventoryCardTileProps) {
  return (
    <Card
      glow
      className={cn("overflow-hidden", className)}
      style={{ borderColor: `${RARITY_COLORS[card.rarity]}40` }}
    >
      <CardContent className="pt-4 pb-4 flex flex-col items-center text-center gap-2">
        <div
          className="w-full flex items-center justify-center rounded-xl py-4"
          style={{
            background: `linear-gradient(135deg, ${RARITY_COLORS[card.rarity]}22, transparent)`,
          }}
        >
          <span className="text-5xl sm:text-6xl leading-none select-none" aria-hidden>
            {getCardCategoryIcon(card.category)}
          </span>
        </div>

        <div className="w-full space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[10px]">
            <span className="font-bold text-amber-300 bg-slate-800/80 rounded-full w-5 h-5 flex items-center justify-center shrink-0">
              {card.manaCost}
            </span>
            <span className="capitalize text-purple-400 truncate">{card.category}</span>
          </div>

          <p className="text-sm font-semibold text-amber-100 truncate w-full">{card.name}</p>

          <Badge rarity={card.rarity} className="capitalize text-[10px]">
            {card.rarity}
          </Badge>

          <CardStatBadges card={card} />
        </div>
      </CardContent>
    </Card>
  );
}
