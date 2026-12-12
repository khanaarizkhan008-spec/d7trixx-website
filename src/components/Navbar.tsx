"use client";

import React, { useState } from "react";
import { ArrowUpRight, InstagramLogo, YoutubeLogo } from "@phosphor-icons/react";

const NAV_LINKS = [
  { label: "Coaching", href: "#coaching" },
  { label: "Reels", href: "#reels" },
  { label: "Vault", href: "#vault" },
  { label: "Book", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-30 flex justify-center px-4 pt-5 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex items-center gap-2 md:gap-6 rounded-full border border-white/10 bg-[#111116]/75 px-4 py-2 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
        >
          {/* Brand Pill */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 pr-2 group"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#D4FF00] shadow-[0_0_12px_#D4FF00] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-125" />
            <span className="font-display text-sm font-extrabold tracking-wider text-white">
              D7TRIXX
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-white/70 transition-colors duration-300 hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA Button-in-Button */}
          <a
            href="#coaching"
            className="hidden md:inline-flex items-center gap-2.5 rounded-full bg-[#D4FF00] pl-4 pr-1.5 py-1.5 text-xs font-bold text-[#0A0A0C] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#e1ff4d] active:scale-[0.98] group"
          >
            <span>Start Coaching</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0A0A0C]/10 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
              <ArrowUpRight weight="light" className="h-3.5 w-3.5 text-[#0A0A0C]" />
            </span>
          </a>

          {/* Mobile Hamburger Morph */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white"
          >
            <span
              className={`absolute h-[1.5px] w-4 bg-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? "rotate-45 translate-y-0" : "-translate-y-1"
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-4 bg-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? "-rotate-45 translate-y-0" : "translate-y-1"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Fullscreen Overlay */}
      <div
        className={`fixed inset-0 z-20 flex flex-col justify-between bg-[#0A0A0C]/90 px-6 pt-28 pb-10 backdrop-blur-3xl transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-4">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${idx * 70 + 80}ms` : "0ms" }}
              className={`font-display text-4xl font-extrabold tracking-tight text-white transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4 border-t border-white/10 pt-6">
          <a
            href="https://www.instagram.com/d7trixx/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/80"
          >
            <InstagramLogo weight="light" className="h-4 w-4 text-[#D4FF00]" />
            <span>@d7trixx</span>
          </a>
          <a
            href="https://www.youtube.com/@D7trixx"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/80"
          >
            <YoutubeLogo weight="light" className="h-4 w-4 text-[#FFB800]" />
            <span>@D7trixx</span>
          </a>
        </div>
      </div>
    </>
  );
}
