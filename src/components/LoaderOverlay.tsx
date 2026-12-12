"use client";

import React, { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";

export function LoaderOverlay() {
  const { progress, active } = useProgress();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!active && progress >= 100) {
      const t = setTimeout(() => setDismissed(true), 420);
      return () => clearTimeout(t);
    }
  }, [active, progress]);

  useEffect(() => {
    const safety = setTimeout(() => setDismissed(true), 4500);
    return () => clearTimeout(safety);
  }, []);

  if (dismissed) return null;

  const pct = Math.min(100, Math.round(progress));
  const fading = !active && pct >= 100;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#141312] transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-6 px-6">
        {/* Minimal rotating editorial ring + serif monogram */}
        <div className="relative flex h-20 w-20 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-[#f3ebe0]/12" />
          <span
            className="absolute inset-0 rounded-full border border-transparent border-t-[#c9a468] animate-spin"
            style={{ animationDuration: "1.6s" }}
          />
          <span className="font-serif italic text-2xl tracking-tight text-[#f3ebe0]">
            D7
          </span>
        </div>

        {/* Hairline progress sweep */}
        <div className="w-36 h-[1px] overflow-hidden bg-[#f3ebe0]/12">
          <div
            className="h-full bg-[#c9a468] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{ width: `${Math.max(pct, 12)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
