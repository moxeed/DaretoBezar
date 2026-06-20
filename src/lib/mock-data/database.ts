import type {
  Affinity,
  AttackCategory,
  Cap,
  Card,
  CardCategory,
  DefenseCategory,
  DeckType,
  OwnershipRecord,
  Player,
  PlayerStats,
  Rarity,
  Vessel,
  VesselType,
} from "@/types/game";
import { getTitleForLevel } from "@/types/game";
import { pick, seededRandom } from "@/lib/utils";
import {
  generateAvatarSvg,
  generateCapSvg,
  generateCardSvg,
  generateVesselSvg,
} from "@/lib/generators/svg-generator";

const VESSEL_PREFIXES = [
  "Moonlight", "Dragon Blood", "Fairy Dust", "Shadow", "Thunder", "Lava",
  "Mushroom Brew", "Forest Spirit", "Astral", "Kraken", "Phoenix", "Crystal",
  "Ancient", "Cursed", "Blessed", "Ethereal", "Obsidian", "Golden", "Silver",
  "Emerald", "Sapphire", "Ruby", "Amethyst", "Celestial", "Infernal", "Frost",
  "Storm", "Void", "Solar", "Lunar", "Starlight", "Twilight", "Dawn", "Dusk",
  "Whispering", "Singing", "Dancing", "Sleeping", "Awakened", "Forgotten",
  "Legendary", "Mythic", "Enchanted", "Haunted", "Sacred", "Profane", "Wild",
  "Tamed", "Primal", "Arcane", "Mystic", "Eldritch", "Cosmic", "Planar",
];

const VESSEL_SUFFIXES = [
  "Flask", "Bottle", "Jar", "Pot", "Cauldron", "Kettle", "Container", "Vessel",
  "Crucible", "Ampoule", "Decanter", "Urne", "Chalice", "Gourd", "Phial",
  "Retort", "Beaker", "Censer", "Reliquary", "Cask", "Tun", "Vial", "Crucible",
];

const CAP_PREFIXES = [
  "Dragon Horn", "Crystal Crown", "Wizard Hat", "Pirate Skull", "Rune Stone",
  "Angel Halo", "Demon Horn", "Mushroom", "Frost Crown", "Phoenix Feather",
  "Obsidian", "Golden", "Silver", "Iron", "Bronze", "Jade", "Ruby", "Sapphire",
  "Emerald", "Amethyst", "Shadow", "Light", "Storm", "Thunder", "Flame", "Ice",
  "Nature", "Arcane", "Celestial", "Infernal", "Ancient", "Cursed", "Blessed",
  "Enchanted", "Haunted", "Sacred", "Wild", "Primal", "Mystic", "Eldritch",
  "Cosmic", "Lunar", "Solar", "Starlight", "Twilight", "Whispering", "Singing",
];

const CAP_SUFFIXES = [
  "Cap", "Lid", "Seal", "Crown", "Top", "Cover", "Stopper", "Cork", "Plug",
  "Closure", "Hat", "Helm", "Crest", "Finial", "Knob", "Dome", "Peak",
];

const PLAYER_NAMES = [
  "Wizard Arkan", "Captain Flint", "Elara", "Raven", "Moroz", "Zephyr",
  "Luna Shadowmere", "Thorne Ironcap", "Sage Willow", "Ember Drake",
  "Frost Warden", "Storm Caller", "Night Whisper", "Golden Brewer",
  "Crystal Seer", "Void Walker", "Nature Spirit", "Dragon Keeper",
  "Pirate Queen", "Arcane Scholar", "Cap Master", "Bottle Sage",
  "Seal Breaker", "Potion Lord", "Cauldron Witch", "Flask Alchemist",
  "Jar Collector", "Kettle Smith", "Vessel Hunter", "Lid Lord",
];

const VESSEL_TYPES: VesselType[] = [
  "potion_bottle", "alchemy_flask", "enchanted_pot", "witch_cauldron",
  "crystal_jar", "pirate_bottle", "dragon_kettle", "shadow_container",
  "nature_vessel", "arcane_bottle",
];

