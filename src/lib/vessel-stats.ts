import type { Rarity, Vessel } from "@/types/game";

const RARITY_POWER_BONUS: Record<Rarity, number> = {
  common: 0,
  rare: 45,
  epic: 110,
  legendary: 200,
  mythic: 360,
};

export function getVesselPower(vessel: Vessel): number {
  return Math.round(
    vessel.durability +
      RARITY_POWER_BONUS[vessel.rarity] +
      vessel.conquestCount * 8 +
      Math.floor(vessel.value / 10)
  );
}
