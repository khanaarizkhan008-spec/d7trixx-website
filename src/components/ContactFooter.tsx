"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle, InstagramLogo, YoutubeLogo } from "@phosphor-icons/react";

export function ContactFooter() {
  const [inquiryType, setInquiryType] = useState<"coaching" | "collab">("coaching");
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !handle.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      className="relative z-20 pt-24 pb-16 px-4 sm:px-8 lg:px-16 border-t border-white/10"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="w-full lg:w-[58%]">
          <span className="inline-block rounded-full border border-[#D4FF00]/30 bg-[#D4FF00]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4FF00]">
            Booking &amp; Collabs
          </span>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Ready to Transform{" "}
            <span className="text-[#FFB800]">or Collaborate?</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-white/65 leading-relaxed">
            Lock in your 1-on-1 coaching slot or pitch a brand campaign. Direct replies
            from Deepak &amp; team.
          </p>

          {/* Double-Bezel Form Container */}
          <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.03] p-1.5">
            <div className="rounded-[calc(2rem-0.375rem)] bg-[#111116]/95 p-6 md:p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle
                    weight="light"
                    className="mx-auto h-12 w-12 text-[#D4FF00]"
                  />
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Request Received, {name}!
                  </h3>
                  <p className="mt-2 text-sm text-white/65">
                    We&apos;ve logged your {inquiryType === "coaching" ? "1-on-1 Coaching" : "Brand Collab"} inquiry for{" "}
                    <span className="text-[#D4FF00] font-mono">{handle}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setHandle("");
                      setMessage("");
                    }}
                    className="mt-6 rounded-full border border-white/15 px-5 py-2 text-xs font-semibold text-white/80 hover:border-[#D4FF00]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Inquiry Type Switch */}
                  <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-black/40 p-1.5">
                    <button
                      type="button"
                      onClick={() => setInquiryType("coaching")}
                      className={`rounded-xl py-2.5 text-xs font-bold transition-all duration-300 ${
                        inquiryType === "coaching"
                          ? "bg-[#D4FF00] text-[#0A0A0C]"
                          : "text-white/65 hover:text-white"
                      }`}
                    >
                      1-on-1 Coaching
                    </button>
                    <button
                      type="button"
                      onClick={() => setInquiryType("collab")}
                      className={`rounded-xl py-2.5 text-xs font-bold transition-all duration-300 ${
                        inquiryType === "collab"
                          ? "bg-[#FFB800] text-[#0A0A0C]"
                          : "text-white/65 hover:text-white"
                      }`}
                    >
                      Brand Collab
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-white/55 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Arjun / Brand Name"
                        className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#D4FF00] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-white/55 mb-1.5">
                        Email or Instagram @
                      </label>
                      <input
                        type="text"
                        required
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        placeholder="@yourhandle or email"
                        className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#D4FF00] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-white/55 mb-1.5">
                      {inquiryType === "coaching"
                        ? "Current Weight, Goal & Timeline"
                        : "Campaign Brief & Deliverables"}
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        inquiryType === "coaching"
                          ? "78kg -> 70kg fat loss, 5 days/week gym, vegetarian/milkholic..."
                          : "Product launch reel + story integration..."
                      }
                      className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#D4FF00] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#D4FF00] pl-6 pr-2 py-2.5 text-sm font-bold text-[#0A0A0C] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#e4ff5c] active:scale-[0.98]"
                  >
                    <span>
                      {inquiryType === "coaching"
                        ? "Book Coaching Slot"
                        : "Send Collab Brief"}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0C]/10 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight weight="light" className="h-4 w-4 text-[#0A0A0C]" />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct Social Links & Copyright */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/d7trixx/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/80 hover:border-[#D4FF00]/50 hover:text-white transition-colors"
              >
                <InstagramLogo weight="light" className="h-4 w-4 text-[#D4FF00]" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.youtube.com/@D7trixx"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/80 hover:border-[#FFB800]/50 hover:text-white transition-colors"
              >
                <YoutubeLogo weight="light" className="h-4 w-4 text-[#FFB800]" />
                <span>YouTube</span>
              </a>
            </div>

            <p className="font-mono text-[11px] text-white/40">
              © {new Date().getFullYear()} Deepak S B (@d7trixx). Natty &amp; Milkholic.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
