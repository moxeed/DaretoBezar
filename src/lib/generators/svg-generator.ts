import type { Affinity, Rarity, VesselType } from "@/types/game";
import { seededRandom, pick } from "@/lib/utils";

const AFFINITY_PALETTES: Record<
  Affinity,
  { primary: string; secondary: string; glow: string; accent: string }
> = {
  fire: { primary: "#dc2626", secondary: "#f97316", glow: "#fbbf24", accent: "#991b1b" },
  ice: { primary: "#38bdf8", secondary: "#e0f2fe", glow: "#7dd3fc", accent: "#0369a1" },
  nature: { primary: "#22c55e", secondary: "#86efac", glow: "#4ade80", accent: "#166534" },
  shadow: { primary: "#6366f1", secondary: "#312e81", glow: "#818cf8", accent: "#1e1b4b" },
  pirate: { primary: "#b45309", secondary: "#fcd34d", glow: "#f59e0b", accent: "#78350f" },
  dragon: { primary: "#ef4444", secondary: "#fca5a5", glow: "#f87171", accent: "#7f1d1d" },
  arcane: { primary: "#a855f7", secondary: "#e9d5ff", glow: "#c084fc", accent: "#6b21a8" },
  thunder: { primary: "#eab308", secondary: "#fef08a", glow: "#fde047", accent: "#854d0e" },
};

const RARITY_GLOW: Record<Rarity, number> = {
  common: 0.3,
  rare: 0.5,
  epic: 0.7,
  legendary: 0.9,
  mythic: 1,
};

function vesselBodyPath(type: VesselType, w: number, h: number): string {
  const cx = w / 2;
  switch (type) {
    case "potion_bottle":
      return `M${cx - 20} ${h - 30} Q${cx - 35} ${h - 80} ${cx - 15} ${h - 120} L${cx - 8} ${h - 145} L${cx + 8} ${h - 145} L${cx + 15} ${h - 120} Q${cx + 35} ${h - 80} ${cx + 20} ${h - 30} Z`;
    case "alchemy_flask":
      return `M${cx - 25} ${h - 25} L${cx - 30} ${h - 90} Q${cx - 40} ${h - 130} ${cx - 10} ${h - 140} L${cx + 10} ${h - 140} Q${cx + 40} ${h - 130} ${cx + 30} ${h - 90} L${cx + 25} ${h - 25} Z`;
    case "enchanted_pot":
      return `M${cx - 40} ${h - 40} Q${cx - 45} ${h - 100} ${cx - 30} ${h - 110} L${cx + 30} ${h - 110} Q${cx + 45} ${h - 100} ${cx + 40} ${h - 40} Z M${cx - 35} ${h - 40} Q${cx} ${h - 20} ${cx + 35} ${h - 40}`;
    case "witch_cauldron":
      return `M${cx - 50} ${h - 50} Q${cx - 55} ${h - 90} ${cx - 35} ${h - 95} L${cx + 35} ${h - 95} Q${cx + 55} ${h - 90} ${cx + 50} ${h - 50} Z M${cx - 60} ${h - 55} Q${cx} ${h - 70} ${cx + 60} ${h - 55}`;
    case "crystal_jar":
      return `M${cx - 22} ${h - 30} L${cx - 30} ${h - 100} L${cx} ${h - 130} L${cx + 30} ${h - 100} L${cx + 22} ${h - 30} Z`;
    case "pirate_bottle":
      return `M${cx - 18} ${h - 35} Q${cx - 28} ${h - 85} ${cx - 12} ${h - 115} L${cx - 6} ${h - 140} L${cx + 6} ${h - 140} L${cx + 12} ${h - 115} Q${cx + 28} ${h - 85} ${cx + 18} ${h - 35} Z M${cx - 20} ${h - 35} L${cx + 20} ${h - 35}`;
    case "dragon_kettle":
      return `M${cx - 45} ${h - 45} Q${cx - 50} ${h - 95} ${cx - 25} ${h - 105} L${cx + 25} ${h - 105} Q${cx + 50} ${h - 95} ${cx + 45} ${h - 45} Z M${cx - 50} ${h - 50} L${cx - 55} ${h - 65} M${cx + 50} ${h - 50} L${cx + 55} ${h - 65}`;
    case "shadow_container":
      return `M${cx - 25} ${h - 30} C${cx - 40} ${h - 70} ${cx - 35} ${h - 120} ${cx - 10} ${h - 135} L${cx + 10} ${h - 135} C${cx + 35} ${h - 120} ${cx + 40} ${h - 70} ${cx + 25} ${h - 30} Z`;
    case "nature_vessel":
      return `M${cx - 30} ${h - 35} Q${cx - 38} ${h - 90} ${cx - 15} ${h - 115} Q${cx} ${h - 125} ${cx + 15} ${h - 115} Q${cx + 38} ${h - 90} ${cx + 30} ${h - 35} Z`;
    case "arcane_bottle":
    default:
      return `M${cx - 22} ${h - 32} Q${cx - 32} ${h - 88} ${cx - 14} ${h - 125} L${cx - 10} ${h - 148} L${cx + 10} ${h - 148} L${cx + 14} ${h - 125} Q${cx + 32} ${h - 88} ${cx + 22} ${h - 32} Z`;
  }
}

