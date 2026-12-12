"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Dumbbell,
  Flame,
  IndianRupee,
  MessageCircle,
  Milk,
  Play,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { InstagramLogo, YoutubeLogo } from "@phosphor-icons/react";
import { Scene3D } from "@/components/Scene3D";
import type { ScrollState } from "@/components/D7trixxCharacter";

type Lang = "en" | "ta";

const LOCALE_COPY: Record<
  Lang,
  {
    openingKicker: string;
    openingTitle: string;
    noteNumber: string;
    noteText: string;
    statement: [string, string, string];
    ctaTitle: string;
    houseKicker: string;
    houseTitleBefore: string;
    houseTitleItalic: string;
    houseText: string;
    stayKicker: string;
    stayTitleBefore: string;
    stayTitleItalic: string;
    stayCta: string;
    calcKicker: string;
    calcTitleBefore: string;
    calcTitleItalic: string;
    calcDesc: string;
    vaultKicker: string;
    vaultTitleBefore: string;
    vaultTitleItalic: string;
    vaultHint: string;
    contactKicker: string;
    contactTitleBefore: string;
    contactTitleItalic: string;
    contactDesc: string;
  }
> = {
  en: {
    openingKicker: "Deepak S B · Chotta Bheem Energy",
    openingTitle: "Enter strong.",
    noteNumber: "01 / Online Transformation",
    noteText: "Natty strength, Milkholic macros, and zero-ego gym comedy.",
    statement: ["Lifting &", "nutrition,", "delivered funnily."],
    ctaTitle: "Start your transformation.",
    houseKicker: "The Coach",
    houseTitleBefore: "Built around one long line of ",
    houseTitleItalic: "natty gains.",
    houseText:
      "Deepak S B (@d7trixx) is a Tamil & Malayalam fitness creator and online transformation coach turning serious strength training and Milkholic nutrition into zero-ego comedy.",
    stayKicker: "1-on-1 Coaching & Content",
    stayTitleBefore: "Science-backed training, dinner under the ",
    stayTitleItalic: "macros.",
    stayCta: "Start your transformation",
    calcKicker: "Indian Macro Engine",
    calcTitleBefore: "Calculate your ",
    calcTitleItalic: "daily target.",
    calcDesc:
      "Built for Indian home kitchens, hostels, and Milkholic lifters. Pick your goal and diet style to get your daily calories, protein, and ₹ budget.",
    vaultKicker: "Sponsor Vault",
    vaultTitleBefore: "Creator ",
    vaultTitleItalic: "discount codes.",
    vaultHint: "Tap any code to copy",
    contactKicker: "Booking & Collabs",
    contactTitleBefore: "Ready to train ",
    contactTitleItalic: "together?",
    contactDesc:
      "Apply for 1-on-1 online coaching (UPI / India & Global) or pitch a brand campaign. Direct replies from Deepak & team.",
  },
  ta: {
    openingKicker: "Vanakkam Machi · Chotta Bheem Energy",
    openingTitle: "Mass-aa vaanga.",
    noteNumber: "01 / Online Transformation",
    noteText: "Natty strength, Milkholic diet & zero-ego Tamil gym comedy.",
    statement: ["Weight podu,", "sirichitte", "body build pannu."],
    ctaTitle: "Un transformation start pannu.",
    houseKicker: "Namma Coach",
    houseTitleBefore: "Full-aa natural & ",
    houseTitleItalic: "natty gains da.",
    houseText:
      "Deepak S B (@d7trixx) — Tamil & Malayalam fitness creator. Serious-aa workout pannitu, Milkholic diet-oda jolly-aa transformation panna vaipparu.",
    stayKicker: "1-on-1 Coaching & Reels",
    stayTitleBefore: "Veetu saapadu-la ",
    stayTitleItalic: "proper macros.",
    stayCta: "Coaching join pannu",
    calcKicker: "Namma Macro Engine",
    calcTitleBefore: "Un daily target ",
    calcTitleItalic: "check pannu.",
    calcDesc:
      "Veetu kitchen, hostel, ellathukum set aagura maari Indian diet presets. Calories, protein, milk & ₹ budget-a udane paaru machi.",
    vaultKicker: "Sponsor Vault",
    vaultTitleBefore: "Creator ",
    vaultTitleItalic: "discount codes-u.",
    vaultHint: "Code-a tap panni copy pannu",
    contactKicker: "Booking & Collabs",
    contactTitleBefore: "Serndhu train ",
    contactTitleItalic: "pannalama?",
    contactDesc:
      "1-on-1 online coaching slot book pannu (UPI / Global) illa brand collab pitch anuppu. Direct-aa Deepak team reply pannuvanga.",
  },
};

const NAV = { brand: "D7TRIXX", number: "/ 01", place: "Natty · Milkholic" };

const FACTS = [
  { title: "Instagram", value: "600K+ Followers", Icon: InstagramLogo },
  { title: "YouTube", value: "370K+ Subscribers", Icon: YoutubeLogo },
  { title: "Transformations", value: "300+ Clients", Icon: Users },
  { title: "Status", value: "100% Lifetime Natty", Icon: Trophy },
] as const;

const EXTRA_INFO = [
  {
    kicker: "Origin & Voice",
    title: "Tamil & Malayalam Creator",
    text: "Bridging South Indian gym culture with science-backed lifting and relatable regional comedy.",
  },
  {
    kicker: "Diet Philosophy",
    title: "Milkholic & Home Food",
    text: "No fancy imported supplements required—built around milk, paneer, eggs, dal, idli, and dosa.",
  },
  {
    kicker: "Coaching Standard",
    title: "Weekly Form & Macro Audits",
    text: "Every 1-on-1 client gets personalized split adjustments, WhatsApp check-ins, and sustainable habits.",
  },
] as const;

const HOUSE = {
  kicker: "The Coach",
  title: { before: "Built around one long line of ", italic: "natty gains." },
  text: "Deepak S B (@d7trixx) is a Tamil & Malayalam fitness creator and online transformation coach turning serious strength training and Milkholic nutrition into zero-ego comedy.",
};

const STAY = {
  kicker: "1-on-1 Coaching & Content",
  title: { before: "Science-backed training, dinner under the ", italic: "macros." },
  cta: "Start your transformation",
};

const PROGRAMS = [
  {
    Icon: Flame,
    art: "01 · Shred",
    title: "Fat Loss Protocol",
    text: "Sustainable calorie deficit built around South Indian & home-cooked meals. Weekly physique audits and zero-starvation macros.",
    link: "#calculator",
    linkLabel: "Calculate deficit",
  },
  {
    Icon: Dumbbell,
    art: "02 · Hypertrophy",
    title: "Natty Muscle Gain",
    text: "Progressive overload programming engineered for natural lifters. Track every PR and build Chotta Bheem strength.",
    link: "https://www.youtube.com/@D7trixx",
    linkLabel: "Watch @D7trixx",
  },
  {
    Icon: Milk,
    art: "03 · Milkholic",
    title: "Milk-Powered Nutrition",
    text: "High-protein dairy & budget-friendly meal plans alongside gym comedy, pranks, and viral strength challenges.",
    link: "https://www.instagram.com/d7trixx/",
    linkLabel: "Follow @d7trixx",
  },
] as const;

