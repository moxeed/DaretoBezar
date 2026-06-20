"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useUIStore } from "@/stores/game-store";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

interface ParticleFieldProps {
  count?: number;
  className?: string;
}

export function ParticleField({ count = 40, className }: ParticleFieldProps) {
  const enabled = useUIStore((s) => s.particlesEnabled);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 3 + Math.random() * 5,
        delay: Math.random() * 3,
        color: ["#fbbf24", "#a855f7", "#6366f1", "#22d3ee", "#f472b6"][i % 5],
      }))
    );
  }, [count]);

  if (!enabled || particles.length === 0) return null;

  return (
    <div className={`pointer-events-none fixed inset-0 overflow-hidden z-0 ${className ?? ""}`}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, (p.id % 2 === 0 ? 10 : -10), 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
