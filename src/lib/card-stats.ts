import type { Card, CardCategory } from "@/types/game";

export interface CardDisplayStats {
  damage: number;
  defense: number;
  magicResistance: number;
  heal?: number;
}

function statsForCategory(
  category: CardCategory,
  deckType: "attack" | "defense",
  mult: number,
  rand: () => number
): CardDisplayStats {
  if (deckType === "attack") {
    switch (category) {
      case "disarm":
        return {
          damage: Math.floor(10 * mult + rand() * 14),
          defense: 0,
          magicResistance: Math.floor(rand() * 4),
        };
      case "sabotage":
        return {
          damage: Math.floor(2 * mult + rand() * 4),
          defense: -Math.floor(4 + rand() * 6),
          magicResistance: 0,
        };
      case "trick":
        return {
          damage: Math.floor(4 * mult + rand() * 6),
          defense: 0,
          magicResistance: Math.floor(3 * mult + rand() * 5),
        };
      case "siege":
        return {
          damage: Math.floor(14 * mult + rand() * 18),
          defense: 0,
          magicResistance: Math.floor(6 * mult + rand() * 8),
        };
      default:
        return { damage: 0, defense: 0, magicResistance: 0 };
    }
  }

  switch (category) {
    case "shield":
      return {
        damage: 0,
        defense: Math.floor(10 * mult + rand() * 12),
        magicResistance: Math.floor(3 * mult + rand() * 5),
      };
    case "trap":
      return {
        damage: Math.floor(2 * mult + rand() * 4),
        defense: Math.floor(8 + rand() * 6),
        magicResistance: Math.floor(2 * mult + rand() * 4),
      };
    case "guardian":
      return {
        damage: 0,
        defense: Math.floor(12 * mult + rand() * 8),
        magicResistance: Math.floor(5 * mult + rand() * 6),
      };
    case "recovery":
      return {
        damage: 0,
        defense: Math.floor(2 * mult + rand() * 4),
        magicResistance: Math.floor(4 * mult + rand() * 6),
        heal: Math.floor(8 * mult + rand() * 8),
      };
    default:
      return { damage: 0, defense: 0, magicResistance: 0 };
  }
}

export function assignCardCombatStats(
  category: CardCategory,
  deckType: "attack" | "defense",
  mult: number,
  rand: () => number
): Pick<Card, "damage" | "shield" | "defense" | "magicResistance" | "heal"> {
  const stats = statsForCategory(category, deckType, mult, rand);
  return {
    damage: stats.damage !== 0 ? stats.damage : undefined,
    defense: stats.defense !== 0 ? stats.defense : undefined,
    magicResistance: stats.magicResistance !== 0 ? stats.magicResistance : undefined,
    shield: deckType === "defense" && category === "shield" ? stats.defense : undefined,
    heal: stats.heal,
  };
}

export function getCardDisplayStats(card: Card): CardDisplayStats {
  return {
    damage: card.damage ?? 0,
    defense: card.defense ?? card.shield ?? 0,
    magicResistance: card.magicResistance ?? 0,
    heal: card.heal,
  };
}
