"use client";

import React from "react";
import { LoaderOverlay } from "@/components/LoaderOverlay";
import { ArrivalPalaceScroll } from "@/components/ui/arrival-palace-scroll";

export default function HomePage() {
  return (
    <main className="w-full bg-[#141312]">
      <LoaderOverlay />
      <ArrivalPalaceScroll />
    </main>
  );
}