const AFFINITIES: Affinity[] = [
  "fire", "ice", "nature", "shadow", "pirate", "dragon", "arcane", "thunder",
];

const RARITIES: Rarity[] = ["common", "rare", "epic", "legendary", "mythic"];

function weightedRarity(rand: () => number): Rarity {
  const roll = rand();
  if (roll < 0.45) return "common";
  if (roll < 0.75) return "rare";
  if (roll < 0.90) return "epic";
  if (roll < 0.97) return "legendary";
  return "mythic";
}

const RARITY_MULTIPLIER: Record<Rarity, number> = {
  common: 1,
  rare: 1.5,
  epic: 2.5,
  legendary: 4,
  mythic: 7,
};

import { assignCardCombatStats } from "@/lib/card-stats";

const DEFENSE_CARDS: { name: string; category: DefenseCategory; desc: string }[] = [
  { name: "Crystal Seal", category: "shield", desc: "Harden the cap with crystalline armor." },
  { name: "Dragon Wax", category: "shield", desc: "Dragon wax seals the cap shut." },
  { name: "Reinforced Cork", category: "shield", desc: "Fortify the cork with iron threads." },
  { name: "Arcane Lock", category: "shield", desc: "Magical lock binds the cap." },
  { name: "Iron Threads", category: "shield", desc: "Wrap cap in unbreakable threads." },
  { name: "Sticky Potion", category: "trap", desc: "Attacker's next card fizzles." },
  { name: "Sleeping Gas", category: "trap", desc: "Drain 2 mana from attacker." },
  { name: "Mimic Cap", category: "trap", desc: "Reflect 50% damage back." },
  { name: "Reverse Curse", category: "trap", desc: "Swap attack and defense values." },
  { name: "Poison Vapor", category: "trap", desc: "Deal 5 poison damage over turns." },
  { name: "Bottle Sprite", category: "guardian", desc: "Sprite blocks the next attack." },
  { name: "Cap Golem", category: "guardian", desc: "Golem absorbs 15 damage." },
  { name: "Cork Dragon", category: "guardian", desc: "Mini dragon guards the seal." },
  { name: "Arcane Butler", category: "guardian", desc: "Butler intercepts sabotage." },
  { name: "Rune Sentinel", category: "guardian", desc: "Sentinel adds +10 defense." },
  { name: "Healing Brew", category: "recovery", desc: "Restore 10 cap durability." },
  { name: "Magical Resin", category: "recovery", desc: "Repair cap cracks instantly." },
  { name: "Time Rewind", category: "recovery", desc: "Undo last attack damage." },
  { name: "Spirit Repair", category: "recovery", desc: "Spirits mend the cap." },
];

const ATTACK_CARDS: { name: string; category: AttackCategory; desc: string }[] = [
  { name: "Cork Puller", category: "disarm", desc: "Pull at the cork with force." },
  { name: "Giant Corkscrew", category: "disarm", desc: "Massive corkscrew attack." },
  { name: "Gravity Spell", category: "disarm", desc: "Gravity yanks the cap upward." },
  { name: "Bottle Opener of Destiny", category: "disarm", desc: "Legendary opener strikes." },
  { name: "Rune Breaker", category: "disarm", desc: "Shatter protective runes." },
  { name: "Rust Curse", category: "sabotage", desc: "Reduce cap defense by 10." },
  { name: "Arcane Leak", category: "sabotage", desc: "Drain defender mana." },
  { name: "Glue Dissolver", category: "sabotage", desc: "Dissolve sticky defenses." },
  { name: "Corruption Fog", category: "sabotage", desc: "Corrupt guardian cards." },
  { name: "Seal Breaker", category: "sabotage", desc: "Break magical seals." },
  { name: "Fake Challenge", category: "trick", desc: "Force defender to waste a card." },
  { name: "Doppelganger Cap", category: "trick", desc: "Confuse guardian targeting." },
  { name: "Phantom Fingers", category: "trick", desc: "Bypass first shield." },
  { name: "Illusion Bottle", category: "trick", desc: "Create decoy vessel." },
  { name: "Decoy Attack", category: "trick", desc: "Real attack hits next turn." },
  { name: "Kraken Opener", category: "siege", desc: "Kraken tentacles pry the cap." },
  { name: "Dragon's Breath", category: "siege", desc: "Dragon fire melts the seal." },
  { name: "The Collector", category: "siege", desc: "Steal a defender card." },
  { name: "Capocalypse", category: "siege", desc: "Massive siege damage." },
  { name: "Ancient Unsealer", category: "siege", desc: "Ancient magic removes cap." },
];

