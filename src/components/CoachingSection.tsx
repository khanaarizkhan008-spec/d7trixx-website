"use client";

import React from "react";
import { ArrowUpRight, Flame, Barbell, Drop } from "@phosphor-icons/react";
import { TiltCard } from "./TiltCard";
import { TransformationCalculator } from "./TransformationCalculator";

const COACHING_PLANS = [
  {
    tag: "01 // SHRED",
    title: "Fat Loss Protocol",
    desc: "Sustainable calorie deficit built around South Indian & home-cooked meals. Zero starvation, weekly check-ins, and cardio that doesn't kill your soul.",
    highlight: "Most Popular",
    accent: "lime" as const,
    icon: Flame,
    bullets: ["Custom macro split", "Weekly physique audit", "Form-check video feedback"],
  },
  {
    tag: "02 // HYPERTROPHY",
    title: "Natty Muscle Gain",
    desc: "Progressive overload programming engineered for natural lifters. Track every PR, fix weak-point biomechanics, and build Chotta Bheem density.",
    highlight: "Strength Focus",
    accent: "gold" as const,
    icon: Barbell,
    bullets: ["4–6 day split options", "PR progression tracker", "Direct WhatsApp support"],
  },
  {
    tag: "03 // NUTRITION",
    title: "Milkholic Meal Plans",
    desc: "High-protein, dairy-powered & budget-friendly meal blueprints. Hit 140g+ protein daily without breaking the bank on exotic ingredients.",
    highlight: "Signature",
    accent: "lime" as const,
    icon: Drop,
    bullets: ["Veg & Non-Veg options", "Milk & paneer protein hacks", "Supplement stack guide"],
  },
];

export function CoachingSection() {
  return (
    <section
      id="coaching"
      className="relative z-20 py-24 md:py-36 px-4 sm:px-8 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Right-aligned column on desktop so 3D Deepak owns the left stage */}
        <div className="w-full lg:ml-auto lg:w-[60%]">
          <span className="inline-block rounded-full border border-[#FFB800]/30 bg-[#FFB800]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFB800]">
            1-on-1 Online Coaching
          </span>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Science-Backed Gains.{" "}
            <span className="text-[#D4FF00]">Zero BS.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-white/65 leading-relaxed">
            300+ clients transformed across fat loss, natty hypertrophy, and Milkholic
            nutrition. Pick your protocol and dial in your numbers below.
          </p>

          {/* 3D-Tilting Coaching Plan Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {COACHING_PLANS.map((plan) => {
              const Icon = plan.icon;
              return (
                <TiltCard key={plan.title} accent={plan.accent}>
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-[0.18em] text-white/50">
                          {plan.tag}
                        </span>
                        <Icon
                          weight="light"
                          className={`h-5 w-5 ${
                            plan.accent === "lime" ? "text-[#D4FF00]" : "text-[#FFB800]"
                          }`}
                        />
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-white">
                        {plan.title}
                      </h3>

                      <p className="mt-2.5 text-xs leading-relaxed text-white/60">
                        {plan.desc}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
                        {plan.bullets.map((b) => (
                          <li key={b} className="text-[11px] text-white/75 flex items-center gap-2">
                            <span className="h-1 w-1 rounded-full bg-[#D4FF00]" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="#contact"
                      className="mt-6 group inline-flex items-center justify-between rounded-full border border-white/10 bg-white/[0.04] pl-4 pr-1.5 py-1.5 text-xs font-semibold text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#D4FF00]/50"
                    >
                      <span>Apply Now</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight weight="light" className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  </div>
                </TiltCard>
              );
            })}
          </div>

          {/* Interactive Transformation Goal Calculator */}
          <div className="mt-8">
            <TransformationCalculator />
          </div>
        </div>
      </div>
    </section>
  );
}
