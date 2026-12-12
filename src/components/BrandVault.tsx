"use client";

import React, { useState } from "react";
import { Check, Copy, Lightning } from "@phosphor-icons/react";
import { TiltCard } from "./TiltCard";

const BRAND_CODES = [
  {
    brand: "Guardian GNC",
    perk: "Up to 50% OFF + Extra Creator Savings",
    code: "DEEPAK50",
    accent: "lime" as const,
  },
  {
    brand: "YouWeFit",
    perk: "10% OFF Performance Gear & Nutrition",
    code: "DEEPAK10",
    accent: "gold" as const,
  },
  {
    brand: "Dynamite Preworkout",
    perk: "10% OFF High-Stim Pre-Workout",
    code: "DEEPAK10",
    accent: "lime" as const,
  },
  {
    brand: "Supply6",
    perk: "Exclusive Chotta Bheem Discount",
    code: "BHEEM",
    accent: "gold" as const,
  },
];

export function BrandVault() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (code: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex((prev) => (prev === idx ? null : prev)), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex((prev) => (prev === idx ? null : prev)), 2200);
    }
  };

  return (
    <section
      id="vault"
      className="relative z-20 py-24 md:py-36 px-4 sm:px-8 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Right-aligned on desktop so 3D Deepak aims from the left */}
        <div className="w-full lg:ml-auto lg:w-[60%]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB800]/30 bg-[#FFB800]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFB800]">
            <Lightning weight="light" className="h-3 w-3" />
            Sponsor &amp; Affiliate Vault
          </span>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Creator{" "}
            <span className="text-[#D4FF00]">Discount Codes.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-white/65 leading-relaxed">
            Tap any code to copy it instantly. Tested in my daily natty stack—zero
            compromise on quality or budget.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BRAND_CODES.map((item, idx) => {
              const isCopied = copiedIndex === idx;
              return (
                <TiltCard key={`${item.brand}-${item.code}`} accent={item.accent}>
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                        Official Partner
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-white">
                        {item.brand}
                      </h3>
                      <p className="mt-1.5 text-xs text-white/60">{item.perk}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.code, idx)}
                      className={`mt-6 flex w-full items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${
                        isCopied
                          ? "border-[#D4FF00] bg-[#D4FF00] text-[#0A0A0C]"
                          : "border-white/15 bg-black/40 text-white hover:border-[#D4FF00]/60"
                      }`}
                    >
                      <span className="font-mono text-sm font-bold tracking-[0.18em]">
                        {item.code}
                      </span>
                      <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider font-bold">
                        {isCopied ? (
                          <>
                            <Check weight="bold" className="h-4 w-4" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy weight="light" className="h-4 w-4 text-[#D4FF00]" />
                            Copy
                          </>
                        )}
                      </span>
                    </button>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