const LORE_TEMPLATES = [
  "Forged in the {affinity} realms, this {type} has witnessed {count} great battles.",
  "Legends say a {affinity} spirit dwells within this ancient {type}.",
  "Once owned by a legendary capper, this {type} radiates {affinity} energy.",
  "Whispers of {affinity} magic echo from within this mysterious {type}.",
  "A coveted {type} whose {affinity} aura draws challengers from afar.",
];

function generateLore(
  name: string,
  type: VesselType,
  affinity: Affinity,
  rand: () => number
): string {
  const template = pick(LORE_TEMPLATES, rand);
  const typeLabel = type.replace(/_/g, " ");
  return template
    .replace("{affinity}", affinity)
    .replace("{type}", typeLabel)
    .replace("{count}", String(Math.floor(rand() * 50) + 5))
    .replace("{name}", name);
}

function generateVesselName(rand: () => number): string {
  return `${pick(VESSEL_PREFIXES, rand)} ${pick(VESSEL_SUFFIXES, rand)}`;
}

function generateCapName(rand: () => number): string {
  return `${pick(CAP_PREFIXES, rand)} ${pick(CAP_SUFFIXES, rand)}`;
}

function generateCardName(
  base: { name: string; category: CardCategory },
  index: number
): string {
  if (index < base.name.length) return base.name;
  const variants = ["Enhanced", "Greater", "Lesser", "Swift", "Mighty", "Arcane", "Dark", "Radiant"];
  return `${variants[index % variants.length]} ${base.name}`;
}

export function generateCaps(count: number, startSeed = 0): Cap[] {
  const caps: Cap[] = [];
  for (let i = 0; i < count; i++) {
    const seed = startSeed + i;
    const rand = seededRandom(seed);
    const rarity = weightedRarity(rand);
    const mult = RARITY_MULTIPLIER[rarity];
    const affinity = pick(AFFINITIES, rand);
    const name = generateCapName(rand);
    const passivePool = [
      "Regenerates 2 durability per turn",
      "Reflects 10% damage",
      "+5 magic resistance",
      "Traps deal +3 damage",
      "Shields last 1 extra turn",
    ];
    const visualPool = ["Sparkle Aura", "Flame Trail", "Frost Mist", "Shadow Veil", "Golden Shimmer"];

    caps.push({
      id: `cap-${seed}`,
      name,
      rarity,
      durability: Math.floor(80 * mult + rand() * 40),
      maxDurability: Math.floor(100 * mult),
      defense: Math.floor(15 * mult + rand() * 20),
      magicResistance: Math.floor(20 * mult + rand() * 30),
      passiveEffects: [pick(passivePool, rand), ...(rand() > 0.7 ? [pick(passivePool, rand)] : [])],
      visualEffects: [pick(visualPool, rand)],
      svgArt: generateCapSvg(seed, rarity, affinity),
      ownerId: "",
      customization: {
        shape: pick(["round", "pointed", "flat", "domed"], rand),
        size: 0.8 + rand() * 0.4,
        primaryColor: "#6366f1",
        accentColor: "#a855f7",
        hasHorns: rand() > 0.6,
        hasCrystals: rand() > 0.5,
        hasFeathers: rand() > 0.7,
        hasFlag: rand() > 0.8,
        aura: pick(["none", "fire", "ice", "arcane", "shadow"], rand),
      },
    });
  }
  return caps;
}

