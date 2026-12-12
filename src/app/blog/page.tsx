"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, Clock, Sparkles } from "lucide-react";

type Category = "all" | "nutrition" | "training" | "mindset";

interface BlogPost {
  id: string;
  category: Exclude<Category, "all">;
  readTime: string;
  date: string;
  titleEn: string;
  titleTa: string;
  excerptEn: string;
  excerptTa: string;
  bodyEn: string[];
  bodyTa: string[];
}

const POSTS: BlogPost[] = [
  {
    id: "milkholic-protein",
    category: "nutrition",
    readTime: "4 min read",
    date: "Dec 2026",
    titleEn: "Why Milkholic Works: Hitting 140g Protein on an Indian Budget",
    titleTa: "Milkholic Secret: Budget-la 140g Protein Eppadi Hit Panradhu",
    excerptEn:
      "You don't need ₹6,000 imported whey tubs to build natty muscle. Here is how milk, paneer, soya, and home meals stack up.",
    excerptTa:
      "₹6,000 imported protein dabba theva illa machi. Paal, paneer, soya, veetu saapadu vechu mass-aa protein hit pannalam.",
    bodyEn: [
      "Most Indian beginners quit tracking macros in week one because internet meal plans tell them to buy avocados, salmon, and 3 scoops of isolate a day.",
      "One liter of toned milk already gives you ~30g of complete dairy protein plus calcium and micronutrients at under ₹60. Pair that with 100g paneer or 4 whole eggs, 50g soya chunks, and regular dal-rice or idli-sambar, and you cross 120–140g protein effortlessly.",
      "Consistency beats perfection. Pick foods your mom already cooks, control the oil/ghee portion, and hit your protein floor every single day.",
    ],
    bodyTa: [
      "Internet diet chart paatha avocado, salmon nu solluvanga. Adhellam namma veetu kitchen-la set aagadhu.",
      "Oru liter paal-la mattum ~30g complete protein irukku, cost ₹60 kulla dhaan. Adhukooda 100g paneer illa 4 eggs, 50g soya chunks, plus regular idli-sambar sethaa easily 130g+ protein vandhudum.",
      "Perfection vida consistency dhaan mukkiyam. Amma samayal-a enjoy pannite portion control pannunga.",
    ],
  },
  {
    id: "natty-hypertrophy",
    category: "training",
    readTime: "5 min read",
    date: "Dec 2026",
    titleEn: "Natty Hypertrophy: Progressive Overload Without Ego Lifting",
    titleTa: "Natty Gains: Ego Lifting Illama Strength Ethuradhu Eppadi",
    excerptEn:
      "Chotta Bheem strength comes from controlled reps, tracking your logbook, and leaving 1–2 reps in reserve—not half-repping 100kg.",
    excerptTa:
      "Half-rep panni weight kaatrathula use illa. Clean form, logbook tracking, gradual progressive overload dhaan real natty muscle.",
    bodyEn: [
      "Natural lifters don't grow from random 25-set bro splits that fry your recovery. You grow when mechanical tension increases week over week.",
      "Pick 4–5 compound and isolation movements per session. Log every weight and rep. When you hit the top of your rep range with clean tempo, add 2.5kg next week.",
      "Sleep 7–8 hours, hydrate well, and save the comedy for the camera—keep your working sets focused.",
    ],
    bodyTa: [
      "Natural-aa lift panravangalukku 25 sets pottu body-a overtrain panna theva illa. Week by week tension increase aaganum.",
      "Session-ku 4–5 solid exercises select panni ella set-aiyum notes-la track pannunga. Clean reps vandha adutha vaaram 2.5kg add pannunga.",
      "7–8 hours nalla thoongunga, tanni nalla kudichitu working sets-a clean-aa podunga.",
    ],
  },
  {
    id: "fat-loss-south-indian",
    category: "nutrition",
    readTime: "4 min read",
    date: "Nov 2026",
    titleEn: "Fat Loss Without Quitting Idli, Dosa & Sunday Biryani",
    titleTa: "Idli, Dosa & Biryani Vidaama Fat Loss Panradhu Eppadi",
    excerptEn:
      "A 400–500 kcal deficit works with any cuisine. Learn how to balance carbs, protein, and 8,000 daily steps.",
    excerptTa:
      "400–500 calorie deficit irundhaa podhum. Saapadu cut pannaama smart-aa balance panni fat loss pannalam.",
    bodyEn: [
      "Fat loss is a math problem wrapped in a habit problem. If you hate your diet, you will rebound in 14 days.",
      "Keep your morning idli or dosa, just add a protein anchor (egg whites, paneer bhurji, or whey/milk) so you stay full for 4 hours. Swap mindless evening snacks for buttermilk or roasted chana, and hit 8,000+ steps daily.",
    ],
    bodyTa: [
      "Pidikkadha diet follow panna 14 naal-la bore adichidum. So unga regular food-a smart-aa tweak pannunga.",
      "Morning idli dosa kooda oru protein side (eggs, paneer, illa milk) sethukonga. Evening snacks-ku badhilaa moru illa sundal, plus daily 8,000 steps podunga.",
    ],
  },
  {
    id: "chotta-bheem-mindset",
    category: "mindset",
    readTime: "3 min read",
    date: "Nov 2026",
    titleEn: "Lifting & Nutrition Delivered Funnily: Why Zero-Ego Wins",
    titleTa: "Zero-Ego Gym Mindset: Sirichitte Transform Aagunga",
    excerptEn:
      "The gym shouldn't feel like a punishment. When you enjoy the process, 300+ transformations happen naturally.",
    excerptTa:
      "Gym oru punishment maari irukka koodadhu. Process-a enjoy panna start pannale transformation automatic-aa nadakkum.",
    bodyEn: [
      "Too many fitness pages make beginners feel guilty for missing one workout or eating one laddu at a family wedding.",
      "Laugh at the bad reps, learn from the good ones, drink your milk, and show up again tomorrow. That is the D7trixx way.",
    ],
    bodyTa: [
      "Function-la oru sweet saapitta odane guilt feel panna theva illa. Next day normal routine-ku thirumbi vandhudunga.",
      "Bad set vandhaa sirichitu vidu, naalaiku innum strong-aa vaanga. Idhu dhaan D7trixx style.",
    ],
  },
];