type ReelCategory = "all" | "comedy" | "milkholic" | "challenge";

const FAMOUS_REELS: {
  id: string;
  category: Exclude<ReelCategory, "all">;
  views: string;
  platform: string;
  thumbnail: string;
  titleEn: string;
  titleTa: string;
  captionEn: string;
  captionTa: string;
  url: string;
}[] = [
  {
    id: "reel-1",
    category: "comedy",
    views: "3.1M+ Views",
    platform: "Instagram Reel",
    thumbnail: "/assets/thumbnails/post-comedy.jpg",
    titleEn: "When the Preworkout Hits Too Hard",
    titleTa: "Preworkout Over-aa Pona Moment",
    captionEn: "Relatable Tamil & Malayalam gym skits, spotter fails, and zero-ego locker room humor.",
    captionTa: "Gym-la friend spot panna vandhu panra alapparai & preworkout energy.",
    url: "https://www.instagram.com/d7trixx/",
  },
  {
    id: "reel-2",
    category: "milkholic",
    views: "2.4M+ Views",
    platform: "YouTube Short",
    thumbnail: "/assets/thumbnails/post-milkholic.jpg",
    titleEn: "Milkholic: 1 Liter Milk & Natty Macros",
    titleTa: "Milkholic: 1L Paal & Desi Protein",
    captionEn: "What I eat in a day on a budget—proving dairy, paneer & home food build real size.",
    captionTa: "Expensive supplement illama veetu saapadu & paal vechu daily protein hit.",
    url: "https://www.youtube.com/@D7trixx",
  },
  {
    id: "reel-3",
    category: "challenge",
    views: "2.8M+ Views",
    platform: "Instagram Reel",
    thumbnail: "/assets/thumbnails/post-challenge.jpg",
    titleEn: "Chotta Bheem Strength Challenge",
    titleTa: "Chotta Bheem Heavy Lift Challenge",
    captionEn: "Public deadlift & arm-strength challenges pushing natural lifters to hit surprise PRs.",
    captionTa: "Crowd munnadi heavy PR lift panni mass kaatra viral challenge.",
    url: "https://www.instagram.com/d7trixx/",
  },
  {
    id: "reel-4",
    category: "comedy",
    views: "1.9M+ Views",
    platform: "YouTube Short",
    thumbnail: "/assets/thumbnails/post-diet.jpg",
    titleEn: "Gym Bro vs Mom's Kitchen Diet",
    titleTa: "Gym Bro vs Amma Samayal",
    captionEn: "Trying to weigh rice while mom adds two extra ladles of ghee—every Indian lifter's life.",
    captionTa: "Calories count panna pona amma extra nei oothura classic Indian gym struggle.",
    url: "https://www.youtube.com/@D7trixx",
  },
];
const BRAND_CODES = [
  { brand: "Guardian GNC", perk: "Up to 50% OFF + Creator Perks", code: "DEEPAK50" },
  { brand: "YouWeFit", perk: "10% OFF Performance Gear & Supps", code: "DEEPAK10" },
  { brand: "Dynamite Preworkout", perk: "10% OFF High-Stim Pre-Workout", code: "DEEPAK10" },
  { brand: "Supply6", perk: "Exclusive Chotta Bheem Discount", code: "BHEEM" },
] as const;

type DietStyle = "south-indian" | "north-veg" | "hostel-budget";

const DIET_PRESETS: Record<
  DietStyle,
  { label: string; costInr: number; mealHint: string }
> = {
  "south-indian": {
    label: "South Indian Home",
    costInr: 210,
    mealHint: "Idli/Dosa + 200g Paneer/Chicken + 750ml Milk + Sambar",
  },
  "north-veg": {
    label: "North Indian Veg",
    costInr: 185,
    mealHint: "Roti + Dal + 60g Soya Chunks + Paneer + Curd & Milk",
  },
  "hostel-budget": {
    label: "Hostel / Budget",
    costInr: 155,
    mealHint: "Oats + 4 Eggs/Soya + 1L Milk + Roasted Peanuts & Banana",
  },
};

type Beat = { enter: readonly [number, number]; exit: readonly [number, number] };

const SHOWN = [-1, -0.5] as const;
const NEVER = [2, 2] as const;

const BEATS = {
  nav: { enter: SHOWN, exit: NEVER },
  kicker: { enter: SHOWN, exit: [0.16, 0.21] },
  title: { enter: SHOWN, exit: [0.17, 0.225] },
  noteNumber: { enter: [0.28, 0.32], exit: [0.43, 0.48] },
  noteText: { enter: [0.29, 0.33], exit: [0.44, 0.49] },
  row1: { enter: [0.53, 0.56], exit: [0.71, 0.75] },
  row2: { enter: [0.56, 0.59], exit: [0.71, 0.75] },
  row3: { enter: [0.59, 0.62], exit: [0.71, 0.75] },
  brand: { enter: [0.54, 0.57], exit: [0.71, 0.75] },
  kicker2: { enter: [0.81, 0.85], exit: NEVER },
  title2: { enter: [0.82, 0.86], exit: NEVER },
  cta: { enter: [0.85, 0.89], exit: NEVER },
} satisfies Record<string, Beat>;

type Name = keyof typeof BEATS;

const DUSK: (Beat & { coverage: number })[] = [
  { enter: [0.27, 0.32], exit: [0.44, 0.49], coverage: 0.22 },
  { enter: [0.79, 0.86], exit: NEVER, coverage: 0.32 },
];

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const arrive = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
const walk = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

