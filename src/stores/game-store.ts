"use client";

import { create } from "zustand";
import type { Cap, DuelState, Player, Vessel } from "@/types/game";

interface GameStore {
  currentPlayer: Player | null;
  selectedVessel: Vessel | null;
  activeDuel: DuelState | null;
  setCurrentPlayer: (player: Player) => void;
  setSelectedVessel: (vessel: Vessel | null) => void;
  setActiveDuel: (duel: DuelState | null) => void;
  updateDuel: (duel: DuelState) => void;
}

export const useGameStore = create<GameStore>((set) => ({
  currentPlayer: null,
  selectedVessel: null,
  activeDuel: null,
  setCurrentPlayer: (player) => set({ currentPlayer: player }),
  setSelectedVessel: (vessel) => set({ selectedVessel: vessel }),
  setActiveDuel: (duel) => set({ activeDuel: duel }),
  updateDuel: (duel) => set({ activeDuel: duel }),
}));

interface CustomizationStore {
  vesselPreview: Partial<Vessel["customization"]>;
  capPreview: Partial<Cap["customization"]>;
  updateVesselPreview: (updates: Partial<Vessel["customization"]>) => void;
  updateCapPreview: (updates: Partial<Cap["customization"]>) => void;
  resetPreviews: () => void;
}

const defaultVesselCustomization: Vessel["customization"] = {
  primaryColor: "#6366f1",
  secondaryColor: "#a855f7",
  glowColor: "#c084fc",
  material: "glass",
  engraving: "runes",
  rune: "ᚠ",
  particleEffect: "sparkles",
  decoration: "gems",
};

const defaultCapCustomization: Cap["customization"] = {
  shape: "round",
  size: 1,
  primaryColor: "#6366f1",
  accentColor: "#a855f7",
  hasHorns: false,
  hasCrystals: true,
  hasFeathers: false,
  hasFlag: false,
  aura: "arcane",
};

export const useCustomizationStore = create<CustomizationStore>((set) => ({
  vesselPreview: { ...defaultVesselCustomization },
  capPreview: { ...defaultCapCustomization },
  updateVesselPreview: (updates) =>
    set((s) => ({ vesselPreview: { ...s.vesselPreview, ...updates } })),
  updateCapPreview: (updates) =>
    set((s) => ({ capPreview: { ...s.capPreview, ...updates } })),
  resetPreviews: () =>
    set({
      vesselPreview: { ...defaultVesselCustomization },
      capPreview: { ...defaultCapCustomization },
    }),
}));

interface UIStore {
  sidebarOpen: boolean;
  soundEnabled: boolean;
  particlesEnabled: boolean;
  toggleSidebar: () => void;
  toggleSound: () => void;
  toggleParticles: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: false,
  soundEnabled: true,
  particlesEnabled: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
  toggleParticles: () => set((s) => ({ particlesEnabled: !s.particlesEnabled })),
}));
