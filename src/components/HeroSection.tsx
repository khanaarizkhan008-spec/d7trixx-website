"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Sparkle } from "@phosphor-icons/react";

function useCountUp(target: number, durationMs = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * ease));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);
  return val;
}

export function HeroSection() {
  const igCount = useCountUp(600);
  const ytCount = useCountUp(370);
  const clientCount = useCountUp(300);

  return (
    <section
      id="hero"
      className="relative z-20 min-h-[100dvh] flex items-center pt-28 pb-24 px-4 sm:px-8 lg:px-16"
    >
      {/* Subtle hero radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[520px] w-[520px] rounded-full bg-[#D4FF00]/[0.07] blur-[140px]"
      />

      <div className="mx-auto w-full max-w-7xl">
        <div className="w-full lg:w-[58%]">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
            <Sparkle weight="light" className="h-3.5 w-3.5 text-[#D4FF00]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/80">
              Natty • Milkholic • Chotta Bheem Energy
            </span>
          </div>

          {/* Kinetic Display Headline */}
          <h1 className="mt-6 font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-white">
            Lifting &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4FF00] via-[#E9FF70] to-[#FFB800]">
              Nutrition
            </span>{" "}
            Delivered Funnily.
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/65">
            I&apos;m <strong className="text-white font-semibold">Deepak S B (@d7trixx)</strong> —
            Tamil &amp; Malayalam fitness creator, lifetime natty lifter, and online
            transformation coach turning serious gains into zero-ego comedy.
          </p>

          {/* Live Social Proof Counters */}
          <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5 max-w-xl">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 sm:p-4">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#D4FF00] tabular-nums">
                {igCount}K+
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/55">
                IG Followers
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 sm:p-4">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#FFB800] tabular-nums">
                {ytCount}K+
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/55">
                YT Subscribers
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 sm:p-4">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                {clientCount}+
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/55">
                Transformations
              </div>
            </div>
          </div>

          {/* Primary CTA + Secondary Jump */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#coaching"
              className="group inline-flex items-center gap-3.5 rounded-full bg-[#D4FF00] pl-6 pr-2 py-2.5 text-sm font-bold text-[#0A0A0C] shadow-[0_0_36px_rgba(212,255,0,0.28)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#e3ff59] active:scale-[0.98]"
            >
              <span>Start Your Transformation</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0A0A0C]/10 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowUpRight weight="light" className="h-4 w-4 text-[#0A0A0C]" />
              </span>
            </a>

            <a
              href="#vault"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white/85 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#FFB800]/50 hover:text-white"
            >
              <span>Grab Supplement Codes</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