const STILE = `
.arrival-palace-scroll {
  --aps-grotesk: var(--font-sans), "Albert Sans", ui-sans-serif, system-ui, sans-serif;
  --aps-serif: var(--font-serif), "Instrument Serif", ui-serif, Georgia, serif;
  --aps-mono: var(--font-mono), ui-monospace, monospace;
  --aps-elfenbein: #f3ebe0;
  --aps-gold: #c9a468;
  --aps-nacht: #0a0705;
  --aps-base: #141312;
  --aps-base-high: #1d1c1a;
  --aps-text-soft: rgba(243, 235, 224, 0.66);
  position: relative;
  width: 100%;
  background: var(--aps-base);
  color: var(--aps-elfenbein);
  font-family: var(--aps-grotesk);
  isolation: isolate;
}
.arrival-palace-scroll *,
.arrival-palace-scroll *::before,
.arrival-palace-scroll *::after { box-sizing: border-box; }

.arrival-palace-scroll .aps-segment {
  position: relative;
  height: 500svh;
  background: var(--aps-base);
  color: var(--aps-elfenbein);
  isolation: isolate;
}

.arrival-palace-scroll .aps-frame {
  position: sticky;
  top: 0;
  z-index: 1;
  width: 100%;
  height: 100svh;
  overflow: hidden;
  touch-action: pan-y;
  background: radial-gradient(circle at 62% 42%, rgba(201, 164, 104, 0.14), rgba(20, 19, 18, 0.98) 62%), var(--aps-base);
}

.arrival-palace-scroll .aps-veil {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background:
    linear-gradient(
      to bottom,
      rgba(10, 7, 5, 0.36) 0%,
      rgba(10, 7, 5, 0.12) 18%,
      rgba(10, 7, 5, 0) 38%
    ),
    linear-gradient(
      to top,
      rgba(10, 7, 5, 0.62) 0%,
      rgba(10, 7, 5, 0.2) 22%,
      rgba(10, 7, 5, 0) 48%
    ),
    linear-gradient(
      to right,
      rgba(10, 7, 5, 0.44) 0%,
      rgba(10, 7, 5, 0.12) 26%,
      rgba(10, 7, 5, 0) 52%
    );
}

.arrival-palace-scroll .aps-dusk {
  position: absolute;
  inset: 0;
  z-index: 3;
  background: var(--aps-nacht);
  opacity: 0;
  pointer-events: none;
}

.arrival-palace-scroll .aps-grain-track {
  position: absolute;
  inset: 0;
  z-index: 8;
  pointer-events: none;
}
.arrival-palace-scroll .aps-grain {
  position: sticky;
  top: 0;
  width: 100%;
  height: 100vh;
  height: 100lvh;
  background-repeat: repeat;
  image-rendering: pixelated;
}

.arrival-palace-scroll .aps-outro {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 4;
  height: 44svh;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    rgba(20, 19, 18, 0) 0%,
    rgba(20, 19, 18, 0.2) 30%,
    rgba(20, 19, 18, 0.58) 55%,
    rgba(20, 19, 18, 0.92) 80%,
    rgb(20, 19, 18) 95%,
    rgb(20, 19, 18) 100%
  );
}

/* --- Navigation --- */
.arrival-palace-scroll .aps-nav {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 12;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 14px;
  padding: 24px 5vw;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: rgba(243, 235, 224, 0.78);
}
.arrival-palace-scroll .aps-nav a {
  color: inherit;
  text-decoration: none;
  transition: color 0.35s ease;
}
.arrival-palace-scroll .aps-nav a:hover { color: var(--aps-elfenbein); }
.arrival-palace-scroll .aps-nav-brand { color: var(--aps-elfenbein); }
.arrival-palace-scroll .aps-nav-place { text-align: center; }
.arrival-palace-scroll .aps-nav-menue { justify-self: end; display: flex; align-items: center; gap: 14px; }
.arrival-palace-scroll .aps-nav-brand i {
  font-style: normal;
  margin-left: 0.8em;
  color: rgba(243, 235, 224, 0.45);
}

.arrival-palace-scroll .aps-nav > * { animation: aps-rein 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both; }
.arrival-palace-scroll .aps-rein {
  display: inline-block;
  animation: aps-rein 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.45s both;
}
.arrival-palace-scroll .aps-title .aps-rein { animation-delay: 0.65s; }
@keyframes aps-rein {
  from { opacity: 0; transform: translate3d(0, 14px, 0); }
  to { opacity: 1; transform: none; }
}

/* --- The stage --- */
.arrival-palace-scroll .aps-stage {
  position: absolute;
  inset: 0;
  z-index: 6;
  pointer-events: none;
}
.arrival-palace-scroll .aps-stage > * { position: absolute; }

.arrival-palace-scroll .aps-kicker {
  margin: 0;
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: rgba(243, 235, 224, 0.75);
}
.arrival-palace-scroll .aps-title {
  margin: 0.42em 0 0;
  font-family: var(--aps-serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(46px, 7.4vw, 114px);
  max-width: 9ch;
  line-height: 0.94;
  letter-spacing: -0.012em;
  color: var(--aps-elfenbein);
}

.arrival-palace-scroll .aps-opening {
  left: 6vw;
  right: 6vw;
  top: 26svh;
}

.arrival-palace-scroll .aps-note {
  left: 6vw;
  right: 6vw;
  bottom: 14svh;
  text-align: center;
}
.arrival-palace-scroll .aps-note-number {
  margin: 0;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-note-text {
  max-width: 28ch;
  margin: 14px auto 0;
  font-family: var(--aps-serif);
  font-size: clamp(22px, 2.2vw, 32px);
  line-height: 1.24;
  color: var(--aps-elfenbein);
  text-wrap: balance;
}

.arrival-palace-scroll .aps-statement {
  left: 6vw;
  right: 6vw;
  top: 25svh;
  max-width: 17ch;
  margin: 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(38px, 6.2vw, 94px);
  line-height: 1.04;
  letter-spacing: -0.008em;
  color: var(--aps-elfenbein);
}
.arrival-palace-scroll .aps-statement span { display: block; }

.arrival-palace-scroll .aps-brand {
  right: 6vw;
  top: calc(25svh + 0.9em);
  margin: 0;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  text-align: right;
  color: rgba(243, 235, 224, 0.65);
}
.arrival-palace-scroll .aps-brand b { font-weight: 500; color: var(--aps-gold); }

.arrival-palace-scroll .aps-target {
  left: 6vw;
  right: 6vw;
  top: 20svh;
  text-align: center;
}
.arrival-palace-scroll .aps-target .aps-title {
  max-width: none;
  text-wrap: balance;
}

/* --- The circular button --- */
.arrival-palace-scroll .aps-cta-wrap {
  display: flex;
  justify-content: center;
  margin-top: 34px;
  pointer-events: auto;
}
.arrival-palace-scroll .aps-cta {
  position: relative;
  display: grid;
  place-items: center;
  width: 128px;
  height: 128px;
  padding: 0;
  border: 1px solid rgba(243, 235, 224, 0.42);
  border-radius: 50%;
  background: rgba(20, 19, 18, 0.45);
  color: var(--aps-elfenbein);
  font: inherit;
  cursor: pointer;
  transition: border-color 0.5s ease, background-color 0.5s ease;
}
.arrival-palace-scroll .aps-cta:hover,
.arrival-palace-scroll .aps-cta:focus-visible {
  border-color: rgba(243, 235, 224, 0.88);
  background-color: rgba(243, 235, 224, 0.1);
}
.arrival-palace-scroll .aps-ring {
  position: absolute;
  inset: 0;
  animation: aps-dreht 34s linear infinite;
}
.arrival-palace-scroll .aps-ring svg { display: block; width: 100%; height: 100%; }
.arrival-palace-scroll .aps-ring text {
  font-family: var(--aps-grotesk);
  font-size: 9.2px;
  font-weight: 500;
  letter-spacing: 0.02em;
  fill: rgba(243, 235, 224, 0.74);
}
.arrival-palace-scroll .aps-arrow { display: grid; place-items: center; }
.arrival-palace-scroll .aps-arrow svg { width: 19px; height: 19px; }

@keyframes aps-dreht {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.arrival-palace-scroll [data-aps] { opacity: 0; }

/* --- The house --- */
.arrival-palace-scroll .aps-house {
  padding: clamp(84px, 9vw, 148px) 6vw clamp(96px, 11vw, 164px);
  text-align: center;
}
.arrival-palace-scroll .aps-label {
  display: block;
  margin: 0;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-house-title {
  max-width: 15ch;
  margin: 24px auto 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(38px, 5.4vw, 80px);
  line-height: 1.02;
  letter-spacing: -0.01em;
  color: var(--aps-elfenbein);
  text-wrap: balance;
}
.arrival-palace-scroll .aps-italic {
  font-family: var(--aps-serif);
  font-style: italic;
  font-weight: 400;
}
.arrival-palace-scroll .aps-house-text {
  max-width: 36rem;
  margin: 32px auto 0;
  font-size: clamp(15.5px, 1.2vw, 18px);
  line-height: 1.75;
  color: var(--aps-text-soft);
}
.arrival-palace-scroll .aps-facts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 36px clamp(44px, 8vw, 128px);
  margin: clamp(52px, 6vw, 88px) 0 0;
}
.arrival-palace-scroll .aps-facts dd { margin: 0; }
.arrival-palace-scroll .aps-fact-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-fact-title svg { width: 15px; height: 15px; flex: none; }
.arrival-palace-scroll .aps-fact-value {
  display: block;
  margin-top: 12px;
  font-family: var(--aps-serif);
  font-size: clamp(24px, 2vw, 30px);
  line-height: 1.2;
  color: var(--aps-elfenbein);
}

/* --- Programs / Rooms --- */
.arrival-palace-scroll .aps-rooms {
  padding: 0 6vw clamp(96px, 11vw, 160px);
}
.arrival-palace-scroll .aps-rooms-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px 48px;
}
.arrival-palace-scroll .aps-rooms-title {
  max-width: 17ch;
  margin: 22px 0 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(32px, 3.7vw, 56px);
  line-height: 1.06;
  letter-spacing: -0.008em;
  color: var(--aps-elfenbein);
  text-wrap: balance;
}
.arrival-palace-scroll .aps-full {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  padding: 0 20px 0 22px;
  border-radius: 8px;
  background: var(--aps-gold);
  color: var(--aps-base);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.35s ease;
}
.arrival-palace-scroll .aps-full:hover { background: #d6b47c; }
.arrival-palace-scroll .aps-full svg {
  width: 16px;
  height: 16px;
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.arrival-palace-scroll .aps-full:hover svg { transform: translateX(3px); }

.arrival-palace-scroll .aps-raster {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(28px, 3.3vw, 52px);
  margin: clamp(48px, 6vw, 88px) 0 0;
  padding: 0;
  list-style: none;
}
.arrival-palace-scroll .aps-room-card {
  border-top: 1px solid rgba(243, 235, 224, 0.12);
  padding-top: 26px;
}
.arrival-palace-scroll .aps-room-art {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-room-art svg { width: 16px; height: 16px; flex: none; }
.arrival-palace-scroll .aps-room-title {
  margin: 16px 0 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(26px, 2.3vw, 34px);
  line-height: 1.1;
  color: var(--aps-elfenbein);
}
.arrival-palace-scroll .aps-room-text {
  max-width: 34ch;
  margin: 12px 0 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--aps-text-soft);
}

@media (max-width: 820px) {
  .arrival-palace-scroll .aps-segment { height: 320svh; }
  .arrival-palace-scroll .aps-nav {
    grid-template-columns: 1fr auto;
    padding: 18px 5vw;
    letter-spacing: 0.16em;
  }
  .arrival-palace-scroll .aps-nav-place { display: none; }
  /* Place all mobile stage text cleanly in the lower third below 3D Deepak's feet */
  .arrival-palace-scroll .aps-opening {
    left: 6vw;
    right: 6vw;
    top: auto;
    bottom: 14svh;
    text-align: center;
  }
  .arrival-palace-scroll .aps-title {
    font-size: clamp(36px, 10.5vw, 58px);
    max-width: none;
    margin-left: auto;
    margin-right: auto;
  }
  .arrival-palace-scroll .aps-note {
    left: 6vw;
    right: 6vw;
    top: auto;
    bottom: 14svh;
    text-align: center;
  }
  .arrival-palace-scroll .aps-statement {
    left: 6vw;
    right: 6vw;
    top: auto;
    bottom: 14svh;
    max-width: none;
    text-align: center;
    font-size: clamp(32px, 9.5vw, 54px);
  }
  .arrival-palace-scroll .aps-brand {
    left: 6vw;
    right: 6vw;
    top: auto;
    bottom: 33svh;
    text-align: center;
  }
  .arrival-palace-scroll .aps-target {
    left: 6vw;
    right: 6vw;
    top: auto;
    bottom: 13svh;
    text-align: center;
  }
  .arrival-palace-scroll .aps-facts { flex-direction: column; gap: 26px; }
  .arrival-palace-scroll .aps-cta-wrap { margin-top: 18px; }
  .arrival-palace-scroll .aps-cta { width: 96px; height: 96px; }
  .arrival-palace-scroll .aps-raster { grid-template-columns: 1fr; gap: 40px; }
}
`;