export default function BlogPage() {
  const [category, setCategory] = useState<Category>("all");
  const [tanglish, setTanglish] = useState(false);
  const [openId, setOpenId] = useState<string | null>(POSTS[0].id);

  const filtered = useMemo(
    () => (category === "all" ? POSTS : POSTS.filter((p) => p.category === category)),
    [category]
  );

  return (
    <main className="min-h-screen bg-[#141312] text-[#f3ebe0] px-5 sm:px-8 lg:px-16 py-10">
      <div className="mx-auto max-w-5xl">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f3ebe0]/12 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#f3ebe0]/75 hover:text-[#c9a468] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to D7trixx 3D</span>
          </Link>

          <button
            type="button"
            onClick={() => setTanglish((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer ${
              tanglish
                ? "border-[#c9a468] bg-[#c9a468] text-[#141312]"
                : "border-[#f3ebe0]/25 bg-[#1d1c1a] text-[#f3ebe0] hover:border-[#c9a468]"
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>{tanglish ? "Tanglish: ON" : "Tanglish"}</span>
          </button>
        </header>

        {/* Hero */}
        <section className="pt-14 pb-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#c9a468]">
            D7trixx Journal
          </p>
          <h1 className="mt-4 font-serif text-5xl sm:text-7xl leading-[0.98] text-[#f3ebe0]">
            {tanglish ? (
              <>
                Natty notes &amp; <em className="italic">Milkholic</em> guides.
              </>
            ) : (
              <>
                Training notes &amp; <em className="italic">Milkholic</em> guides.
              </>
            )}
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#f3ebe0]/65 leading-relaxed">
            {tanglish
              ? "Veetu saapadu macros, natty hypertrophy, and zero-ego fitness tips directly from Deepak S B."
              : "Practical fat loss, Indian diet macros, and natty lifting playbooks by Deepak S B (@d7trixx)."}
          </p>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All" },
                { id: "nutrition", label: "Nutrition" },
                { id: "training", label: "Training" },
                { id: "mindset", label: "Mindset" },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`min-h-[40px] rounded-full border px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  category === cat.id
                    ? "border-[#c9a468] bg-[#c9a468] text-[#141312] font-semibold"
                    : "border-[#f3ebe0]/15 text-[#f3ebe0]/70 hover:border-[#f3ebe0]/40"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Articles */}
        <section className="space-y-5 pb-20">
          {filtered.map((post) => {
            const isOpen = openId === post.id;
            return (
              <article
                key={post.id}
                className="rounded-xl border border-[#f3ebe0]/12 bg-[#1d1c1a]/65 p-6 sm:p-8 transition-colors hover:border-[#c9a468]/45"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.24em] text-[#c9a468]">
                  <span>{post.category}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#f3ebe0]/55">
                    <Clock className="w-3.5 h-3.5" />
                    {post.date} · {post.readTime}
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#f3ebe0] leading-tight">
                  {tanglish ? post.titleTa : post.titleEn}
                </h2>

                <p className="mt-3 text-sm text-[#f3ebe0]/70 leading-relaxed">
                  {tanglish ? post.excerptTa : post.excerptEn}
                </p>

                {isOpen && (
                  <div className="mt-6 space-y-4 border-t border-[#f3ebe0]/10 pt-5 text-sm leading-relaxed text-[#f3ebe0]/80">
                    {(tanglish ? post.bodyTa : post.bodyEn).map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : post.id)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#f3ebe0]/20 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#f3ebe0] hover:border-[#c9a468] hover:text-[#c9a468] transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isOpen ? "Close Article" : "Read Article"}</span>
                  </button>

                  <Link
                    href="/#coaching"
                    className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.2em] text-[#c9a468] hover:text-[#f3ebe0] transition-colors"
                  >
                    <span>Start 1-on-1 Coaching</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
