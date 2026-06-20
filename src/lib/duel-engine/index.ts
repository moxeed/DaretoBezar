import type { Card, DuelLogEntry, DuelState } from "@/types/game";

/** Home-turf bonuses applied to the defending cap. */
const DEFENDER_CAP_DURABILITY_MULT = 1.2;
const DEFENDER_CAP_DEFENSE_MULT = 1.3;
const DEFENDER_CAP_DEFENSE_FLAT = 8;
const DEFENDER_MR_MULT = 1.15;

const SHIELD_MULT = 1.35;
const HEAL_MULT = 1.35;
const GUARDIAN_DEFENSE = 15;
const TRAP_MANA_DRAIN = 2;
const TRAP_DEFENSE_BONUS = 10;

export const HAND_MAX_CAPACITY = 5;
export const MANA_REGEN_PER_TURN = 2;

function createLog(
  turn: number,
  actor: DuelLogEntry["actor"],
  message: string,
  type: DuelLogEntry["type"],
  extra?: Partial<DuelLogEntry>
): DuelLogEntry {
  return {
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    turn,
    actor,
    message,
    type,
    ...extra,
  };
}

function shuffleDeck<T>(arr: T[]): T[] {
  const deck = [...arr];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function applyDamageReduction(
  rawDamage: number,
  capDefense: number,
  capMagicResistance: number
): { damage: number; defenseAfter: number } {
  const blocked = Math.min(capDefense, Math.floor(rawDamage * 0.5));
  let damage = Math.max(0, rawDamage - blocked);
  const mrBlock = Math.floor(damage * (capMagicResistance / 120));
  damage = Math.max(0, damage - mrBlock);
  const defenseAfter = Math.max(0, capDefense - Math.floor(rawDamage * 0.12));
  return { damage, defenseAfter };
}

export interface CreateDuelParams {
  id: string;
  vesselId: string;
  attackerId: string;
  defenderId: string;
  attackerDeck: Card[];
  defenderDeck: Card[];
  capDurability: number;
  capDefense: number;
  capMagicResistance: number;
}

export function createDuel(params: CreateDuelParams): DuelState {
  const attackerDeck = shuffleDeck(params.attackerDeck);
  const defenderDeck = shuffleDeck(params.defenderDeck);

  return {
    id: params.id,
    vesselId: params.vesselId,
    attackerId: params.attackerId,
    defenderId: params.defenderId,
    status: "active",
    turn: "attacker",
    turnNumber: 1,
    capDurability: Math.round(params.capDurability * DEFENDER_CAP_DURABILITY_MULT),
    capDefense: Math.round(params.capDefense * DEFENDER_CAP_DEFENSE_MULT) + DEFENDER_CAP_DEFENSE_FLAT,
    capMagicResistance: Math.round(params.capMagicResistance * DEFENDER_MR_MULT),
    attackerMana: 2,
    defenderMana: 4,
    maxMana: 10,
    attackerHand: attackerDeck.splice(0, 5),
    defenderHand: defenderDeck.splice(0, 5),
    attackerDeck,
    defenderDeck,
    log: [
      createLog(
        1,
        "system",
        "The duel begins! Hidden defenses protect the cap — break through if you can!",
        "system"
      ),
    ],
    phase: "battle",
  };
}

function drawCard(state: DuelState, side: "attacker" | "defender"): DuelState {
  const deckKey = side === "attacker" ? "attackerDeck" : "defenderDeck";
  const handKey = side === "attacker" ? "attackerHand" : "defenderHand";
  const deck = [...state[deckKey]];
  const hand = [...state[handKey]];

  if (deck.length > 0 && hand.length < HAND_MAX_CAPACITY) {
    hand.push(deck.shift()!);
  }

  return { ...state, [deckKey]: deck, [handKey]: hand };
}

export function isAttackerDeckExhausted(state: DuelState): boolean {
  return state.attackerDeck.length === 0 && state.attackerHand.length === 0;
}

function resolveAttackerExhaustion(state: DuelState): DuelState {
  if (state.status !== "active" || state.phase !== "battle") return state;
  if (!isAttackerDeckExhausted(state)) return state;

  return {
    ...state,
    status: "defeat",
    winnerId: state.defenderId,
    phase: "complete",
    log: [
      ...state.log,
      createLog(
        state.turnNumber,
        "system",
        "Your attack deck is empty — the defender holds the vessel!",
        "system"
      ),
    ],
  };
}

function endTurn(state: DuelState): DuelState {
  const nextTurn = state.turn === "attacker" ? "defender" : "attacker";
  const turnNumber = nextTurn === "attacker" ? state.turnNumber + 1 : state.turnNumber;

  let next: DuelState = {
    ...state,
    turn: nextTurn,
    turnNumber,
    attackerMana:
      nextTurn === "attacker"
        ? Math.min(state.maxMana, state.attackerMana + MANA_REGEN_PER_TURN)
        : state.attackerMana,
    defenderMana:
      nextTurn === "defender"
        ? Math.min(state.maxMana, state.defenderMana + MANA_REGEN_PER_TURN)
        : state.defenderMana,
  };

  next = drawCard(next, nextTurn);

  next.log = [
    ...next.log,
    createLog(
      turnNumber,
      "system",
      nextTurn === "defender"
        ? `Turn ${turnNumber} — Hidden defenses respond!`
        : `Turn ${turnNumber} — Your assault continues.`,
      "system"
    ),
  ];

  return resolveAttackerExhaustion(next);
}

function applyCardEffect(
  state: DuelState,
  card: Card,
  actor: "attacker" | "defender"
): DuelState {
  let capDurability = state.capDurability;
  let capDefense = state.capDefense;
  let attackerMana = state.attackerMana;
  const logs: DuelLogEntry[] = [];
  const isAttack = actor === "attacker";

  if (isAttack) {
    if (card.damage) {
      const { damage, defenseAfter } = applyDamageReduction(
        card.damage,
        capDefense,
        state.capMagicResistance
      );
      capDefense = defenseAfter;
      capDurability = Math.max(0, capDurability - damage);
      logs.push(
        createLog(state.turnNumber, actor, `${card.name} deals ${damage} damage to the cap!`, "attack", {
          cardName: card.name,
          damage,
        })
      );
    }
    if (card.category === "sabotage") {
      capDefense = Math.max(0, capDefense - 5);
      logs.push(
        createLog(state.turnNumber, actor, `${card.name} weakens cap defenses!`, "attack", {
          cardName: card.name,
        })
      );
    }
    if (card.category === "trick") {
      capDefense = Math.max(0, capDefense - 3);
      logs.push(
        createLog(state.turnNumber, actor, `${card.name} confuses the defender!`, "attack", {
          cardName: card.name,
        })
      );
    }
    if (card.category === "siege") {
      const rawSiege = (card.damage ?? 15) * 1.15;
      const { damage, defenseAfter } = applyDamageReduction(
        rawSiege,
        capDefense,
        state.capMagicResistance
      );
      capDefense = defenseAfter;
      capDurability = Math.max(0, capDurability - damage);
      logs.push(
        createLog(state.turnNumber, actor, `${card.name} unleashes a siege assault!`, "attack", {
          cardName: card.name,
          damage,
        })
      );
    }
  } else {
    if (card.shield) {
      const bonus = Math.round(card.shield * SHIELD_MULT);
      capDefense += bonus;
      logs.push(
        createLog(state.turnNumber, actor, `${card.name} strengthens the cap (+${bonus} DEF)!`, "defense", {
          cardName: card.name,
        })
      );
    }
    if (card.heal) {
      const restored = Math.round(card.heal * HEAL_MULT);
      capDurability = Math.min(capDurability + restored, 250);
      logs.push(
        createLog(state.turnNumber, actor, `${card.name} restores ${restored} cap durability!`, "heal", {
          cardName: card.name,
        })
      );
    }
    if (card.category === "trap") {
      capDefense += TRAP_DEFENSE_BONUS;
      attackerMana = Math.max(0, attackerMana - TRAP_MANA_DRAIN);
      logs.push(
        createLog(
          state.turnNumber,
          actor,
          `${card.name} springs! Attacker loses ${TRAP_MANA_DRAIN} mana, cap gains ${TRAP_DEFENSE_BONUS} DEF.`,
          "trap",
          { cardName: card.name }
        )
      );
    }
    if (card.category === "guardian") {
      capDefense += GUARDIAN_DEFENSE;
      logs.push(
        createLog(
          state.turnNumber,
          actor,
          `${card.name} guardian intercepts! (+${GUARDIAN_DEFENSE} DEF)`,
          "defense",
          { cardName: card.name }
        )
      );
    }
  }

  let next: DuelState = {
    ...state,
    capDurability,
    capDefense,
    attackerMana,
    log: [...state.log, ...logs],
  };

  if (capDurability <= 0) {
    next = {
      ...next,
      status: "victory",
      phase: "cap_removal",
      winnerId: state.attackerId,
      log: [
        ...next.log,
        createLog(state.turnNumber, "system", "The cap has been removed! Victory!", "victory"),
      ],
    };
  }

  return next;
}

export function playCard(state: DuelState, cardId: string, actor: "attacker" | "defender"): DuelState {
  if (state.status !== "active" || state.turn !== actor || state.phase !== "battle") {
    return state;
  }

  const handKey = actor === "attacker" ? "attackerHand" : "defenderHand";
  const manaKey = actor === "attacker" ? "attackerMana" : "defenderMana";
  const hand = [...state[handKey]];
  const cardIndex = hand.findIndex((c) => c.id === cardId);

  if (cardIndex === -1) return state;

  const card = hand[cardIndex];
  if (state[manaKey] < card.manaCost) return state;

  hand.splice(cardIndex, 1);

  let next = applyCardEffect(
    { ...state, [handKey]: hand, [manaKey]: state[manaKey] - card.manaCost },
    card,
    actor
  );

  if (next.status === "active") {
    next = endTurn(next);
  }

  return next;
}

export function disposeCard(
  state: DuelState,
  cardId: string,
  actor: "attacker" | "defender"
): DuelState {
  if (state.status !== "active" || state.turn !== actor || state.phase !== "battle") {
    return state;
  }

  const handKey = actor === "attacker" ? "attackerHand" : "defenderHand";
  const hand = [...state[handKey]];
  const cardIndex = hand.findIndex((c) => c.id === cardId);

  if (cardIndex === -1) return state;

  const card = hand[cardIndex];
  hand.splice(cardIndex, 1);

  let next: DuelState = {
    ...state,
    [handKey]: hand,
    log: [
      ...state.log,
      createLog(
        state.turnNumber,
        actor,
        `${card.name} disposed — removed from hand without spending mana.`,
        "system",
        { cardName: card.name }
      ),
    ],
  };

  return endTurn(next);
}

export function hasPlayableCard(state: DuelState, actor: "attacker" | "defender"): boolean {
  const hand = actor === "attacker" ? state.attackerHand : state.defenderHand;
  const mana = actor === "attacker" ? state.attackerMana : state.defenderMana;
  return hand.some((c) => c.manaCost <= mana);
}

export function requiresMandatoryDispose(
  state: DuelState,
  actor: "attacker" | "defender"
): boolean {
  if (state.status !== "active" || state.turn !== actor || state.phase !== "battle") {
    return false;
  }
  if (hasPlayableCard(state, actor)) return false;
  const hand = actor === "attacker" ? state.attackerHand : state.defenderHand;
  return hand.length >= HAND_MAX_CAPACITY;
}

export function passTurn(state: DuelState, actor: "attacker" | "defender"): DuelState {
  if (state.status !== "active" || state.turn !== actor) return state;
  if (requiresMandatoryDispose(state, actor)) return state;

  const autoSkipped = !hasPlayableCard(state, actor);
  let next = endTurn(state);

  if (autoSkipped) {
    next = {
      ...next,
      log: [
        ...next.log,
        createLog(
          state.turnNumber,
          "system",
          actor === "attacker"
            ? "Not enough mana — your turn is skipped."
            : "Defender has no playable cards — turn skipped.",
          "system"
        ),
      ],
    };
  }

  if (actor === "defender") {
    next = {
      ...next,
      capDurability: Math.min(next.capDurability + 3, 250),
      log: [
        ...next.log,
        createLog(next.turnNumber, "defender", "Defender holds the line — cap regains 3 durability.", "heal"),
      ],
    };
  }

  return next;
}

export function placeCap(state: DuelState, capId: string): DuelState {
  if (state.phase !== "cap_placement") return state;

  return {
    ...state,
    phase: "complete",
    status: "victory",
    log: [
      ...state.log,
      createLog(state.turnNumber, "attacker", `New cap installed! Ownership transferred!`, "victory"),
    ],
  };
}

export function advanceToCapPlacement(state: DuelState): DuelState {
  if (state.phase !== "cap_removal") return state;
  return {
    ...state,
    phase: "cap_placement",
    log: [
      ...state.log,
      createLog(state.turnNumber, "system", "Choose a cap to claim this vessel!", "system"),
    ],
  };
}

export function getAiMove(state: DuelState): string | null {
  if (state.turn !== "defender" || state.status !== "active") return null;

  const playable = state.defenderHand.filter((c) => c.manaCost <= state.defenderMana);
  if (playable.length === 0) return null;

  const capLow = state.capDurability < 60;

  const score = (card: Card) => {
    let s = 0;
    if (card.category === "recovery" || card.heal) s += capLow ? 20 : 4;
    if (card.category === "shield" || card.shield) s += capLow ? 8 : 14;
    if (card.category === "guardian") s += 12;
    if (card.category === "trap") s += state.attackerMana >= 4 ? 16 : 10;
    s += (card.shield ?? 0) * 0.5 + (card.heal ?? 0) * 0.5;
    return s;
  };

  const priority = [...playable].sort((a, b) => score(b) - score(a));
  return priority[0]?.id ?? null;
}

export function getAiDisposeMove(state: DuelState): string | null {
  if (state.turn !== "defender" || state.status !== "active") return null;

  const hand = state.defenderHand;
  if (hand.length === 0) return null;

  const sorted = [...hand].sort((a, b) => b.manaCost - a.manaCost || a.name.localeCompare(b.name));
  return sorted[0]?.id ?? null;
}