export function generateVesselSvg(
  seed: number,
  type: VesselType,
  affinity: Affinity,
  rarity: Rarity,
  size: "thumb" | "full" = "full"
): string {
  const rand = seededRandom(seed);
  const w = size === "thumb" ? 80 : 200;
  const h = size === "thumb" ? 100 : 260;
  const palette = AFFINITY_PALETTES[affinity];
  const glow = RARITY_GLOW[rarity];
  const cx = w / 2;
  const bodyPath = vesselBodyPath(type, w, h);
  const sparkleCount = Math.floor(rand() * 5) + 3;
  const sparkles = Array.from({ length: sparkleCount }, (_, i) => {
    const sx = 20 + rand() * (w - 40);
    const sy = 30 + rand() * (h - 80);
    const sr = 1 + rand() * 2;
    return `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="${palette.glow}" opacity="${0.4 + rand() * 0.6}"><animate attributeName="opacity" values="0.3;1;0.3" dur="${1 + rand() * 2}s" repeatCount="indefinite" begin="${i * 0.3}s"/></circle>`;
  }).join("");

  const runeSymbols = ["ᚠ", "ᚢ", "ᚦ", "ᚨ", "ᚱ", "ᚲ", "ᚷ", "ᚹ"];
  const rune = pick(runeSymbols, rand);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
    <defs>
      <radialGradient id="glow-${seed}" cx="50%" cy="60%" r="50%">
        <stop offset="0%" stop-color="${palette.glow}" stop-opacity="${glow * 0.6}"/>
        <stop offset="100%" stop-color="${palette.primary}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="body-${seed}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${palette.secondary}"/>
        <stop offset="50%" stop-color="${palette.primary}"/>
        <stop offset="100%" stop-color="${palette.accent}"/>
      </linearGradient>
      <filter id="blur-${seed}"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <ellipse cx="${cx}" cy="${h - 15}" rx="${w * 0.25}" ry="8" fill="#000" opacity="0.3"/>
    <ellipse cx="${cx}" cy="${h / 2}" rx="${w * 0.35}" ry="${h * 0.35}" fill="url(#glow-${seed})" filter="url(#blur-${seed})"/>
    <path d="${bodyPath}" fill="url(#body-${seed})" stroke="${palette.accent}" stroke-width="2"/>
    <path d="${bodyPath}" fill="none" stroke="${palette.glow}" stroke-width="1" opacity="0.5"/>
    <rect x="${cx - 12}" y="${h - 155}" width="24" height="12" rx="3" fill="${palette.accent}" stroke="${palette.glow}" stroke-width="1"/>
    ${sparkles}
    <text x="${cx}" y="${h - 70}" text-anchor="middle" fill="${palette.glow}" font-size="${size === "thumb" ? 8 : 14}" opacity="0.7" font-family="serif">${rune}</text>
    ${rarity !== "common" ? `<circle cx="${cx}" cy="${h - 90}" r="${size === "thumb" ? 3 : 6}" fill="${palette.glow}"><animate attributeName="r" values="${size === "thumb" ? 2 : 4};${size === "thumb" ? 4 : 8};${size === "thumb" ? 2 : 4}" dur="2s" repeatCount="indefinite"/></circle>` : ""}
  </svg>`;
}

export function generateCapSvg(
  seed: number,
  rarity: Rarity,
  affinity?: Affinity,
  size: "thumb" | "full" = "full"
): string {
  const rand = seededRandom(seed + 5000);
  const w = size === "thumb" ? 60 : 120;
  const h = size === "thumb" ? 50 : 90;
  const cx = w / 2;
  const aff = affinity ?? (["fire", "ice", "arcane", "shadow"] as Affinity[])[seed % 4];
  const palette = AFFINITY_PALETTES[aff];
  const glow = RARITY_GLOW[rarity];
  const hasHorns = rand() > 0.6;
  const hasCrystal = rand() > 0.5;
  const hasFeather = rand() > 0.7;

  const horns = hasHorns
    ? `<path d="M${cx - 20} ${h - 45} L${cx - 28} ${h - 70} L${cx - 15} ${h - 48} Z" fill="${palette.accent}"/>
       <path d="M${cx + 20} ${h - 45} L${cx + 28} ${h - 70} L${cx + 15} ${h - 48} Z" fill="${palette.accent}"/>`
    : "";

  const crystal = hasCrystal
    ? `<polygon points="${cx},${h - 75} ${cx - 8},${h - 55} ${cx + 8},${h - 55}" fill="${palette.glow}" opacity="0.9"><animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite"/></polygon>`
    : "";

  const feather = hasFeather
    ? `<path d="M${cx + 25} ${h - 50} Q${cx + 40} ${h - 65} ${cx + 35} ${h - 40}" fill="none" stroke="${palette.secondary}" stroke-width="2"/>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
    <defs>
      <radialGradient id="cap-glow-${seed}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${palette.glow}" stop-opacity="${glow}"/>
        <stop offset="100%" stop-color="${palette.primary}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="cap-body-${seed}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${palette.secondary}"/>
        <stop offset="100%" stop-color="${palette.primary}"/>
      </linearGradient>
    </defs>
    <ellipse cx="${cx}" cy="${h / 2}" rx="${w * 0.4}" ry="${h * 0.4}" fill="url(#cap-glow-${seed})" opacity="0.5"/>
    <ellipse cx="${cx}" cy="${h - 35}" rx="${w * 0.35}" ry="${h * 0.25}" fill="url(#cap-body-${seed})" stroke="${palette.accent}" stroke-width="2"/>
    <rect x="${cx - 18}" y="${h - 48}" width="36" height="8" rx="2" fill="${palette.accent}"/>
    ${horns}${crystal}${feather}
    ${rarity === "legendary" || rarity === "mythic" ? `<circle cx="${cx}" cy="${h - 55}" r="4" fill="${palette.glow}"><animate attributeName="opacity" values="0.4;1;0.4" dur="1s" repeatCount="indefinite"/></circle>` : ""}
  </svg>`;
}

