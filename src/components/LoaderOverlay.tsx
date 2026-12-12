"use client";

import React, { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";

export function LoaderOverlay() {
  const { progress, active } = useProgress();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!active && progress >= 100) {
      const t = setTimeout(() => setDismissed(true), 450);
      return () => clearTimeout(t);
    }
  }, [active, progress]);

  useEffect(() => {
    const safety = setTimeout(() => setDismissed(true), 5000);
    return () => clearTimeout(safety);
  }, []);

  if (dismissed) return null;

  const pct = Math.min(100, Math.round(progress));

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#141312] transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        !active && pct >= 100 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-sm px-6">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#c9a468]">
            D7TRIXX // 3D STAGE
          </span>
          <span className="font-mono text-xs text-[#f3ebe0]/70 tabular-nums">{pct}%</span>
        </div>

        <div className="rounded-full border border-[#f3ebe0]/15 bg-[#1d1c1a] p-1">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#141312]">
            <div
              className="h-full rounded-full bg-[#c9a468] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
              style={{ width: `${Math.max(pct, 6)}%` }}
            />
          </div>
        </div>

        <p className="mt-4 text-center text-[10px] uppercase tracking-[0.26em] text-[#f3ebe0]/45">
          Calibrating Studio Lighting &amp; Mixamo Rig
        </p>
      </div>
    </div>
  );
}
