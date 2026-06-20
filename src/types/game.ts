export type Rarity = "common" | "rare" | "epic" | "legendary" | "mythic";

export type VesselType =
  | "potion_bottle"
  | "alchemy_flask"
  | "enchanted_pot"
  | "witch_cauldron"
  | "crystal_jar"
  | "pirate_bottle"
  | "dragon_kettle"
  | "shadow_container"
  | "nature_vessel"
  | "arcane_bottle";

export type Affinity =
  | "fire"
  | "ice"
  | "nature"
  | "shadow"
  | "pirate"
  | "dragon"
  | "arcane"
  | "thunder";

export type DefenseCategory = "shield" | "trap" | "guardian" | "recovery";
export type AttackCategory = "disarm" | "sabotage" | "trick" | "siege";
export type CardCategory = DefenseCategory | AttackCategory;
export type DeckType = "defense" | "attack";

export type PlayerTitle =
  | "Bottle Novice"
  | "Cap Hunter"
  | "Seal Breaker"
  | "Potion Raider"
  | "Vessel Conqueror"
  | "Lord of Lids"
  | "Arch Capper"
  | "Grand Bezar Master";

export interface VesselCustomization {
  primaryColor: string;
  secondaryColor: string;
  glowColor: string;
  material: string;
  engraving: string;
  rune: string;
  particleEffect: string;
  decoration: string;
}

export interface CapCustomization {
  shape: string;
  size: number;
  primaryColor: string;
  accentColor: string;
  hasHorns: boolean;
  hasCrystals: boolean;
  hasFeathers: boolean;
  hasFlag: boolean;
  aura: string;
}

export interface Vessel {
  id: string;
  name: string;
  type: VesselType;
  rarity: Rarity;
  lore: string;
  affinity: Affinity;
  durability: number;
  maxDurability: number;
  ownerId: string;
  capId: string;
  svgArt: string;
  thumbnail: string;
  value: number;
  customization: VesselCustomization;
  history: OwnershipRecord[];
  battleCount: number;
  conquestCount: number;
}

export interface Cap {
  id: string;
  name: string;
  rarity: Rarity;
  durability: number;
  maxDurability: number;
  defense: number;
  magicResistance: number;
  passiveEffects: string[];
  visualEffects: string[];
  svgArt: string;
  ownerId: string;
  customization: CapCustomization;
}

export interface Card {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  manaCost: number;
  category: CardCategory;
  deckType: DeckType;
  damage?: number;
  shield?: number;
  defense?: number;
  magicResistance?: number;
  heal?: number;
  effect?: string;
  svgArt: string;
  animation: string;
}

export interface Player {
  id: string;
  username: string;
  title: PlayerTitle;
  level: number;
  xp: number;
  gold: number;
  rank: number;
  isOnline: boolean;
  avatar: string;
  favoriteVesselId?: string;
  stats: PlayerStats;
  achievements: Achievement[];
  vesselIds: string[];
  capIds: string[];
  cardIds: string[];
  defenseDeck: string[];
  attackDeck: string[];
}

export interface PlayerStats {
  battlesWon: number;
  battlesLost: number;
  vesselsConquered: number;
  vesselsDefended: number;
  capsCollected: number;
  cardsCollected: number;
  totalDamageDealt: number;
  totalDamageBlocked: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface OwnershipRecord {
  playerId: string;
  playerName: string;
  capId: string;
  capName: string;
  acquiredAt: string;
  lostAt?: string;
  battleId?: string;
}

export interface DuelState {
  id: string;
  vesselId: string;
  attackerId: string;
  defenderId: string;
  status: "waiting" | "active" | "victory" | "defeat" | "draw";
  turn: "attacker" | "defender";
  turnNumber: number;
  capDurability: number;
  capDefense: number;
  capMagicResistance: number;
  attackerMana: number;
  defenderMana: number;
  maxMana: number;
  attackerHand: Card[];
  defenderHand: Card[];
  attackerDeck: Card[];
  defenderDeck: Card[];
  log: DuelLogEntry[];
  winnerId?: string;
  phase: "battle" | "cap_removal" | "cap_placement" | "complete";
}

export interface DuelLogEntry {
  id: string;
  turn: number;
  actor: "attacker" | "defender" | "system";
  message: string;
  type: "attack" | "defense" | "trap" | "heal" | "system" | "victory";
  cardName?: string;
  damage?: number;
}

export interface LeaderboardEntry {
  rank: number;
  playerId: string;
  username: string;
  title: PlayerTitle;
  value: number;
  avatar: string;
}

export interface Reward {
  id: string;
  type: "gold" | "xp" | "card" | "cap" | "vessel" | "cosmetic";
  amount?: number;
  itemId?: string;
  name: string;
  rarity?: Rarity;
}

export const RARITY_COLORS: Record<Rarity, string> = {
  common: "#9ca3af",
  rare: "#3b82f6",
  epic: "#a855f7",
  legendary: "#f59e0b",
  mythic: "#ef4444",
};

export const AFFINITY_BONUS: Record<Affinity, string> = {
  fire: "+20% fire card effectiveness",
  ice: "+20% freeze effects",
  nature: "+20% healing effects",
  shadow: "+20% trap effectiveness",
  pirate: "+20% stealing cards",
  dragon: "+20% legendary card power",
  arcane: "+20% arcane card power",
  thunder: "+20% disarm card power",
};

export const VESSEL_TYPE_LABELS: Record<VesselType, string> = {
  potion_bottle: "Potion Bottle",
  alchemy_flask: "Alchemy Flask",
  enchanted_pot: "Enchanted Pot",
  witch_cauldron: "Witch Cauldron",
  crystal_jar: "Crystal Jar",
  pirate_bottle: "Pirate Bottle",
  dragon_kettle: "Dragon Kettle",
  shadow_container: "Shadow Container",
  nature_vessel: "Nature Vessel",
  arcane_bottle: "Arcane Bottle",
};

export const TITLE_THRESHOLDS: { title: PlayerTitle; minLevel: number }[] = [
  { title: "Grand Bezar Master", minLevel: 50 },
  { title: "Arch Capper", minLevel: 40 },
  { title: "Lord of Lids", minLevel: 30 },
  { title: "Vessel Conqueror", minLevel: 25 },
  { title: "Potion Raider", minLevel: 20 },
  { title: "Seal Breaker", minLevel: 15 },
  { title: "Cap Hunter", minLevel: 10 },
  { title: "Bottle Novice", minLevel: 1 },
];

export function getTitleForLevel(level: number): PlayerTitle {
  return (
    TITLE_THRESHOLDS.find((t) => level >= t.minLevel)?.title ?? "Bottle Novice"
  );
}
