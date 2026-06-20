"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ManaBarProps {
  current: number;
  max?: number;
  variant?: "attacker" | "defender";
  label?: string;
  className?: string;
}

export function SegmentedManaBar({
  current,
  max = 10,
  variant = "attacker",
  label = "Mana",
  className,
}: ManaBarProps) {
  const filledColor =
    variant === "attacker"
      ? "bg-gradient-to-t from-amber-600 to-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.6)]"
      : "bg-gradient-to-t from-blue-600 to-cyan-300 shadow-[0_0_8px_rgba(56,189,248,0.6)]";

  const emptyColor = "bg-slate-800/80 border border-slate-600/40";

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "text-xs font-semibold uppercase tracking-wider",
            variant === "attacker" ? "text-amber-300" : "text-cyan-300"
          )}
        >
          {label}
        </span>
        <span
          className={cn(
            "text-sm font-bold tabular-nums",
            variant === "attacker" ? "text-amber-200" : "text-cyan-200"
          )}
        >
          {current}
          <span className="text-purple-400/60 font-normal">/{max}</span>
        </span>
      </div>
      <div className="flex gap-0.5 sm:gap-1">
        {Array.from({ length: max }, (_, i) => {
          const filled = i < current;
          return (
            <motion.div
              key={i}
              className={cn(
                "flex-1 h-2.5 sm:h-4 rounded-sm transition-colors min-w-0",
                filled ? filledColor : emptyColor
              )}
              initial={false}
              animate={
                filled
                  ? { scaleY: 1, opacity: 1 }
                  : { scaleY: 0.85, opacity: 0.5 }
              }
              transition={{ duration: 0.25, delay: filled ? i * 0.03 : 0 }}
            />
          );
        })}
      </div>
    </div>
  );
}
