"use client";

import type { Cap, Vessel } from "@/types/game";
import { useCustomizationStore } from "@/stores/game-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const MATERIALS = ["glass", "crystal", "metal", "wood", "bone", "stone"];
const ENGRAVINGS = ["none", "runes", "stars", "dragons", "waves"];
const PARTICLES = ["sparkles", "embers", "snowflakes", "bubbles", "mist"];
const DECORATIONS = ["none", "ribbons", "chains", "gems", "feathers"];
const CAP_SHAPES = ["round", "pointed", "flat", "domed"];
const AURAS = ["none", "fire", "ice", "arcane", "shadow"];

interface CustomizationWorkshopProps {
  vessel: Vessel;
  cap?: Cap;
}

function OptionGrid({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: string[];
  selected: string;
  onSelect: (v: string) => void;
}) {
  return (
    <div>
      <p className="text-sm text-purple-400 mb-2 capitalize">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            className={`px-3 py-1.5 rounded-lg text-xs capitalize transition-all cursor-pointer ${
              selected === opt
                ? "bg-amber-500/30 text-amber-200 border border-amber-500/50"
                : "bg-slate-800/60 text-purple-300 border border-purple-500/20 hover:border-purple-400/40"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function ColorPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const colors = ["#6366f1", "#a855f7", "#ef4444", "#22c55e", "#f59e0b", "#06b6d4", "#ec4899", "#fbbf24"];
  return (
    <div>
      <p className="text-sm text-purple-400 mb-2">{label}</p>
      <div className="flex gap-2">
        {colors.map((c) => (
          <button
            key={c}
            onClick={() => onChange(c)}
            className={`w-8 h-8 rounded-full border-2 transition-all cursor-pointer ${
              value === c ? "border-white scale-110" : "border-transparent"
            }`}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
    </div>
  );
}

export function CustomizationWorkshop({ vessel, cap }: CustomizationWorkshopProps) {
  const vesselPreview = useCustomizationStore((s) => s.vesselPreview);
  const capPreview = useCustomizationStore((s) => s.capPreview);
  const updateVessel = useCustomizationStore((s) => s.updateVesselPreview);
  const updateCap = useCustomizationStore((s) => s.updateCapPreview);

  const mergedVessel = { ...vessel.customization, ...vesselPreview };
  const mergedCap = cap ? { ...cap.customization, ...capPreview } : null;

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Live Preview */}
      <Card glow className="sticky top-24">
        <CardHeader>
          <CardTitle>Live Preview</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <motion.div
            animate={{ boxShadow: [`0 0 20px ${mergedVessel.glowColor}40`, `0 0 40px ${mergedVessel.glowColor}60`, `0 0 20px ${mergedVessel.glowColor}40`] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="relative p-8 rounded-2xl"
            style={{ background: `radial-gradient(circle, ${mergedVessel.glowColor}15, transparent)` }}
          >
            <div dangerouslySetInnerHTML={{ __html: vessel.svgArt }} />
            {mergedCap && cap && (
              <div className="absolute top-8 left-1/2 -translate-x-1/2">
                <div dangerouslySetInnerHTML={{ __html: cap.svgArt }} />
              </div>
            )}
          </motion.div>
          <div className="flex gap-2 mt-4 flex-wrap justify-center">
            <Badge>{mergedVessel.material}</Badge>
            <Badge>{mergedVessel.particleEffect}</Badge>
            {mergedCap && <Badge>{mergedCap.aura} aura</Badge>}
          </div>
        </CardContent>
      </Card>

      {/* Controls */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Vessel Customization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <ColorPicker label="Primary Color" value={mergedVessel.primaryColor} onChange={(v) => updateVessel({ primaryColor: v })} />
            <ColorPicker label="Glow Color" value={mergedVessel.glowColor} onChange={(v) => updateVessel({ glowColor: v })} />
            <OptionGrid label="Material" options={MATERIALS} selected={mergedVessel.material} onSelect={(v) => updateVessel({ material: v })} />
            <OptionGrid label="Engraving" options={ENGRAVINGS} selected={mergedVessel.engraving} onSelect={(v) => updateVessel({ engraving: v })} />
            <OptionGrid label="Particles" options={PARTICLES} selected={mergedVessel.particleEffect} onSelect={(v) => updateVessel({ particleEffect: v })} />
            <OptionGrid label="Decoration" options={DECORATIONS} selected={mergedVessel.decoration} onSelect={(v) => updateVessel({ decoration: v })} />
          </CardContent>
        </Card>

        {cap && mergedCap && (
          <Card>
            <CardHeader>
              <CardTitle>Cap Customization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <OptionGrid label="Shape" options={CAP_SHAPES} selected={mergedCap.shape} onSelect={(v) => updateCap({ shape: v })} />
              <ColorPicker label="Cap Color" value={mergedCap.primaryColor} onChange={(v) => updateCap({ primaryColor: v })} />
              <OptionGrid label="Aura" options={AURAS} selected={mergedCap.aura} onSelect={(v) => updateCap({ aura: v })} />
              <div className="flex flex-wrap gap-3">
                {(["hasHorns", "hasCrystals", "hasFeathers", "hasFlag"] as const).map((key) => (
                  <button
                    key={key}
                    onClick={() => updateCap({ [key]: !mergedCap[key] })}
                    className={`px-3 py-1.5 rounded-lg text-xs capitalize cursor-pointer ${
                      mergedCap[key]
                        ? "bg-purple-500/30 text-purple-200 border border-purple-400/50"
                        : "bg-slate-800/60 text-purple-400 border border-purple-500/20"
                    }`}
                  >
                    {key.replace("has", "")}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