export function generateVessels(
  count: number,
  caps: Cap[],
  startSeed = 0
): Vessel[] {
  const vessels: Vessel[] = [];
  for (let i = 0; i < count; i++) {
    const seed = startSeed + i;
    const rand = seededRandom(seed + 30000);
    const rarity = weightedRarity(rand);
    const mult = RARITY_MULTIPLIER[rarity];
    const type = pick(VESSEL_TYPES, rand);
    const affinity = pick(AFFINITIES, rand);
    const name = generateVesselName(rand);
    const cap = caps[i % caps.length];

    vessels.push({
      id: `vessel-${seed}`,
      name,
      type,
      rarity,
      lore: generateLore(name, type, affinity, rand),
      affinity,
      durability: Math.floor(70 * mult + rand() * 30),
      maxDurability: Math.floor(100 * mult),
      ownerId: "",
      capId: cap.id,
      svgArt: generateVesselSvg(seed, type, affinity, rarity),
      thumbnail: generateVesselSvg(seed, type, affinity, rarity, "thumb"),
      value: Math.floor(100 * mult + rand() * 500),
      customization: {
        primaryColor: "#6366f1",
        secondaryColor: "#a855f7",
        glowColor: "#c084fc",
        material: pick(["glass", "crystal", "metal", "wood", "bone", "stone"], rand),
        engraving: pick(["none", "runes", "stars", "dragons", "waves"], rand),
        rune: pick(["ᚠ", "ᚢ", "ᚦ", "ᚨ", "ᚱ"], rand),
        particleEffect: pick(["sparkles", "embers", "snowflakes", "bubbles", "mist"], rand),
        decoration: pick(["none", "ribbons", "chains", "gems", "feathers"], rand),
      },
      history: [],
      battleCount: Math.floor(rand() * 30),
      conquestCount: Math.floor(rand() * 10),
    });
  }
  return vessels;
}

export function generateCards(count: number, startSeed = 0): Card[] {
  const cards: Card[] = [];
  let idx = 0;

  const allBases = [
    ...DEFENSE_CARDS.map((c) => ({ ...c, deckType: "defense" as DeckType })),
    ...ATTACK_CARDS.map((c) => ({ ...c, deckType: "attack" as DeckType })),
  ];

  while (cards.length < count) {
    for (const base of allBases) {
      if (cards.length >= count) break;
      const seed = startSeed + idx;
      const rand = seededRandom(seed + 40000);
      const rarity = weightedRarity(rand);
      const mult = RARITY_MULTIPLIER[rarity];
      const name = generateCardName(base, idx);

      const combatStats = assignCardCombatStats(base.category, base.deckType, mult, rand);

      cards.push({
        id: `card-${seed}`,
        name,
        description: base.desc,
        rarity,
        manaCost: Math.max(1, Math.floor((2 + rand() * 4) * (rarity === "mythic" ? 1.5 : 1))),
        category: base.category,
        deckType: base.deckType,
        ...combatStats,
        effect: base.category === "trap" || base.category === "trick" || base.category === "sabotage"
          ? base.desc
          : undefined,
        svgArt: generateCardSvg(seed, base.category, rarity),
        animation: pick(["slash", "shield", "burst", "wave", "spark", "pulse"], rand),
      });
      idx++;
    }
  }
  return cards;
}

