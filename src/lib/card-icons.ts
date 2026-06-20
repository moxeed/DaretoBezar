import type { CardCategory } from "@/types/game";

const CARD_CATEGORY_ICONS: Record<CardCategory, string> = {
  disarm: "🔧",
  sabotage: "☠️",
  trick: "🎭",
  siege: "⚔️",
  shield: "🛡️",
  trap: "⚡",
  guardian: "👁️",
  recovery: "💚",
};

export function getCardCategoryIcon(category: CardCategory): string {
  return CARD_CATEGORY_ICONS[category] ?? "🃏";
}
