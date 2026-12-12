"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, InstagramLogo, YoutubeLogo, Play } from "@phosphor-icons/react";
import { TiltCard } from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

const CONTENT_PILLARS = [
  {
    category: "GYM COMEDY & PRANKS",
    title: "When the Preworkout Hits Too Hard",
    stats: "2.4M+ Avg Views",
    desc: "Unfiltered Tamil & Malayalam gym humor, relatable spotter fails, and zero-ego locker room skits that keep lifting fun.",
    platform: "Instagram Reels",
    url: "https://www.instagram.com/d7trixx/",
    accent: "lime" as const,
  },
  {
    category: "MILKHOLIC NUTRITION",
    title: "What I Eat in a Day (Natty Edition)",
    stats: "1.8M+ Avg Views",
    desc: "High-protein desi meals, 1-liter milk challenges, and macro breakdowns proving you don't need fancy imported food to grow.",
    platform: "YouTube Shorts",
    url: "https://www.youtube.com/@D7trixx",
    accent: "gold" as const,
  },
  {
    category: "VIRAL CHALLENGES",
    title: "Chotta Bheem Strength Challenges",
    stats: "3.1M+ Avg Views",
    desc: "Public strength tests, heavy compound PRs, and surprise collabs pushing natural strength limits in front of live crowds.",
    platform: "YouTube & IG",
    url: "https://www.youtube.com/@D7trixx",
    accent: "lime" as const,
  },
];

export function ReelsShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (window.innerWidth >= 768) {
        gsap.fromTo(
          el,
          { x: 40 },
          {
            x: -60,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "bottom 15%",
              scrub: 1.2,
            },
          }
        );
      }
    }, trackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="reels"
      className="relative z-20 py-24 md:py-36 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="w-full lg:w-[58%]">
          <span className="inline-block rounded-full border border-[#D4FF00]/30 bg-[#D4FF00]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4FF00]">
            Viral Content &amp; Reels
          </span>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Heavy Lifts.{" "}
            <span className="text-[#FFB800]">Heavier Laughs.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-white/65 leading-relaxed">
            Millions of views across Instagram and YouTube—blending Tamil &amp; Malayalam
            comedy with real natty hypertrophy education.
          </p>

          {/* Direct Creator Channel Pills */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://www.instagram.com/d7trixx/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] pl-4 pr-2 py-2 text-xs font-semibold text-white transition-all duration-500 hover:border-[#D4FF00]/60"
            >
              <InstagramLogo weight="light" className="h-4 w-4 text-[#D4FF00]" />
              <span>@d7trixx (600K+)</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight weight="light" className="h-3.5 w-3.5" />
              </span>
            </a>

            <a
              href="https://www.youtube.com/@D7trixx"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] pl-4 pr-2 py-2 text-xs font-semibold text-white transition-all duration-500 hover:border-[#FFB800]/60"
            >
              <YoutubeLogo weight="light" className="h-4 w-4 text-[#FFB800]" />
              <span>@D7trixx (370K+)</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight weight="light" className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </div>

        {/* Horizontal Scroll-Linked Pillar Track */}
        <div
          ref={trackRef}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 lg:w-[78%]"
        >
          {CONTENT_PILLARS.map((pillar) => (
            <TiltCard key={pillar.title} accent={pillar.accent}>
              <a
                href={pillar.url}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col h-full justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#D4FF00]">
                      {pillar.category}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white transition-transform duration-500 group-hover:scale-110">
                      <Play weight="light" className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-white group-hover:text-[#D4FF00] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-white/60">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-mono text-[11px] font-bold text-[#FFB800]">
                    {pillar.stats}
                  </span>
                  <span className="text-[11px] text-white/60 flex items-center gap-1">
                    {pillar.platform}
                    <ArrowUpRight weight="light" className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
