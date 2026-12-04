"use client";

import { ScrollReveal, ScrollRevealItem } from "../dev/ScrollReveal";

export function CreatorWork() {
  return (
    <section id="work" className="px-8 md:px-16 pb-20 md:pb-32">
      {/* Section Header — clip-reveal */}
      <ScrollReveal
        variant="clip-reveal"
        className="flex items-baseline gap-5 mb-16"
      >
        <span className="font-jetbrains text-xs text-[#f97316] min-w-[40px]">
          04
        </span>
        <h2 className="font-dm-serif text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-[1.1]">
          Selected work
        </h2>
        <div className="flex-1 h-px bg-border" />
      </ScrollReveal>

      {/* Grid — staggered parent reveal */}
      <ScrollReveal
        stagger
        staggerDelay={0.15}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0.5 bg-border"
      >
        {/* Thumb 1 — Victory Tutor Channel Growth */}
        <ScrollRevealItem
          variant="fade-up"
          className="bg-bg aspect-[4/3] relative overflow-hidden group clickable"
        >
          <div className="w-full h-full flex flex-col items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-6">
            <div className="font-jetbrains text-[10px] tracking-[0.22em] uppercase text-[#f97316]/80 mb-2">
              TikTok · Telegram · Facebook
            </div>
            <div className="font-dm-serif text-4xl text-white/15 text-center tracking-tight leading-[1.05]">
              VICTORY
              <br />
              TUTOR
            </div>
            <div className="font-jetbrains text-[10px] text-white/40 mt-3 tracking-widest uppercase">
              2022 — Present
            </div>
          </div>
          <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-7 transition-opacity duration-300">
            <div className="text-[10px] font-bold tracking-widest uppercase text-[#f97316] mb-2">
              Social Media &amp; Content Strategy
            </div>
            <div className="text-[17px] font-bold text-white tracking-tight">
              Victory Tutor — Multi-Platform Channel Growth
            </div>
          </div>
        </ScrollRevealItem>

        {/* Thumb 2 — Penmax (United States) Content & Post Design */}
        <ScrollRevealItem
          variant="fade-up"
          className="bg-bg relative overflow-hidden group clickable md:col-span-1 lg:row-span-2 min-h-[400px]"
        >
          <div className="w-full h-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 bg-gradient-to-br from-[#fff8f0] to-[#ffffff] p-8 flex-col gap-4">
            <div className="w-full h-[195px] bg-white rounded-xl shadow-[0_8px_40px_rgba(0,0,0,0.08)] flex items-center justify-center flex-col gap-2.5 px-5 text-center border border-[#f97316]/10">
              <div className="w-[54px] h-[54px] bg-[#f97316] rounded-2xl flex items-center justify-center text-white font-dm-serif text-xl">
                P
              </div>
              <div className="font-bold text-sm text-[#0a0a0a]">
                Penmax · United States
              </div>
              <div className="text-[11px] text-[#737373] leading-snug">
                Social Copywriting &amp; Branded Post Design
              </div>
            </div>
            <div className="flex gap-3 w-full">
              <div className="flex-1 h-20 bg-white rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-3 flex flex-col justify-between">
                <div className="w-8 h-1.5 rounded-full bg-[#f97316]" />
                <div className="space-y-1.5">
                  <div className="w-full h-1.5 rounded bg-neutral-200" />
                  <div className="w-2/3 h-1.5 rounded bg-neutral-100" />
                </div>
              </div>
              <div className="flex-1 h-20 bg-white rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-3 flex flex-col justify-between">
                <div className="w-8 h-1.5 rounded-full bg-neutral-800" />
                <div className="space-y-1.5">
                  <div className="w-full h-1.5 rounded bg-neutral-200" />
                  <div className="w-3/4 h-1.5 rounded bg-neutral-100" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-7 transition-opacity duration-300">
            <div className="text-[10px] font-bold tracking-widest uppercase text-[#f97316] mb-2">
              Content Writing &amp; Post Design
            </div>
            <div className="text-[17px] font-bold text-white tracking-tight">
              Penmax (US) — Branded Promotional Posts
            </div>
          </div>
        </ScrollRevealItem>

        {/* Thumb 3 — Muse Promotion Team */}
        <ScrollRevealItem
          variant="fade-up"
          className="bg-bg aspect-[4/3] relative overflow-hidden group clickable"
        >
          <div className="w-full h-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 bg-gradient-to-tr from-[#1a1a2e] via-[#16213e] to-[#0f3460] relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 200 200" width="165" height="165">
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke="rgba(249,115,22,0.3)"
                  strokeWidth="1"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="60"
                  fill="none"
                  stroke="rgba(249,115,22,0.2)"
                  strokeWidth="1"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="42"
                  fill="rgba(249,115,22,0.15)"
                  stroke="rgba(249,115,22,0.4)"
                  strokeWidth="1"
                />
                <text
                  x="100"
                  y="97"
                  textAnchor="middle"
                  fontFamily="var(--font-dm-serif)"
                  fontSize="14"
                  fill="rgba(255,255,255,0.9)"
                >
                  MUSE
                </text>
                <text
                  x="100"
                  y="112"
                  textAnchor="middle"
                  fontFamily="var(--font-jetbrains)"
                  fontSize="7"
                  letterSpacing="1.5"
                  fill="rgba(249,115,22,0.9)"
                >
                  PROMOTION
                </text>
              </svg>
            </div>
          </div>
          <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-7 transition-opacity duration-300">
            <div className="text-[10px] font-bold tracking-widest uppercase text-[#f97316] mb-2">
              Campaign Storytelling
            </div>
            <div className="text-[17px] font-bold text-white tracking-tight">
              Muse Promotion Team — Promotional Content Series
            </div>
          </div>
        </ScrollRevealItem>

        {/* Thumb 4 — Short-Form Video & Viral Reach */}
        <ScrollRevealItem
          variant="fade-up"
          className="bg-bg aspect-[4/3] relative overflow-hidden group clickable"
        >
          <div className="w-full h-full flex flex-col items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 bg-[#f97316] p-6">
            <div className="text-center font-dm-serif text-[52px] text-white leading-none tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
              2M+
              <br />
              <span className="text-[18px] italic">total views</span>
            </div>
            <div className="mt-3 font-jetbrains text-[10px] tracking-widest uppercase text-white/85">
              100K+ on single TikTok
            </div>
          </div>
          <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-7 transition-opacity duration-300">
            <div className="text-[10px] font-bold tracking-widest uppercase text-[#f97316] mb-2">
              Short-Form Video
            </div>
            <div className="text-[17px] font-bold text-white tracking-tight">
              Victory Tutor — 100K+ TikTok &amp; 2M+ Reach
            </div>
          </div>
        </ScrollRevealItem>

        {/* Thumb 5 — Bright Mart (US & Ethiopia) */}
        <ScrollRevealItem
          variant="fade-up"
          className="bg-bg aspect-[4/3] relative overflow-hidden group clickable"
        >
          <div className="w-full h-full flex-col items-start justify-end p-7 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 bg-[#0a0a0a] flex">
            <div className="font-jetbrains text-[10px] text-[#f97316]/75 mb-3 tracking-widest uppercase">
              US &amp; Ethiopia · 2026
            </div>
            <div className="font-dm-serif text-2xl text-white/90 leading-[1.2] mb-4">
              Bright Mart
              <br />
              <em className="italic">Cross-Market</em>
              <br />
              Messaging
            </div>
            <div className="h-[2px] bg-gradient-to-r from-[#f97316] to-transparent w-[60%]" />
          </div>
          <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-7 transition-opacity duration-300">
            <div className="text-[10px] font-bold tracking-widest uppercase text-[#f97316] mb-2">
              Marketing Copywriting
            </div>
            <div className="text-[17px] font-bold text-white tracking-tight">
              Bright Mart — Cross-Market Brand Copy
            </div>
          </div>
        </ScrollRevealItem>
      </ScrollReveal>
    </section>
  );
}
