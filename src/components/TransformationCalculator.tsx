"use client";

import React, { useMemo, useState } from "react";
import { Barbell, Fire, Drop } from "@phosphor-icons/react";

type Goal = "fat-loss" | "muscle-gain" | "recomp";

const GOALS: { id: Goal; label: string; tag: string }[] = [
  { id: "fat-loss", label: "Fat Loss", tag: "Shred" },
  { id: "muscle-gain", label: "Muscle Gain", tag: "Natty Bulk" },
  { id: "recomp", label: "Recomp", tag: "Lean Gains" },
];

export function TransformationCalculator() {
  const [goal, setGoal] = useState<Goal>("fat-loss");
  const [currentKg, setCurrentKg] = useState(78);
  const [targetKg, setTargetKg] = useState(70);
  const [daysPerWeek, setDaysPerWeek] = useState(5);

  const metrics = useMemo(() => {
    // Mifflin-inspired baseline scaled by training frequency
    const activityMult = 1.3 + daysPerWeek * 0.085;
    const maintenance = Math.round(currentKg * 24 * activityMult);

    let calories = maintenance;
    if (goal === "fat-loss") calories = Math.max(1550, maintenance - 480);
    if (goal === "muscle-gain") calories = maintenance + 320;
    if (goal === "recomp") calories = maintenance - 120;

    const proteinGrams = Math.round(
      (goal === "fat-loss" ? 2.1 : 1.9) * Math.min(currentKg, Math.max(targetKg, 50))
    );
    const milkMl = goal === "muscle-gain" ? 1000 : goal === "recomp" ? 750 : 500;
    const deltaKg = Math.abs(currentKg - targetKg);
    const ratePerWeek = goal === "fat-loss" ? 0.55 : goal === "muscle-gain" ? 0.35 : 0.25;
    const weeks = deltaKg === 0 ? 4 : Math.max(4, Math.round(deltaKg / ratePerWeek));

    return { calories, proteinGrams, milkMl, weeks };
  }, [goal, currentKg, targetKg, daysPerWeek]);

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-1.5">
      <div className="rounded-[calc(2rem-0.375rem)] bg-[#101014]/95 p-6 md:p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span className="inline-block rounded-full border border-[#D4FF00]/30 bg-[#D4FF00]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4FF00]">
              Interactive Goal Engine
            </span>
            <h3 className="mt-2 font-display text-xl md:text-2xl font-bold text-white">
              Transformation Goal Calculator
            </h3>
          </div>
          <span className="font-mono text-xs text-white/50">
            Milkholic Macro Presets
          </span>
        </div>

        {/* Goal Selector */}
        <div className="grid grid-cols-3 gap-2 mb-6 rounded-2xl border border-white/10 bg-black/40 p-1.5">
          {GOALS.map((g) => {
            const active = goal === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setGoal(g.id)}
                className={`rounded-xl px-3 py-2.5 text-left transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  active
                    ? "bg-[#D4FF00] text-[#0A0A0C] shadow-[0_0_20px_rgba(212,255,0,0.25)]"
                    : "text-white/65 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                <div className="font-mono text-[9px] uppercase tracking-wider opacity-75">
                  {g.tag}
                </div>
                <div className="text-xs md:text-sm font-bold">{g.label}</div>
              </button>
            );
          })}
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-white/60">Current Weight</span>
              <span className="font-mono font-bold text-white">{currentKg} kg</span>
            </div>
            <input
              type="range"
              min={45}
              max={135}
              value={currentKg}
              onChange={(e) => setCurrentKg(Number(e.target.value))}
              className="w-full accent-[#D4FF00] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-white/60">Target Weight</span>
              <span className="font-mono font-bold text-[#FFB800]">{targetKg} kg</span>
            </div>
            <input
              type="range"
              min={45}
              max={125}
              value={targetKg}
              onChange={(e) => setTargetKg(Number(e.target.value))}
              className="w-full accent-[#FFB800] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-white/60">Gym Days / Week</span>
              <span className="font-mono font-bold text-[#D4FF00]">{daysPerWeek} days</span>
            </div>
            <input
              type="range"
              min={2}
              max={7}
              value={daysPerWeek}
              onChange={(e) => setDaysPerWeek(Number(e.target.value))}
              className="w-full accent-[#D4FF00] cursor-pointer"
            />
          </div>
        </div>

        {/* Live Output Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] text-white/55">
              <Fire weight="light" className="h-3.5 w-3.5 text-[#FFB800]" />
              <span>Daily Target</span>
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-white tabular-nums">
              {metrics.calories} <span className="text-xs text-white/50">kcal</span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] text-white/55">
              <Barbell weight="light" className="h-3.5 w-3.5 text-[#D4FF00]" />
              <span>Natty Protein</span>
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-[#D4FF00] tabular-nums">
              {metrics.proteinGrams} <span className="text-xs text-white/50">g/day</span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] text-white/55">
              <Drop weight="light" className="h-3.5 w-3.5 text-sky-300" />
              <span>Milkholic Fuel</span>
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-white tabular-nums">
              {metrics.milkMl} <span className="text-xs text-white/50">ml</span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
            <div className="text-[11px] text-white/55">Est. Timeline</div>
            <div className="mt-1 font-mono text-xl font-bold text-[#FFB800] tabular-nums">
              ~{metrics.weeks} <span className="text-xs text-white/50">weeks</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
