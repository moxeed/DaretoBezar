"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import type { DuelLogEntry } from "@/types/game";
import {
  Swords,
  Shield,
  Zap,
  Heart,
  Sparkles,
  Trophy,
} from "lucide-react";
import { cn } from "@/lib/utils";

const TYPE_CONFIG: Record<
  DuelLogEntry["type"],
  {
    icon: typeof Swords;
    label: string;
    badgeClass: string;
    glow: string;
    particle: string;
  }
> = {
  attack: {
    icon: Swords,
    label: "Attack",
    badgeClass: "bg-red-900/60 text-red-200 border-red-500/40",
    glow: "shadow-red-500/40",
    particle: "#ef4444",
  },
  defense: {
    icon: Shield,
    label: "Defense",
    badgeClass: "bg-blue-900/60 text-blue-200 border-blue-500/40",
    glow: "shadow-blue-500/40",
    particle: "#3b82f6",
  },
  trap: {
    icon: Zap,
    label: "Trap",
    badgeClass: "bg-yellow-900/60 text-yellow-200 border-yellow-500/40",
    glow: "shadow-yellow-500/40",
    particle: "#eab308",
  },
  heal: {
    icon: Heart,
    label: "Recovery",
    badgeClass: "bg-emerald-900/60 text-emerald-200 border-emerald-500/40",
    glow: "shadow-emerald-500/40",
    particle: "#22c55e",
  },
  system: {
    icon: Sparkles,
    label: "System",
    badgeClass: "bg-purple-900/60 text-purple-200 border-purple-500/40",
    glow: "shadow-purple-500/40",
    particle: "#a855f7",
  },
  victory: {
    icon: Trophy,
    label: "Victory",
    badgeClass: "bg-amber-900/60 text-amber-200 border-amber-500/40",
    glow: "shadow-amber-500/40",
    particle: "#fbbf24",
  },
};

const ACTOR_LABELS: Record<DuelLogEntry["actor"], string> = {
  attacker: "You",
  defender: "Defender",
  system: "System",
};

const ACTOR_BADGE_CLASS: Record<DuelLogEntry["actor"], string> = {
  attacker: "bg-amber-950/80 text-amber-200 border-amber-500/30",
  defender: "bg-blue-950/80 text-blue-200 border-blue-500/30",
  system: "bg-purple-950/80 text-purple-200 border-purple-500/30",
};

function formatEntryMeta(entry: DuelLogEntry): string | null {
  const parts: string[] = [];
  if (entry.cardName) parts.push(entry.cardName);
  if (entry.damage !== undefined && entry.damage > 0) {
    parts.push(`−${Math.round(entry.damage)} HP`);
  }
  return parts.length > 0 ? parts.join(" · ") : null;
}

function FloatingParticles({ color, active }: { color: string; active: boolean }) {
  if (!active) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 8 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{ backgroundColor: color, left: "50%", top: "50%" }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{
            x: Math.cos((i / 8) * Math.PI * 2) * 40,
            y: Math.sin((i / 8) * Math.PI * 2) * 40,
            opacity: 0,
            scale: 0,
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

function EffectBadge({
  entry,
  prominent,
  mini,
}: {
  entry: DuelLogEntry;
  prominent?: boolean;
  mini?: boolean;
}) {
  const config = TYPE_CONFIG[entry.type];
  const Icon = config.icon;
  const meta = formatEntryMeta(entry);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={cn(
        "flex items-start gap-1.5 rounded-lg border",
        mini ? "px-2 py-1.5" : prominent ? "px-3 py-2" : "px-2 py-1.5",
        config.badgeClass,
        prominent && `shadow-lg ${config.glow}`
      )}
    >
      <Icon
        className={cn(
          "flex-shrink-0 mt-0.5",
          mini ? "w-3 h-3" : prominent ? "w-5 h-5" : "w-3.5 h-3.5"
        )}
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 flex-wrap">
          <Badge variant="default" className="text-[8px] px-1 py-0 capitalize">
            {config.label}
          </Badge>
          <Badge
            variant="default"
            className={cn("text-[8px] px-1 py-0 border", ACTOR_BADGE_CLASS[entry.actor])}
          >
            {ACTOR_LABELS[entry.actor]}
          </Badge>
          <span className="text-[8px] text-purple-400/80 tabular-nums shrink-0">T{entry.turn}</span>
        </div>

        {meta && (
          <p
            className={cn(
              "font-semibold text-amber-100/90 mt-0.5",
              mini ? "text-[9px] line-clamp-1" : prominent ? "text-sm" : "text-xs"
            )}
          >
            {meta}
          </p>
        )}

        <p
          className={cn(
            "text-purple-300/70 mt-0.5",
            mini ? "text-[9px] line-clamp-2 leading-snug" : prominent ? "text-xs" : "text-[10px] truncate"
          )}
        >
          {entry.message}
        </p>
      </div>
    </motion.div>
  );
}

interface BattleEffectsProps {
  log: DuelLogEntry[];
}

export function BattleEffects({ log }: BattleEffectsProps) {
  const recent = log.slice(-4, -1).reverse();
  const latest = log[log.length - 1];
  const prevLatestId = useRef<string | undefined>(undefined);
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    if (latest && latest.id !== prevLatestId.current) {
      prevLatestId.current = latest.id;
      if (latest.type !== "system") {
        setBurst(true);
        const t = setTimeout(() => setBurst(false), 900);
        return () => clearTimeout(t);
      }
    }
  }, [latest]);

  const latestConfig = latest ? TYPE_CONFIG[latest.type] : null;

  return (
    <div className="relative h-full min-h-0 p-2 sm:p-3 rounded-xl border border-purple-500/20 bg-slate-900/60 flex flex-col overflow-hidden">
      <h3 className="text-xs font-semibold text-purple-300 mb-1.5 flex items-center gap-1.5 shrink-0">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        Battle Arena
      </h3>

      <div className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden">
        <FloatingParticles color={latestConfig?.particle ?? "#a855f7"} active={burst} />

        <AnimatePresence mode="wait">
          {latest ? (
            <motion.div
              key={latest.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="relative z-10 w-full max-w-[240px] px-1"
            >
              {latest.type === "attack" && burst && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  initial={{ scale: 0.5, opacity: 1 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Swords className="w-12 h-12 text-red-500/40" />
                </motion.div>
              )}
              {latest.type === "defense" && burst && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  initial={{ scale: 0.8, opacity: 0.8 }}
                  animate={{ scale: 1.8, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Shield className="w-12 h-12 text-blue-500/40" />
                </motion.div>
              )}
              <EffectBadge entry={latest} prominent />
            </motion.div>
          ) : (
            <p className="text-purple-400/50 text-xs">Awaiting first move...</p>
          )}
        </AnimatePresence>
      </div>

      {recent.length > 0 && (
        <div className="shrink-0 flex gap-1.5 overflow-x-auto overflow-y-hidden pb-0.5 snap-x max-h-[4.5rem] sm:max-h-none">
          {recent.map((entry) => (
            <div key={entry.id} className="shrink-0 w-[52%] sm:w-auto sm:flex-1 sm:min-w-[8rem] snap-start min-w-0">
              <EffectBadge entry={entry} mini />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
