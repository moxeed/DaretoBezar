"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TUTORIAL_CHAPTERS, QUICK_START_STEPS, CARD_TYPE_GUIDE, type TutorialStep, type CardTypeGuide } from "./content";
import { ChevronRight, ChevronLeft, BookOpen, Rocket, Swords, Shield } from "lucide-react";

function StepCard({ step, index }: { step: TutorialStep; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <Card glow className={`overflow-hidden bg-gradient-to-br ${step.color}`}>
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-slate-900/50 border border-purple-500/20">
              {step.icon}
            </div>
            <div className="flex-1 min-w-0">
              <Badge className="mb-2 text-[10px]">{step.subtitle}</Badge>
              <h3 className="text-lg font-bold text-amber-100 font-[family-name:var(--font-cinzel)]">
                {step.title}
              </h3>
              <p className="text-sm text-purple-200/80 mt-2 leading-relaxed">
                {step.description}
              </p>
              <ul className="mt-4 space-y-2">
                {step.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-purple-300/70">
                    <span className="text-amber-400 mt-0.5">✦</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function QuickStartGuide() {
  return (
    <Card glow className="bg-gradient-to-br from-amber-950/30 to-purple-950/30">
      <CardContent className="pt-6">
        <div className="flex items-center gap-2 mb-6">
          <Rocket className="w-5 h-5 text-amber-400" />
          <h2 className="text-xl font-bold text-amber-200 font-[family-name:var(--font-cinzel)]">
            Quick Start — 4 Steps to Your First Conquest
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_START_STEPS.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={item.href}>
                <div className="group p-4 rounded-xl border border-purple-500/20 bg-slate-900/40 hover:bg-slate-900/60 hover:border-amber-500/30 transition-all cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-sm font-bold mb-3 group-hover:bg-amber-500/30 transition-colors">
                    {item.step}
                  </div>
                  <p className="text-sm font-semibold text-amber-100 group-hover:text-amber-200">
                    {item.label}
                  </p>
                  <ChevronRight className="w-4 h-4 text-purple-400 mt-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ChapterNav({
  activeChapter,
  onSelect,
}: {
  activeChapter: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {TUTORIAL_CHAPTERS.map((chapter) => (
        <button
          key={chapter.id}
          onClick={() => onSelect(chapter.id)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            activeChapter === chapter.id
              ? "bg-amber-500/20 text-amber-200 border border-amber-500/40"
              : "bg-slate-900/40 text-purple-300 border border-purple-500/20 hover:border-purple-400/40"
          }`}
        >
          {chapter.title}
        </button>
      ))}
    </div>
  );
}

function CardTypeGuideSection() {
  const [filter, setFilter] = useState<"all" | "attack" | "defense">("all");
  const [expanded, setExpanded] = useState<string | null>(CARD_TYPE_GUIDE[0].id);

  const filtered = CARD_TYPE_GUIDE.filter(
    (c) => filter === "all" || c.deckType === filter
  );

  return (
    <div className="mt-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-amber-200 font-[family-name:var(--font-cinzel)]">
            Card Type Guide
          </h2>
          <p className="text-sm text-purple-400/70 mt-1">
            All 8 card types — roles, examples, and strategies
          </p>
        </div>
        <div className="flex gap-2">
          {(["all", "attack", "defense"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all cursor-pointer flex items-center gap-1 ${
                filter === f
                  ? f === "attack"
                    ? "bg-red-500/20 text-red-200 border border-red-500/40"
                    : f === "defense"
                      ? "bg-blue-500/20 text-blue-200 border border-blue-500/40"
                      : "bg-amber-500/20 text-amber-200 border border-amber-500/40"
                  : "bg-slate-900/40 text-purple-300 border border-purple-500/20"
              }`}
            >
              {f === "attack" && <Swords className="w-3 h-3" />}
              {f === "defense" && <Shield className="w-3 h-3" />}
              {f === "all" ? "All Types" : `${f} Deck`}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((card) => (
          <CardTypeDetailCard
            key={card.id}
            card={card}
            expanded={expanded === card.id}
            onToggle={() => setExpanded(expanded === card.id ? null : card.id)}
          />
        ))}
      </div>
    </div>
  );
}

function CardTypeDetailCard({
  card,
  expanded,
  onToggle,
}: {
  card: CardTypeGuide;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <Card
      glow
      className={`overflow-hidden bg-gradient-to-br ${card.color} border ${card.borderColor}`}
    >
      <button
        onClick={onToggle}
        className="w-full text-left p-5 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors"
      >
        <span className="text-3xl flex-shrink-0">{card.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-bold text-amber-100 font-[family-name:var(--font-cinzel)]">
              {card.name}
            </h3>
            <Badge
              variant={card.deckType === "attack" ? "fire" : "default"}
              className="text-[10px] capitalize"
            >
              {card.deckType} Deck
            </Badge>
          </div>
          <p className="text-sm text-purple-200/80 mt-1">{card.role}</p>
        </div>
        <ChevronRight
          className={`w-5 h-5 text-purple-400 transition-transform flex-shrink-0 ${
            expanded ? "rotate-90" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <CardContent className="pt-0 pb-5 px-5 space-y-5 border-t border-purple-500/10">
              <div>
                <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wide mb-2">
                  How It Works
                </h4>
                <p className="text-sm text-purple-200/70 leading-relaxed">{card.howItWorks}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wide mb-2">
                  When to Use
                </h4>
                <p className="text-sm text-purple-200/70 leading-relaxed">{card.whenToUse}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wide mb-2">
                  Example Cards
                </h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {card.examples.map((ex) => (
                    <div
                      key={ex.name}
                      className="p-3 rounded-lg bg-slate-900/50 border border-purple-500/10"
                    >
                      <p className="text-sm font-semibold text-amber-100">{ex.name}</p>
                      <p className="text-xs text-purple-400 mt-0.5">{ex.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wide mb-2">
                  Strategies
                </h4>
                <ul className="space-y-1.5">
                  {card.strategies.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-purple-300/70">
                      <span className="text-amber-400 mt-0.5">✦</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}


export function TutorialPageContent() {
  const [activeChapter, setActiveChapter] = useState(TUTORIAL_CHAPTERS[0].id);
  const [stepIndex, setStepIndex] = useState(0);

  const chapter = TUTORIAL_CHAPTERS.find((c) => c.id === activeChapter)!;
  const currentStep = chapter.steps[stepIndex];

  const handleChapterChange = (id: string) => {
    setActiveChapter(id);
    setStepIndex(0);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-8 h-8 text-amber-400" />
          <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-cinzel)] text-amber-200">
            Tutorial
          </h1>
        </div>
        <p className="text-purple-400/70 mb-10">
          Everything you need to master the art of cap conquest.
        </p>
      </motion.div>

      <div className="mb-12">
        <QuickStartGuide />
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold text-amber-200 mb-4 font-[family-name:var(--font-cinzel)]">
          Chapters
        </h2>
        <ChapterNav activeChapter={activeChapter} onSelect={handleChapterChange} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeChapter}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-purple-300/60 mb-6">{chapter.description}</p>

          {/* Step-by-step walkthrough for current chapter */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-1">
                {chapter.steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setStepIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                      i === stepIndex
                        ? "bg-amber-400 w-6"
                        : i < stepIndex
                          ? "bg-amber-400/50"
                          : "bg-purple-600/50"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-purple-400">
                Step {stepIndex + 1} of {chapter.steps.length}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <StepCard step={currentStep} index={0} />
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-between mt-4">
              <Button
                variant="secondary"
                size="sm"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((s) => s - 1)}
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={stepIndex === chapter.steps.length - 1}
                onClick={() => setStepIndex((s) => s + 1)}
              >
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* All steps overview */}
          <h3 className="text-lg font-bold text-amber-200/80 mb-4 font-[family-name:var(--font-cinzel)]">
            All Topics in This Chapter
          </h3>
          <div className="space-y-4">
            {chapter.steps.map((step, i) => (
              <StepCard key={step.id} step={step} index={i} />
            ))}
          </div>

        </motion.div>
      </AnimatePresence>

      <CardTypeGuideSection />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-center p-8 rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-950/20 to-purple-950/20"
      >
        <h3 className="text-xl font-bold text-shimmer font-[family-name:var(--font-cinzel)] mb-2">
          Ready to Put Your Cap On It?
        </h3>
        <p className="text-purple-300/70 mb-6">
          You know the rules. Now find a vessel and claim it as your own.
        </p>
        <Link href="/explore">
          <Button variant="magical" size="lg">
            Enter the Arena
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
