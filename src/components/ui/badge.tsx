import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { Rarity } from "@/types/game";
import { RARITY_COLORS } from "@/types/game";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-purple-900/60 text-purple-200 border border-purple-500/30",
        fire: "bg-red-900/40 text-red-200 border border-red-500/30",
        ice: "bg-blue-900/40 text-blue-200 border border-blue-500/30",
        nature: "bg-green-900/40 text-green-200 border border-green-500/30",
        online: "bg-emerald-900/40 text-emerald-300 border border-emerald-500/40",
        offline: "bg-slate-800/60 text-slate-400 border border-slate-600/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  rarity?: Rarity;
}

function Badge({ className, variant, rarity, style, ...props }: BadgeProps) {
  const rarityStyle = rarity
    ? {
        borderColor: RARITY_COLORS[rarity],
        color: RARITY_COLORS[rarity],
        backgroundColor: `${RARITY_COLORS[rarity]}15`,
        ...style,
      }
    : style;

  return (
    <div
      className={cn(badgeVariants({ variant }), className)}
      style={rarityStyle}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
