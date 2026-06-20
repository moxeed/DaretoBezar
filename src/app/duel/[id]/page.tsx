"use client";

import { useState, useEffect, useCallback } from "react";
import { use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { GameCardDisplay } from "@/components/fantasy/game-card";
import { SegmentedManaBar } from "@/components/fantasy/mana-bar";
import { BattleEffects } from "@/features/duel/battle-effects";
import type { DuelState } from "@/types/game";
import {
  playCard,
  passTurn,
  disposeCard,
  getAiMove,
  getAiDisposeMove,
  hasPlayableCard,
  requiresMandatoryDispose,
  advanceToCapPlacement,
  HAND_MAX_CAPACITY,
} from "@/lib/duel-engine";
import { Swords, Shield, SkipForward, Crown, Trash2, Skull } from "lucide-react";
import { cn } from "@/lib/utils";

function AttackDeck({
  cards,
  playable,
  disposeMode,
  selectedCard,
  attackerMana,
  onPlay,
  onDispose,
}: {
  cards: DuelState["attackerHand"];
  playable?: boolean;
  disposeMode?: boolean;
  selectedCard?: string | null;
  attackerMana?: number;
  onPlay?: (id: string) => void;
  onDispose?: (id: string) => void;
}) {
  const slots = Array.from({ length: HAND_MAX_CAPACITY }, (_, i) => cards[i] ?? null);

  return (
    <div className="grid grid-cols-5 gap-1 sm:gap-1.5 w-full h-full min-h-0 items-end">
      {slots.map((card, index) => (
        <div
          key={card?.id ?? `empty-${index}`}
          className="min-w-0 h-full flex items-end justify-center"
        >
          {card ? (
            <div className="h-full w-full max-h-full aspect-[3/4] mx-auto">
              <GameCardDisplay
                card={card}
                size="fill"
                className="mx-auto"
                playable={playable && !disposeMode && (attackerMana === undefined || card.manaCost <= attackerMana)}
                disposeMode={disposeMode && playable}
                selected={selectedCard === card.id}
                onClick={() => {
                  if (disposeMode && onDispose) {
                    onDispose(card.id);
                  } else if (onPlay) {
                    onPlay(card.id);
                  }
                }}
              />
            </div>
          ) : (
            <div className="h-full w-full max-h-full aspect-[3/4] mx-auto rounded-xl border border-dashed border-red-500/20 bg-red-950/10" />
          )}
        </div>
      ))}
    </div>
  );
}

export default function DuelPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [duel, setDuel] = useState<DuelState | null>(null);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [disposeMode, setDisposeMode] = useState(false);
  const [showVictory, setShowVictory] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("activeDuel");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.id === id) {
        setDuel(parsed);
        return;
      }
    }
    fetch("/api/duel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vesselId: "vessel-0", attackerId: "player-0" }),
    })
      .then((r) => r.json())
      .then(setDuel);
  }, [id]);

  const updateDuel = useCallback((next: DuelState) => {
    setDuel(next);
    sessionStorage.setItem("activeDuel", JSON.stringify(next));
    if (next.phase === "cap_removal") {
      setShowVictory(true);
      setTimeout(() => {
        setDuel(advanceToCapPlacement(next));
        setShowVictory(false);
      }, 2500);
    }
  }, []);

  useEffect(() => {
    if (!duel || duel.turn !== "defender" || duel.status !== "active") return;
    const timer = setTimeout(() => {
      const aiCard = getAiMove(duel);
      if (aiCard) {
        updateDuel(playCard(duel, aiCard, "defender"));
      } else if (requiresMandatoryDispose(duel, "defender")) {
        const disposeId = getAiDisposeMove(duel);
        if (disposeId) {
          updateDuel(disposeCard(duel, disposeId, "defender"));
        }
      } else {
        updateDuel(passTurn(duel, "defender"));
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [duel, updateDuel]);

  useEffect(() => {
    if (!duel || duel.turn !== "attacker" || duel.status !== "active") return;
    if (requiresMandatoryDispose(duel, "attacker")) {
      setDisposeMode(true);
      return;
    }
    if (hasPlayableCard(duel, "attacker")) return;
    if (duel.attackerHand.length > 0) return;

    const timer = setTimeout(() => {
      updateDuel(passTurn(duel, "attacker"));
    }, 800);
    return () => clearTimeout(timer);
  }, [duel, updateDuel]);

  useEffect(() => {
    if (duel?.turn !== "attacker") {
      setDisposeMode(false);
    }
  }, [duel?.turn]);

  const handlePlayCard = (cardId: string) => {
    if (!duel || duel.turn !== "attacker") return;
    if (disposeMode || requiresMandatoryDispose(duel, "attacker")) return;
    updateDuel(playCard(duel, cardId, "attacker"));
    setSelectedCard(null);
  };

  const handleDisposeCard = (cardId: string) => {
    if (!duel || duel.turn !== "attacker") return;
    const mandatory = requiresMandatoryDispose(duel, "attacker");
    if (!disposeMode && !mandatory) return;
    updateDuel(disposeCard(duel, cardId, "attacker"));
    setSelectedCard(null);
    setDisposeMode(false);
  };

  const handlePass = () => {
    if (!duel || duel.turn !== "attacker") return;
    if (requiresMandatoryDispose(duel, "attacker")) return;
    setDisposeMode(false);
    updateDuel(passTurn(duel, "attacker"));
  };

  if (!duel) {
    return (
      <div className="fixed inset-x-0 top-16 bottom-16 md:bottom-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-10 h-10 border-2 border-red-400 border-t-transparent rounded-full shrink-0"
        />
        <span className="ml-3 text-sm text-purple-300">Entering the Duel Arena...</span>
      </div>
    );
  }

  const isAttackerTurn = duel.turn === "attacker" && duel.status === "active";
  const mandatoryDispose =
    isAttackerTurn && requiresMandatoryDispose(duel, "attacker");
  const activeDisposeMode = disposeMode || mandatoryDispose;
  const capMax = 250;
  const capPercent = Math.max(0, (duel.capDurability / capMax) * 100);
  const isEndPhase = duel.phase === "cap_placement" || duel.phase === "complete";

  return (
    <div className="fixed inset-x-0 top-16 bottom-16 md:bottom-0 z-10 flex flex-col overflow-hidden px-3 sm:px-4 max-w-7xl mx-auto w-full">
      <AnimatePresence>
        {showVictory && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: [0, 360], scale: [1, 1.5, 1] }}
                transition={{ duration: 2 }}
              >
                <Crown className="w-16 h-16 sm:w-24 sm:h-24 text-amber-400 mx-auto" />
              </motion.div>
              <h2 className="text-2xl sm:text-4xl font-bold text-shimmer mt-4 font-[family-name:var(--font-cinzel)]">
                Cap Removed!
              </h2>
              <p className="text-purple-300 mt-2 text-sm">Victory is yours!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header + cap — compact */}
      <div className="shrink-0 pt-2 pb-2 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-base sm:text-xl font-bold font-[family-name:var(--font-cinzel)] text-amber-200 flex items-center gap-1.5 min-w-0">
            <Swords className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 shrink-0" />
            <span className="truncate">Duel Arena</span>
          </h1>
          <Badge variant="default" className="shrink-0 text-[10px]">Turn {duel.turnNumber}</Badge>
        </div>

        <div className="p-2 sm:p-3 rounded-lg border border-red-500/30 bg-gradient-to-r from-red-950/40 to-purple-950/40">
          <div className="flex items-center gap-3">
            <Shield className="w-4 h-4 text-amber-200 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between text-[11px] sm:text-xs mb-1">
                <span className="text-amber-200 font-medium">Cap Integrity</span>
                <span className="text-red-300 tabular-nums">
                  {Math.max(0, Math.round(duel.capDurability))}/{capMax}
                </span>
              </div>
              <Progress
                value={capPercent}
                className="h-2"
                indicatorClassName="bg-gradient-to-r from-red-500 to-orange-500"
              />
            </div>
            <div className="hidden sm:flex gap-3 text-[11px] text-purple-300 shrink-0">
              <span>DEF {Math.round(duel.capDefense)}</span>
              <span>MR {Math.round(duel.capMagicResistance)}</span>
            </div>
          </div>
          <div className="flex sm:hidden gap-3 text-[10px] text-purple-300 mt-1 pl-7">
            <span>DEF {Math.round(duel.capDefense)}</span>
            <span>MR {Math.round(duel.capMagicResistance)}</span>
          </div>
        </div>
      </div>

      {/* Main play area — fills remaining height, no vertical scroll */}
      {isEndPhase ? (
        <div className="flex-1 min-h-0 flex items-center justify-center overflow-hidden">
          {duel.phase === "cap_placement" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 sm:p-6 rounded-xl border border-amber-500/30 bg-amber-950/20 text-center max-w-sm w-full"
            >
              <Crown className="w-10 h-10 text-amber-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-amber-200 mb-1">Choose Your Cap</h3>
              <p className="text-purple-300 mb-4 text-sm">Place your cap to claim this vessel!</p>
              <Button
                variant="magical"
                size="sm"
                onClick={() => updateDuel({ ...duel, phase: "complete", status: "victory" })}
              >
                Install Cap & Claim Vessel
              </Button>
            </motion.div>
          )}
          {duel.phase === "complete" && duel.status === "defeat" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-xl border border-red-500/30 bg-gradient-to-br from-red-950/30 to-purple-950/30 text-center max-w-sm w-full"
            >
              <Skull className="w-12 h-12 text-red-400 mx-auto mb-3" />
              <h3 className="text-xl font-bold text-red-300 font-[family-name:var(--font-cinzel)]">
                Assault Failed
              </h3>
              <p className="text-purple-300 mt-2 text-sm">
                Your attack deck is empty — the defender keeps the vessel.
              </p>
            </motion.div>
          )}
          {duel.phase === "complete" && duel.status === "victory" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-950/30 to-purple-950/30 text-center max-w-sm w-full"
            >
              <h3 className="text-xl font-bold text-shimmer font-[family-name:var(--font-cinzel)]">
                Vessel Conquered!
              </h3>
              <p className="text-purple-300 mt-2 text-sm">+500 Gold · +250 XP · New card unlocked</p>
            </motion.div>
          )}
        </div>
      ) : (
        <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-2 gap-2 sm:gap-3 overflow-hidden pb-2">
          <div className="min-h-0 flex-1 lg:flex-none lg:h-full overflow-hidden">
            <BattleEffects log={duel.log} />
          </div>

          <div
            className={cn(
              "shrink-0 lg:shrink lg:min-h-0 lg:h-full flex flex-col overflow-hidden",
              "p-2 sm:p-3 rounded-xl border bg-red-950/20 transition-all",
              isAttackerTurn
                ? mandatoryDispose
                  ? "border-red-500/60 shadow-lg shadow-red-500/20"
                  : "border-amber-400/50 shadow-lg shadow-amber-500/10"
                : "border-red-500/20"
            )}
          >
            <div className="flex items-center justify-between mb-1.5 shrink-0">
              <h3 className="text-xs font-semibold text-red-300 flex items-center gap-1">
                <Swords className="w-3.5 h-3.5" /> Attack Deck
                <span className="text-[10px] font-normal text-purple-400/80 tabular-nums">
                  {duel.attackerHand.length}/{HAND_MAX_CAPACITY}
                </span>
              </h3>
              <div className="flex items-center gap-1.5">
                {isAttackerTurn && (
                  <Badge variant="fire" className="text-[10px] animate-pulse py-0">Your Turn</Badge>
                )}
                {duel.status === "active" && (
                  <>
                    <Button
                      variant={activeDisposeMode ? "destructive" : "secondary"}
                      size="sm"
                      onClick={() => {
                        if (mandatoryDispose) return;
                        setDisposeMode((v) => !v);
                      }}
                      disabled={!isAttackerTurn || duel.attackerHand.length === 0}
                      className="h-6 px-2 text-[10px]"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span className="hidden sm:inline ml-1">
                        {mandatoryDispose ? "Required" : activeDisposeMode ? "Cancel" : "Dispose"}
                      </span>
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={handlePass}
                      disabled={!isAttackerTurn || activeDisposeMode || mandatoryDispose}
                      className="h-6 px-2 text-[10px]"
                    >
                      <SkipForward className="w-3 h-3" />
                      <span className="hidden sm:inline ml-1">Pass</span>
                    </Button>
                  </>
                )}
              </div>
            </div>

            {activeDisposeMode && isAttackerTurn && (
              <p className="text-[10px] text-red-300/90 mb-1.5 shrink-0">
                {mandatoryDispose
                  ? "Deck full and not enough mana — dispose a card to continue."
                  : "Tap a card to dispose it — no mana cost, then your turn ends."}
              </p>
            )}

            <SegmentedManaBar
              current={duel.attackerMana}
              max={duel.maxMana}
              variant="attacker"
              label="Mana"
              className="mb-2 shrink-0"
            />

            <div className="min-h-0 flex-1 overflow-hidden">
              <AttackDeck
                cards={duel.attackerHand}
                playable={isAttackerTurn}
                disposeMode={activeDisposeMode}
                selectedCard={selectedCard}
                attackerMana={duel.attackerMana}
                onPlay={(cardId) => {
                  setSelectedCard(cardId);
                  handlePlayCard(cardId);
                }}
                onDispose={handleDisposeCard}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