const SOFT = [0.22, 1, 0.36, 1] as const;

const LEVEL: Variants = {
  exit: { opacity: 0, y: 18 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.9, ease: SOFT } },
};

const sequence = (calm: boolean, lag = 0) =>
  calm
    ? {}
    : {
        initial: "exit",
        whileInView: "enter",
        viewport: { once: true, margin: "0px 0px -10% 0px" },
        variants: {
          exit: {},
          enter: { transition: { staggerChildren: 0.14, delayChildren: lag } },
        },
      };

const GRAIN = { bright: 0.03, dark: 0.05, tile: 256 };

const grainTile = () => {
  const c = document.createElement("canvas");
  c.width = GRAIN.tile;
  c.height = GRAIN.tile;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(GRAIN.tile, GRAIN.tile);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const bright = Math.random() < 0.5;
    const value = bright ? 255 : 0;
    d[i] = value;
    d[i + 1] = value;
    d[i + 2] = value;
    d[i + 3] = Math.round(Math.random() * (bright ? GRAIN.bright : GRAIN.dark) * 255);
  }
  ctx.putImageData(image, 0, 0);
  return c.toDataURL("image/png");
};

function Row({ title }: { title: { before: string; italic: string } }) {
  return (
    <>
      {title.before}
      <em className="aps-italic">{title.italic}</em>
    </>
  );
}