export function generateCardSvg(
  seed: number,
  category: string,
  rarity: Rarity,
  size: "thumb" | "full" = "full"
): string {
  const rand = seededRandom(seed + 10000);
  const w = size === "thumb" ? 70 : 140;
  const h = size === "thumb" ? 95 : 190;
  const colors = ["#6366f1", "#ef4444", "#22c55e", "#f59e0b", "#a855f7", "#06b6d4"];
  const color = colors[seed % colors.length];
  const symbol = category === "shield" ? "🛡" : category === "trap" ? "⚡" : category === "guardian" ? "👁" : category === "recovery" ? "💚" : category === "disarm" ? "🔧" : category === "sabotage" ? "☠" : category === "trick" ? "🎭" : "⚔";
  const glow = RARITY_GLOW[rarity];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
    <defs>
      <linearGradient id="card-bg-${seed}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${color}" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#1a1a2e" stop-opacity="0.95"/>
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="8" fill="url(#card-bg-${seed})" stroke="${color}" stroke-width="2" opacity="${0.7 + glow * 0.3}"/>
    <rect x="8" y="8" width="${w - 16}" height="${h * 0.45}" rx="4" fill="#0f0f1a" opacity="0.6"/>
    <text x="${w / 2}" y="${h * 0.32}" text-anchor="middle" font-size="${size === "thumb" ? 20 : 36}">${symbol}</text>
    <circle cx="${w - 15}" cy="15" r="8" fill="${color}" opacity="0.8"/>
    ${Array.from({ length: 3 }, (_, i) => {
      const px = 15 + rand() * (w - 30);
      const py = h * 0.55 + rand() * (h * 0.35);
      return `<circle cx="${px}" cy="${py}" r="1.5" fill="white" opacity="${0.3 + rand() * 0.5}"/>`;
    }).join("")}
  </svg>`;
}

export function generateAvatarSvg(seed: number): string {
  const rand = seededRandom(seed + 20000);
  const colors = ["#6366f1", "#ef4444", "#22c55e", "#f59e0b", "#a855f7", "#06b6d4", "#ec4899"];
  const bg = colors[seed % colors.length];
  const initials = String.fromCharCode(65 + (seed % 26)) + String.fromCharCode(65 + ((seed * 7) % 26));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
    <defs>
      <linearGradient id="av-${seed}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#1a1a2e"/>
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="30" fill="url(#av-${seed})" stroke="${bg}" stroke-width="2"/>
    <circle cx="32" cy="28" r="12" fill="#fde68a" opacity="0.9"/>
    <ellipse cx="32" cy="50" rx="16" ry="12" fill="#fde68a" opacity="0.7"/>
    <text x="32" y="36" text-anchor="middle" fill="${bg}" font-size="10" font-weight="bold">${initials}</text>
    ${rand() > 0.5 ? `<circle cx="48" cy="16" r="4" fill="#22c55e"/>` : ""}
  </svg>`;
}