export function generatePlayers(
  count: number,
  vessels: Vessel[],
  caps: Cap[],
  cards: Card[]
): Player[] {
  const players: Player[] = [];
  const defenseCards = cards.filter((c) => c.deckType === "defense");
  const attackCards = cards.filter((c) => c.deckType === "attack");

  for (let i = 0; i < count; i++) {
    const seed = i;
    const rand = seededRandom(seed + 50000);
    const level = Math.floor(rand() * 45) + 5;
    const username = PLAYER_NAMES[i % PLAYER_NAMES.length];
    const playerId = `player-${i}`;

    const playerVessels = vessels.filter((_, vi) => vi % count === i).slice(0, 6);
    const playerCaps = caps.filter((_, ci) => ci % count === i).slice(0, 10);
    const playerCards = cards.filter((_, ci) => ci % count === i).slice(0, 40);

    playerVessels.forEach((v) => { v.ownerId = playerId; });
    playerCaps.forEach((c) => { c.ownerId = playerId; });

    const stats: PlayerStats = {
      battlesWon: Math.floor(rand() * 100),
      battlesLost: Math.floor(rand() * 50),
      vesselsConquered: Math.floor(rand() * 20),
      vesselsDefended: Math.floor(rand() * 30),
      capsCollected: playerCaps.length,
      cardsCollected: playerCards.length,
      totalDamageDealt: Math.floor(rand() * 5000),
      totalDamageBlocked: Math.floor(rand() * 3000),
    };

    players.push({
      id: playerId,
      username,
      title: getTitleForLevel(level),
      level,
      xp: level * 1000 + Math.floor(rand() * 1000),
      gold: Math.floor(rand() * 10000) + 500,
      rank: i + 1,
      isOnline: rand() > 0.4,
      avatar: generateAvatarSvg(seed),
      favoriteVesselId: playerVessels[0]?.id,
      stats,
      achievements: [
        { id: "first-cap", name: "First Cap", description: "Place your first cap", icon: "🎩" },
        { id: "conqueror", name: "Conqueror", description: "Conquer 5 vessels", icon: "⚔", unlockedAt: stats.vesselsConquered >= 5 ? "2024-01-15" : undefined },
        { id: "collector", name: "Collector", description: "Own 10 caps", icon: "📦", unlockedAt: playerCaps.length >= 10 ? "2024-03-20" : undefined },
      ],
      vesselIds: playerVessels.map((v) => v.id),
      capIds: playerCaps.map((c) => c.id),
      cardIds: playerCards.map((c) => c.id),
      defenseDeck: defenseCards.slice(i * 5, i * 5 + 20).map((c) => c.id),
      attackDeck: attackCards.slice(i * 5, i * 5 + 20).map((c) => c.id),
    });
  }
  return players;
}

export function generateOwnershipHistory(
  vessels: Vessel[],
  players: Player[],
  caps: Cap[]
): void {
  vessels.forEach((vessel, i) => {
    const rand = seededRandom(i + 60000);
    const ownerCount = Math.floor(rand() * 4) + 2;
    const history: OwnershipRecord[] = [];

    for (let h = 0; h < ownerCount; h++) {
      const player = pick(players, rand);
      const cap = caps.find((c) => c.ownerId === player.id) ?? caps[i % caps.length];
      const date = new Date(2024, Math.floor(rand() * 12), Math.floor(rand() * 28) + 1);
      history.push({
        playerId: player.id,
        playerName: player.username,
        capId: cap.id,
        capName: cap.name,
        acquiredAt: date.toISOString(),
        lostAt: h < ownerCount - 1 ? new Date(date.getTime() + rand() * 30 * 86400000).toISOString() : undefined,
        battleId: rand() > 0.3 ? `battle-${i}-${h}` : undefined,
      });
    }

    const currentOwner = players.find((p) => p.id === vessel.ownerId);
    if (currentOwner) {
      const currentCap = caps.find((c) => c.id === vessel.capId);
      history.push({
        playerId: currentOwner.id,
        playerName: currentOwner.username,
        capId: vessel.capId,
        capName: currentCap?.name ?? "Unknown Cap",
        acquiredAt: new Date().toISOString(),
      });
    }

    vessel.history = history;
  });
}

export function buildGameDatabase() {
  const caps = generateCaps(220);
  const vessels = generateVessels(120, caps);
  const cards = generateCards(320);
  const players = generatePlayers(20, vessels, caps, cards);
  generateOwnershipHistory(vessels, players, caps);

  const currentPlayer = players[0];
  currentPlayer.isOnline = true;

  return { caps, vessels, cards, players, currentPlayerId: currentPlayer.id };
}

export type GameDatabase = ReturnType<typeof buildGameDatabase>;

let cachedDb: GameDatabase | null = null;

export function getGameDatabase(): GameDatabase {
  if (!cachedDb) {
    cachedDb = buildGameDatabase();
  }
  return cachedDb;
}

export function resetGameDatabase(): GameDatabase {
  cachedDb = buildGameDatabase();
  return cachedDb;
}