export function ArrivalPalaceScroll() {
  const reduce = useReducedMotion();
  const calm = !!reduce;
  const level = calm ? undefined : LEVEL;

  const segment = useRef<HTMLDivElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLButtonElement>(null);
  const arrow = useRef<HTMLSpanElement>(null);
  const blende = useRef<HTMLDivElement>(null);
  const grain = useRef<HTMLDivElement>(null);
  const parts = useRef<Partial<Record<Name, HTMLElement | null>>>({});

  const scrollState = useRef<ScrollState>({ progress: 0, activeSection: 0 });
  const [lang, setLang] = useState<Lang>("en");
  const [reelFilter, setReelFilter] = useState<ReelCategory>("all");
  const lane = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const filteredReels = useMemo(
    () =>
      reelFilter === "all"
        ? FAMOUS_REELS
        : FAMOUS_REELS.filter((r) => r.category === reelFilter),
    [reelFilter]
  );

  const copy = LOCALE_COPY[lang];

  // Goal Calculator + Indian Diet Presets
  const [goal, setGoal] = useState<"fat-loss" | "muscle-gain" | "recomp">("fat-loss");
  const [diet, setDiet] = useState<DietStyle>("south-indian");
  const [currentKg, setCurrentKg] = useState(78);
  const [targetKg, setTargetKg] = useState(70);
  const [daysPerWeek, setDaysPerWeek] = useState(5);

  const metrics = useMemo(() => {
    const activityMult = 1.3 + daysPerWeek * 0.085;
    const maintenance = Math.round(currentKg * 24 * activityMult);
    let calories = maintenance;
    if (goal === "fat-loss") calories = Math.max(1550, maintenance - 480);
    if (goal === "muscle-gain") calories = maintenance + 320;
    if (goal === "recomp") calories = maintenance - 120;
    const proteinGrams = Math.round(
      (goal === "fat-loss" ? 2.1 : 1.9) * Math.min(currentKg, Math.max(targetKg, 50))
    );
    const milkMl = goal === "muscle-gain" ? 1000 : goal === "recomp" ? 750 : 500;
    const deltaKg = Math.abs(currentKg - targetKg);
    const ratePerWeek = goal === "fat-loss" ? 0.55 : goal === "muscle-gain" ? 0.35 : 0.25;
    const weeks = deltaKg === 0 ? 4 : Math.max(4, Math.round(deltaKg / ratePerWeek));
    const dietInfo = DIET_PRESETS[diet];
    return { calories, proteinGrams, milkMl, weeks, dietInfo };
  }, [goal, diet, currentKg, targetKg, daysPerWeek]);

  // Vault copy state
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const handleCopy = async (code: string, key: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore clipboard restrictions
    }
    setCopiedCode(key);
    setTimeout(() => setCopiedCode((prev) => (prev === key ? null : prev)), 2000);
  };

  // Contact form state
  const [inquiryType, setInquiryType] = useState<"coaching" | "collab">("coaching");
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const prefillCoachingFromCalc = () => {
    setInquiryType("coaching");
    setMessage(
      `${goal.toUpperCase()} | ${currentKg}kg -> ${targetKg}kg | ${daysPerWeek}d/wk | ${metrics.dietInfo.label} (${metrics.calories} kcal, ${metrics.proteinGrams}g protein)`
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const hold = useCallback(
    (name: Name) => (el: HTMLElement | null) => {
      parts.current[name] = el;
    },
    []
  );

  useEffect(() => {
    const el = grain.current;
    if (!el) return;
    const tile = grainTile();
    if (!tile) return;
    const side = GRAIN.tile / (window.devicePixelRatio || 1);
    el.style.backgroundImage = `url(${tile})`;
    el.style.backgroundSize = `${side}px ${side}px`;
  }, []);

  useEffect(() => {
    if (calm) return;
    const el = segment.current;
    const image = frameBox.current;
    if (!el || !image) return;

    const pointer = { x: 0, y: 0, shown: false };
    const remember = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.shown = true;
    };
    const forget = () => {
      pointer.shown = false;
    };
    window.addEventListener("pointermove", remember, { passive: true });
    window.addEventListener("pointerleave", forget);

    const last = new WeakMap<HTMLElement, Record<string, string>>();
    const write = (targetEl: HTMLElement, property: string, value: string) => {
      let alt = last.get(targetEl);
      if (!alt) last.set(targetEl, (alt = {}));
      if (alt[property] === value) return;
      alt[property] = value;
      targetEl.style.setProperty(property, value);
    };

    const set = (name: Name, p: number, travel = 18) => {
      const target = parts.current[name];
      if (!target) return;
      const t = BEATS[name];
      const enter = arrive(clamp((p - t.enter[0]) / (t.enter[1] - t.enter[0])));
      const exit = walk(clamp((p - t.exit[0]) / (t.exit[1] - t.exit[0])));
      const visibility = enter * (1 - exit);
      const blur = (1 - enter) * 3 + exit * 1.5;
      write(target, "opacity", visibility.toFixed(3));
      write(
        target,
        "transform",
        `translate3d(0, ${((1 - enter) * travel - exit * 8).toFixed(2)}px, 0)`
      );
      write(target, "filter", blur < 0.01 ? "none" : `blur(${blur.toFixed(2)}px)`);
      write(target, "visibility", visibility < 0.002 ? "hidden" : "visible");
    };

    let frame = 0;
    let running = false;
    let erst = true;
    let actual = 0;
    let angle = 0;
    let lastTime = 0;

    const beat = (current: number) => {
      if (!running) return;
      frame = requestAnimationFrame(beat);
      const dt = lastTime ? Math.min(64, current - lastTime) : 16.7;
      lastTime = current;
      const follow = 1 - Math.pow(1 - 0.12, dt / 16.7);

      const high = image.clientHeight;
      const r = el.getBoundingClientRect();
      if (r.bottom < -high * 0.3 || r.top > window.innerHeight * 1.3) return;
      const ctaRect = cta.current?.getBoundingClientRect();

      const range = Math.max(1, r.height - high);
      const goalProgress = clamp(-r.top / range);
      if (erst) {
        actual = goalProgress;
        erst = false;
      }
      actual += (goalProgress - actual) * follow;
      if (Math.abs(goalProgress - actual) < 0.0004) actual = goalProgress;
      const p = actual;

      scrollState.current.progress = p;

      set("nav", p, 10);
      set("kicker", p, 14);
      set("title", p, 22);
      set("noteNumber", p, 12);
      set("noteText", p, 16);
      set("row1", p, 20);
      set("row2", p, 20);
      set("row3", p, 20);
      set("brand", p, 10);
      set("kicker2", p, 14);
      set("title2", p, 20);
      set("cta", p, 18);

      const dark = blende.current;
      if (dark) {
        let coverage = 0;
        for (const d of DUSK) {
          const enter = walk(clamp((p - d.enter[0]) / (d.enter[1] - d.enter[0])));
          const exit = walk(clamp((p - d.exit[0]) / (d.exit[1] - d.exit[0])));
          coverage = Math.max(coverage, enter * (1 - exit) * d.coverage);
        }
        write(dark, "opacity", coverage.toFixed(3));
      }

      const arrowEl = arrow.current;
      if (arrowEl && ctaRect && ctaRect.width > 0) {
        let target = 0;
        if (pointer.shown) {
          const dx = pointer.x - (ctaRect.left + ctaRect.width / 2);
          const dy = pointer.y - (ctaRect.top + ctaRect.height / 2);
          const nah = 1 - clamp((Math.hypot(dx, dy) - ctaRect.width / 2) / 340);
          target = nah > 0 ? (Math.atan2(dy, dx) * 180) / Math.PI : 0;
          target *= nah;
        }
        let travel = target - angle;
        while (travel > 180) travel -= 360;
        while (travel < -180) travel += 360;
        angle += travel * 0.1;
        write(arrowEl, "transform", `rotate(${angle.toFixed(2)}deg)`);
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(beat);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const awake = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) start();
        else pause();
      },
      { rootMargin: "35% 0px" }
    );
    awake.observe(el);

    return () => {
      awake.disconnect();
      pause();
      window.removeEventListener("pointermove", remember);
      window.removeEventListener("pointerleave", forget);
    };
  }, [calm]);

  return (
    <section className="arrival-palace-scroll">
      <style>{STILE}</style>

      {/* Scrubbed 3D + Ambient Video Stage */}
      <div className="aps-segment" ref={segment}>
        <div className="aps-frame" ref={frameBox}>
          {/* Full-Body 3D Deepak Stage (automatic scroll-driven animations) */}
          <Scene3D
            scrollState={scrollState}
            className="absolute inset-0 z-[1]"
          />

          <div className="aps-veil" aria-hidden />
          <div className="aps-dusk" ref={blende} aria-hidden />

          <nav className="aps-nav" data-aps ref={hold("nav")}>
            <span className="aps-nav-brand">
              {NAV.brand}
              <i>{NAV.number}</i>
            </span>
            <span className="aps-nav-place">{NAV.place}</span>
            <div className="aps-nav-menue">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === "en" ? "ta" : "en"))}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  lang === "ta"
                    ? "border-[#c9a468] bg-[#c9a468] text-[#141312] shadow-[0_0_20px_rgba(201,164,104,0.35)]"
                    : "border-[#f3ebe0]/30 bg-[#141312]/70 text-[#f3ebe0] hover:border-[#c9a468]"
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>{lang === "ta" ? "Tanglish: ON" : "Tanglish"}</span>
              </button>
              <a href="#coaching" className="hidden sm:inline">
                Coaching
              </a>
              <a href="#vault" className="hidden sm:inline">
                Vault
              </a>
              <a href="/blog" className="hover:text-[#c9a468] transition-colors">
                Blog
              </a>
            </div>
          </nav>

          <div className="aps-stage">
            <div className="aps-opening">
              <p className="aps-kicker" data-aps ref={hold("kicker")}>
                <span className="aps-rein">{copy.openingKicker}</span>
              </p>
              <h1 className="aps-title" data-aps ref={hold("title")}>
                <span className="aps-rein">{copy.openingTitle}</span>
              </h1>
            </div>

            <div className="aps-note">
              <p className="aps-note-number" data-aps ref={hold("noteNumber")}>
                {copy.noteNumber}
              </p>
              <p className="aps-note-text" data-aps ref={hold("noteText")}>
                {copy.noteText}
              </p>
            </div>

            <p className="aps-statement">
              {copy.statement.map((row, i) => (
                <span key={row} data-aps ref={hold(i === 0 ? "row1" : i === 1 ? "row2" : "row3")}>
                  {row}
                </span>
              ))}
            </p>

            <p className="aps-brand" data-aps ref={hold("brand")}>
              <b>02</b> / 600K+ IG · 370K+ YT
            </p>

            <div className="aps-target">
              <div className="aps-target-word">
                <p className="aps-kicker" data-aps ref={hold("kicker2")}>
                  300+ Transformations
                </p>
                <h2 className="aps-title" data-aps ref={hold("title2")}>
                  {copy.ctaTitle}
                </h2>
              </div>
              <div className="aps-cta-wrap" data-aps ref={hold("cta")}>
                <button
                  type="button"
                  className="aps-cta"
                  ref={cta}
                  aria-label="Explore coaching"
                  onClick={() =>
                    document.getElementById("coaching")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  <span className="aps-ring" aria-hidden>
                    <svg viewBox="0 0 132 132">
                      <defs>
                        <path
                          id={`aps-lane-${lane}`}
                          d="M 66,14 a 52,52 0 1,1 -0.1,0"
                          fill="none"
                        />
                      </defs>
                      <text>
                        <textPath
                          href={`#aps-lane-${lane}`}
                          startOffset="0"
                          textLength="326.7"
                          lengthAdjust="spacing"
                        >
                          EXPLORE · EXPLORE · EXPLORE ·
                        </textPath>
                      </text>
                    </svg>
                  </span>
                  <span className="aps-arrow" ref={arrow} aria-hidden>
                    <ArrowRight strokeWidth={1.5} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="aps-outro" aria-hidden />
      </div>

      {/* Editorial Intro */}
      <div className="aps-house">
        <motion.div {...sequence(calm)}>
          <motion.p className="aps-label" variants={level}>
            {copy.houseKicker}
          </motion.p>
          <motion.h2 className="aps-house-title" variants={level}>
            <Row title={{ before: copy.houseTitleBefore, italic: copy.houseTitleItalic }} />
          </motion.h2>
          <motion.p className="aps-house-text" variants={level}>
            {copy.houseText}
          </motion.p>
          <motion.dl className="aps-facts" variants={level}>
            {FACTS.map((f) => (
              <div key={f.title}>
                <dt className="aps-fact-title">
                  <f.Icon strokeWidth={1.25} aria-hidden />
                  {f.title}
                </dt>
                <dd className="aps-fact-value">{f.value}</dd>
              </div>
            ))}
          </motion.dl>

          <div className="mt-14 mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {EXTRA_INFO.map((info) => (
              <div
                key={info.title}
                className="rounded-xl border border-[#f3ebe0]/10 bg-[#1d1c1a]/50 p-6"
              >
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#c9a468]">
                  {info.kicker}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#f3ebe0]">{info.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#f3ebe0]/65">
                  {info.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Coaching & Content Pillars */}
      <div id="coaching" className="aps-rooms">
        <motion.div className="aps-rooms-head" {...sequence(calm)}>
          <div>
            <motion.p className="aps-label" variants={level}>
              {copy.stayKicker}
            </motion.p>
            <motion.h3 className="aps-rooms-title" variants={level}>
              <Row title={{ before: copy.stayTitleBefore, italic: copy.stayTitleItalic }} />
            </motion.h3>
          </div>
          <motion.div variants={level}>
            <a className="aps-full" href="#contact">
              {copy.stayCta}
              <ArrowRight strokeWidth={1.5} aria-hidden />
            </a>
          </motion.div>
        </motion.div>

        <ul className="aps-raster">
          {PROGRAMS.map((item, i) => (
            <motion.li
              key={item.title}
              className="aps-room aps-room-card"
              {...sequence(calm, i * 0.14)}
            >
              <motion.p className="aps-room-art" variants={level}>
                <item.Icon strokeWidth={1.25} aria-hidden />
                {item.art}
              </motion.p>
              <motion.h4 className="aps-room-title" variants={level}>
                {item.title}
              </motion.h4>
              <motion.p className="aps-room-text" variants={level}>
                {item.text}
              </motion.p>
              <motion.div variants={level} className="mt-5">
                <a
                  href={item.link}
                  target={item.link.startsWith("http") ? "_blank" : undefined}
                  rel={item.link.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#c9a468] hover:text-[#f3ebe0] transition-colors"
                >
                  <span>{item.linkLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </motion.div>
            </motion.li>
          ))}
        </ul>

        {/* Famous Reels & Viral Shorts Showcase */}
        <div id="reels" className="mt-20 border-t border-[#f3ebe0]/12 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
            <div>
              <p className="aps-label">Famous Reels</p>
              <h3 className="mt-4 font-serif text-4xl sm:text-5xl text-[#f3ebe0]">
                {lang === "ta" ? (
                  <>
                    Viral <em className="aps-italic">reels-u &amp; comedy.</em>
                  </>
                ) : (
                  <>
                    Viral <em className="aps-italic">reels &amp; shorts.</em>
                  </>
                )}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "comedy", label: "Gym Comedy" },
                  { id: "milkholic", label: "Milkholic" },
                  { id: "challenge", label: "Challenges" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReelFilter(tab.id)}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    reelFilter === tab.id
                      ? "border-[#c9a468] bg-[#c9a468] text-[#141312] font-semibold"
                      : "border-[#f3ebe0]/15 text-[#f3ebe0]/70 hover:border-[#f3ebe0]/40"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredReels.map((reel) => (
              <a
                key={reel.id}
                href={reel.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-xl border border-[#f3ebe0]/12 bg-[#1d1c1a]/65 overflow-hidden flex flex-col justify-between transition-colors hover:border-[#c9a468]/60"
              >
                <div>
                  {/* 16:9 Post Thumbnail */}
                  <div className="relative aspect-video w-full overflow-hidden bg-[#141312]">
                    <img
                      src={reel.thumbnail}
                      alt={lang === "ta" ? reel.titleTa : reel.titleEn}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141312]/80 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#141312]/80 border border-[#f3ebe0]/15 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-[#c9a468] backdrop-blur-sm">
                      {reel.views}
                    </span>
                    <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#f3ebe0]/25 bg-[#141312]/85 text-[#f3ebe0] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#c9a468]">
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </span>
                  </div>

                  <div className="p-5 pb-0">
                    <h4 className="font-serif text-2xl text-[#f3ebe0] leading-snug group-hover:text-[#c9a468] transition-colors">
                      {lang === "ta" ? reel.titleTa : reel.titleEn}
                    </h4>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#f3ebe0]/65">
                      {lang === "ta" ? reel.captionTa : reel.captionEn}
                    </p>
                  </div>
                </div>

                <div className="mx-5 mt-5 mb-5 flex items-center justify-between border-t border-[#f3ebe0]/10 pt-3.5 text-[10px] uppercase tracking-[0.2em] text-[#f3ebe0]/55">
                  <span>{reel.platform}</span>
                  <span className="inline-flex items-center gap-1 text-[#c9a468]">
                    Watch <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Interactive Indian Diet & Transformation Goal Calculator */}
        <div
          id="calculator"
          className="mt-20 border-t border-[#f3ebe0]/12 pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5">
            <p className="aps-label">{copy.calcKicker}</p>
            <h3 className="mt-4 font-serif text-4xl sm:text-5xl text-[#f3ebe0] leading-[1.04]">
              {copy.calcTitleBefore}
              <em className="aps-italic">{copy.calcTitleItalic}</em>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#f3ebe0]/65 max-w-md">
              {copy.calcDesc}
            </p>

            {/* Goal Buttons */}
            <div className="mt-7 flex flex-wrap gap-2">
              {(
                [
                  { id: "fat-loss", label: "Fat Loss" },
                  { id: "muscle-gain", label: "Natty Bulk" },
                  { id: "recomp", label: "Recomp" },
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id)}
                  className={`min-h-[44px] rounded-md px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors border cursor-pointer ${
                    goal === g.id
                      ? "border-[#c9a468] bg-[#c9a468] text-[#141312] font-semibold"
                      : "border-[#f3ebe0]/15 text-[#f3ebe0]/75 hover:border-[#f3ebe0]/40"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            {/* Indian Diet Style Selector */}
            <div className="mt-4 flex flex-wrap gap-2">
              {(Object.keys(DIET_PRESETS) as DietStyle[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDiet(key)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-[11px] tracking-[0.1em] transition-colors border cursor-pointer ${
                    diet === key
                      ? "border-[#f3ebe0]/60 bg-[#f3ebe0]/12 text-[#f3ebe0]"
                      : "border-[#f3ebe0]/10 text-[#f3ebe0]/55 hover:text-[#f3ebe0]"
                  }`}
                >
                  {DIET_PRESETS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl border border-[#f3ebe0]/12 bg-[#1d1c1a]/75 p-5 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-7">
              <div>
                <div className="flex justify-between text-xs text-[#f3ebe0]/70 mb-2">
                  <span>Current</span>
                  <span className="font-mono text-[#f3ebe0]">{currentKg} kg</span>
                </div>
                <input
                  type="range"
                  min={45}
                  max={135}
                  value={currentKg}
                  onChange={(e) => setCurrentKg(Number(e.target.value))}
                  className="w-full h-2 accent-[#c9a468] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-[#f3ebe0]/70 mb-2">
                  <span>Target</span>
                  <span className="font-mono text-[#c9a468]">{targetKg} kg</span>
                </div>
                <input
                  type="range"
                  min={45}
                  max={125}
                  value={targetKg}
                  onChange={(e) => setTargetKg(Number(e.target.value))}
                  className="w-full h-2 accent-[#c9a468] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-[#f3ebe0]/70 mb-2">
                  <span>Gym / Week</span>
                  <span className="font-mono text-[#f3ebe0]">{daysPerWeek} days</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={7}
                  value={daysPerWeek}
                  onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                  className="w-full h-2 accent-[#c9a468] cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 border-t border-[#f3ebe0]/10 pt-6">
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#c9a468]">
                  Calories
                </div>
                <div className="mt-1 font-serif text-3xl text-[#f3ebe0]">
                  {metrics.calories}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#c9a468]">
                  Protein
                </div>
                <div className="mt-1 font-serif text-3xl text-[#f3ebe0]">
                  {metrics.proteinGrams}g
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#c9a468]">
                  Milkholic
                </div>
                <div className="mt-1 font-serif text-3xl text-[#f3ebe0]">
                  {metrics.milkMl}ml
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#c9a468] flex items-center gap-1">
                  <IndianRupee className="w-3 h-3" /> Budget
                </div>
                <div className="mt-1 font-serif text-3xl text-[#f3ebe0]">
                  ₹{metrics.dietInfo.costInr}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#c9a468]">
                  Timeline
                </div>
                <div className="mt-1 font-serif text-3xl text-[#f3ebe0]">
                  ~{metrics.weeks}w
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#f3ebe0]/10 pt-5">
              <p className="text-xs text-[#f3ebe0]/65">
                <strong className="text-[#c9a468] font-medium">Sample Stack:</strong>{" "}
                {metrics.dietInfo.mealHint}
              </p>
              <button
                type="button"
                onClick={prefillCoachingFromCalc}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md border border-[#c9a468]/50 bg-[#c9a468]/15 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#f3ebe0] hover:bg-[#c9a468] hover:text-[#141312] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Use This Plan
              </button>
            </div>
          </div>
        </div>

        {/* Brand Collaborations & Discount Vault */}
        <div id="vault" className="mt-24 border-t border-[#f3ebe0]/12 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <p className="aps-label">{copy.vaultKicker}</p>
              <h3 className="mt-4 font-serif text-4xl sm:text-5xl text-[#f3ebe0]">
                {copy.vaultTitleBefore}
                <em className="aps-italic">{copy.vaultTitleItalic}</em>
              </h3>
            </div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#f3ebe0]/55 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#c9a468]" />
              {copy.vaultHint}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRAND_CODES.map((item) => {
              const key = `${item.brand}-${item.code}`;
              const isCopied = copiedCode === key;
              return (
                <div
                  key={key}
                  className="rounded-xl border border-[#f3ebe0]/12 bg-[#1d1c1a]/60 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.24em] text-[#c9a468]">
                      Partner
                    </div>
                    <h4 className="mt-2 font-serif text-2xl text-[#f3ebe0]">{item.brand}</h4>
                    <p className="mt-1 text-xs text-[#f3ebe0]/60">{item.perk}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.code, key)}
                    className={`mt-6 flex min-h-[46px] w-full items-center justify-between rounded-md border px-3.5 py-2.5 text-xs font-mono tracking-[0.16em] transition-colors cursor-pointer ${
                      isCopied
                        ? "border-[#c9a468] bg-[#c9a468] text-[#141312] font-semibold"
                        : "border-[#f3ebe0]/15 text-[#f3ebe0] hover:border-[#c9a468]"
                    }`}
                  >
                    <span>{item.code}</span>
                    {isCopied ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#c9a468]" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Booking & Contact Footer */}
        <footer id="contact" className="mt-24 border-t border-[#f3ebe0]/12 pt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="aps-label">{copy.contactKicker}</p>
              <h3 className="mt-4 font-serif text-4xl sm:text-5xl text-[#f3ebe0] leading-[1.04]">
                {copy.contactTitleBefore}
                <em className="aps-italic">{copy.contactTitleItalic}</em>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#f3ebe0]/65 max-w-md">
                {copy.contactDesc}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.instagram.com/d7trixx/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#f3ebe0]/15 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#f3ebe0]/85 hover:border-[#c9a468] hover:text-[#f3ebe0] transition-colors"
                >
                  <InstagramLogo className="w-4 h-4 text-[#c9a468]" />
                  @d7trixx
                </a>
                <a
                  href="https://www.youtube.com/@D7trixx"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#f3ebe0]/15 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#f3ebe0]/85 hover:border-[#c9a468] hover:text-[#f3ebe0] transition-colors"
                >
                  <YoutubeLogo className="w-4 h-4 text-[#c9a468]" />
                  @D7trixx
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-[#f3ebe0]/12 bg-[#1d1c1a]/75 p-5 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <Trophy className="mx-auto w-8 h-8 text-[#c9a468]" strokeWidth={1.25} />
                  <h4 className="mt-4 font-serif text-3xl text-[#f3ebe0]">
                    Request received, {name}.
                  </h4>
                  <p className="mt-2 text-sm text-[#f3ebe0]/65">
                    We&apos;ve logged your{" "}
                    {inquiryType === "coaching" ? "1-on-1 Coaching" : "Brand Collab"} inquiry
                    for <span className="text-[#c9a468]">{handle}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setHandle("");
                      setMessage("");
                    }}
                    className="mt-6 min-h-[44px] rounded-md border border-[#f3ebe0]/20 px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#f3ebe0]"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!name.trim() || !handle.trim()) return;
                    setSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setInquiryType("coaching")}
                      className={`flex-1 min-h-[44px] rounded-md py-2.5 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                        inquiryType === "coaching"
                          ? "border-[#c9a468] bg-[#c9a468] text-[#141312] font-semibold"
                          : "border-[#f3ebe0]/15 text-[#f3ebe0]/65"
                      }`}
                    >
                      1-on-1 Coaching
                    </button>
                    <button
                      type="button"
                      onClick={() => setInquiryType("collab")}
                      className={`flex-1 min-h-[44px] rounded-md py-2.5 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                        inquiryType === "collab"
                          ? "border-[#c9a468] bg-[#c9a468] text-[#141312] font-semibold"
                          : "border-[#f3ebe0]/15 text-[#f3ebe0]/65"
                      }`}
                    >
                      Brand Collab
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[46px] rounded-md border border-[#f3ebe0]/15 bg-[#141312] px-4 py-3 text-sm text-[#f3ebe0] placeholder:text-[#f3ebe0]/35 focus:border-[#c9a468] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder="WhatsApp / @instagram / Email"
                      className="w-full min-h-[46px] rounded-md border border-[#f3ebe0]/15 bg-[#141312] px-4 py-3 text-sm text-[#f3ebe0] placeholder:text-[#f3ebe0]/35 focus:border-[#c9a468] focus:outline-none"
                    />
                  </div>

                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      inquiryType === "coaching"
                        ? "Current weight, goal & training days..."
                        : "Campaign brief & deliverables..."
                    }
                    className="w-full rounded-md border border-[#f3ebe0]/15 bg-[#141312] px-4 py-3 text-sm text-[#f3ebe0] placeholder:text-[#f3ebe0]/35 focus:border-[#c9a468] focus:outline-none resize-none"
                  />

                  <button type="submit" className="aps-full w-full sm:w-auto justify-center cursor-pointer">
                    {inquiryType === "coaching" ? "Apply for Coaching" : "Send Collab Brief"}
                    <ArrowRight strokeWidth={1.5} />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#f3ebe0]/10 pt-6 text-[11px] uppercase tracking-[0.22em] text-[#f3ebe0]/40">
            <span>Deepak S B (@d7trixx)</span>
            <span>Natty · Milkholic · Lifting &amp; Nutrition Delivered Funnily</span>
          </div>
        </footer>
      </div>

      <div className="aps-grain-track" aria-hidden>
        <div className="aps-grain" ref={grain} />
      </div>
    </section>
  );
}

export default ArrivalPalaceScroll;
