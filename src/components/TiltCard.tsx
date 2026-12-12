"use client";

import React, { useRef, useState } from "react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  accent?: "lime" | "gold";
}

export function TiltCard({
  children,
  className = "",
  innerClassName = "",
  accent = "lime",
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
  );
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 10;
    const rotX = (0.5 - py) * 10;
    setTransform(
      `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(
        2
      )}deg) scale3d(1.015,1.015,1.015)`
    );
    setGlowPos({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
    setGlowPos((prev) => ({ ...prev, opacity: 0 }));
  };

  const glowColor =
    accent === "lime" ? "rgba(212, 255, 0, 0.14)" : "rgba(255, 184, 0, 0.14)";

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ transform }}
      className={`relative rounded-[2rem] border border-white/10 bg-white/[0.03] p-1.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform ${className}`}
    >
      {/* Dynamic pointer spotlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[2rem] transition-opacity duration-500"
        style={{
          opacity: glowPos.opacity,
          background: `radial-gradient(360px circle at ${glowPos.x}% ${glowPos.y}%, ${glowColor}, transparent 65%)`,
        }}
      />
      {/* Double-Bezel Inner Core */}
      <div
        className={`relative h-full rounded-[calc(2rem-0.375rem)] bg-[#111116]/90 p-6 md:p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
