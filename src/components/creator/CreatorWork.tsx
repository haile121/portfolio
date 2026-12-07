"use client";

import { ArrowUpRight } from "lucide-react";
import { ScrollReveal, ScrollRevealItem } from "../dev/ScrollReveal";
import { creatorWorks, type CreatorWorkItem } from "../../data/creator";

function VictoryStage() {
  const steps = [
    { step: "01", title: "Hook", sub: "Scroll-stop opener" },
    { step: "02", title: "Body", sub: "Student mindset" },
    { step: "03", title: "CTA", sub: "Course enrollment" },
  ];

  return (
    <div className="relative min-h-[265px] sm:h-[285px] w-full overflow-hidden border-b border-border bg-surface/60 p-5 sm:p-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
      {/* Subtle architectural dot matrix */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(var(--border2) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#f97316]/10 blur-3xl pointer-events-none" />

      {/* Left: Hook -> Body -> CTA Framework Pipeline */}
      <div className="relative z-10 flex flex-col gap-2 w-full sm:w-[46%] sm:max-w-[220px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
        <div className="font-jetbrains text-[9px] uppercase tracking-[0.2em] text-text3 mb-0.5">
          Content Funnel
        </div>
        {steps.map((item, idx) => (
          <div
            key={item.step}
            className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 bg-bg/95 backdrop-blur-sm shadow-xs ${
              idx === 2 ? "border-[#f97316]/50" : "border-border"
            }`}
          >
            <span
              className={`font-jetbrains text-[10px] font-bold px-1.5 py-0.5 rounded ${
                idx === 2
                  ? "bg-[#f97316] text-white"
                  : "bg-surface text-text3 border border-border"
              }`}
            >
              {item.step}
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-text leading-tight">
                {item.title}
              </div>
              <div className="text-[10px] text-text3 truncate">{item.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Right: Layered Channel Window Mockup */}
      <div className="relative z-10 w-full sm:flex-1 sm:max-w-[260px] rounded-xl border border-border bg-bg/95 backdrop-blur-md shadow-xl p-4 space-y-3 transition-transform duration-500 delay-75 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[-6px]">
        <div className="flex items-center justify-between border-b border-border pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#f97316]" />
            <span className="font-jetbrains text-[10px] font-semibold text-text">
              @victorytutorial
            </span>
          </div>
          <span className="font-jetbrains text-[9px] text-[#f97316] bg-[#f97316]/10 px-2 py-0.5 rounded-full">
            2M+ Reach
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] text-text3">Paid Enrollments</span>
            <span className="font-dm-serif text-xl text-text">2,000+</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-surface overflow-hidden">
            <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-[#f97316] to-amber-400" />
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface/70 px-3 py-2 space-y-1">
          <div className="flex items-center justify-between font-jetbrains text-[9px] text-text3">
            <span>@VictoryTutor_7</span>
            <span>#1549 · #1555</span>
          </div>
          <div className="text-[11px] font-medium text-text2">
            4K–4.4K organic post views · 40+ reactions
          </div>
        </div>
      </div>
    </div>
  );
}

function BrightMartStage() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const active = [true, false, true, false, true, true, false];

  return (
    <div className="relative min-h-[265px] sm:h-[285px] w-full overflow-hidden border-b border-border bg-surface/60 p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div className="absolute -bottom-14 -left-10 w-48 h-48 rounded-full bg-[#f97316]/12 blur-3xl pointer-events-none" />

      {/* Top: Editorial Content Calendar Strip */}
      <div className="relative z-10 rounded-xl border border-border bg-bg/95 p-3.5 shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-jetbrains text-[10px] uppercase tracking-widest text-text3">
            Content Calendar
          </span>
          <span className="font-jetbrains text-[10px] text-[#f97316]">
            @brightmart_et
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {days.map((day, idx) => (
            <div
              key={`${day}-${idx}`}
              className={`h-8 rounded-md border flex flex-col items-center justify-center gap-1 font-jetbrains text-[9px] ${
                active[idx]
                  ? "border-[#f97316]/40 bg-[#f97316]/10 text-text font-bold"
                  : "border-border bg-surface/50 text-text3"
              }`}
            >
              <span>{day}</span>
              {active[idx] && (
                <span className="w-1 h-1 rounded-full bg-[#f97316]" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom: Layered Product Reel Highlights */}
      <div className="relative z-10 grid grid-cols-2 gap-3 transition-transform duration-500 delay-75 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
        <div className="rounded-xl border border-border bg-bg/95 p-3.5 shadow-md">
          <div className="font-jetbrains text-[9px] uppercase tracking-wider text-text3 mb-1">
            Sample Reel #1
          </div>
          <div className="font-dm-serif text-2xl text-text leading-none">
            121.8K+
          </div>
          <div className="text-[10px] text-[#f97316] font-jetbrains mt-1.5">
            Breakout Product Post
          </div>
        </div>
        <div className="rounded-xl border border-border bg-bg/95 p-3.5 shadow-md">
          <div className="font-jetbrains text-[9px] uppercase tracking-wider text-text3 mb-1">
            Sample Reel #2
          </div>
          <div className="font-dm-serif text-2xl text-text leading-none">
            85.2K+
          </div>
          <div className="text-[10px] text-text3 font-jetbrains mt-1.5">
            Conversion Campaign
          </div>
        </div>
      </div>
    </div>
  );
}

function PenmaxStage() {
  return (
    <div className="relative h-[245px] w-full overflow-hidden border-b border-border bg-surface/60 p-6 flex flex-col justify-between">
      <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-[#f97316]/10 blur-3xl pointer-events-none" />

      {/* Top Header Pill */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/95 px-3 py-1 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
          <span className="font-jetbrains text-[10px] text-text">
            @PennMax25
          </span>
        </div>
        <span className="font-jetbrains text-[10px] font-bold text-[#f97316] bg-[#f97316]/10 border border-[#f97316]/30 px-2.5 py-1 rounded-full">
          +100% Growth
        </span>
      </div>

      {/* Bespoke Growth Curve SVG + Subscriber Milestone */}
      <div className="relative z-10 rounded-xl border border-border bg-bg/95 p-4 shadow-md transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
        <div className="flex items-end justify-between mb-2">
          <div>
            <div className="font-jetbrains text-[9px] uppercase tracking-widest text-text3">
              Telegram Subscribers
            </div>
            <div className="font-dm-serif text-2xl text-text mt-0.5">
              3,000 → 6,000+
            </div>
          </div>
          <div className="font-jetbrains text-[10px] text-text3">
            Apr – May 2025
          </div>
        </div>

        <svg
          viewBox="0 0 280 72"
          className="w-full h-16 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="penmaxArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 4 62 C 65 58, 120 46, 175 30 C 215 18, 245 10, 272 6 L 272 70 L 4 70 Z"
            fill="url(#penmaxArea)"
          />
          <path
            d="M 4 62 C 65 58, 120 46, 175 30 C 215 18, 245 10, 272 6"
            fill="none"
            stroke="#f97316"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="4" cy="62" r="3" fill="var(--bg)" stroke="#f97316" strokeWidth="2" />
          <circle cx="272" cy="6" r="4.5" fill="#f97316" />
        </svg>
      </div>
    </div>
  );
}

function AgencyStage({ links }: { links: CreatorWorkItem["links"] }) {
  return (
    <div className="relative min-h-[245px] w-full overflow-hidden border-b border-border bg-surface/60 p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div
        className="absolute inset-0 opacity-[0.28] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(var(--border2) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="absolute -bottom-16 right-8 w-52 h-52 rounded-full bg-[#f97316]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-jetbrains text-[10px] uppercase tracking-[0.2em] text-text3">
          Client Brand Roster
        </span>
        <span className="font-jetbrains text-[10px] text-[#f97316] bg-[#f97316]/10 border border-[#f97316]/30 px-2.5 py-0.5 rounded-full">
          10+ Brand Accounts
        </span>
      </div>

      {/* Interactive Client Tiles Grid */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {links.map((client, idx) => (
          <a
            key={client.href}
            href={client.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group/tile rounded-xl border p-3 bg-bg/95 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f97316]/60 clickable flex flex-col justify-between min-h-[64px] ${
              idx === 0 ? "border-[#f97316]/35" : "border-border"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-jetbrains text-[9px] text-text3">
                0{idx + 1}
              </span>
              <ArrowUpRight
                size={12}
                className="text-text3 group-hover/tile:text-[#f97316] transition-colors"
              />
            </div>
            <div className="text-xs font-bold text-text group-hover/tile:text-[#f97316] transition-colors truncate mt-1">
              {client.label}
            </div>
          </a>
        ))}

        {/* Summary Tile */}
        <div className="rounded-xl border border-dashed border-border2 p-3 bg-surface/60 flex flex-col justify-between min-h-[64px]">
          <span className="font-jetbrains text-[9px] text-text3 uppercase tracking-wider">
            Verticals
          </span>
          <span className="text-[11px] font-medium text-text2 leading-tight">
            Beauty, Lifestyle &amp; Services
          </span>
        </div>
      </div>
    </div>
  );
}

function renderStage(work: CreatorWorkItem, index: number) {
  switch (index) {
    case 0:
      return <VictoryStage />;
    case 1:
      return <BrightMartStage />;
    case 2:
      return <PenmaxStage />;
    default:
      return <AgencyStage links={work.links} />;
  }
}

export function CreatorWork() {
  return (
    <section id="work" className="px-8 md:px-16 pb-20 md:pb-32">
      {/* Section Header */}
      <ScrollReveal
        variant="clip-reveal"
        className="flex items-baseline gap-5 mb-14"
      >
        <span className="font-jetbrains text-xs text-[#f97316] min-w-[40px]">
          04
        </span>
        <div className="flex-1 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-dm-serif text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-[1.1]">
            Selected work
          </h2>
          <p className="text-xs text-text3 font-jetbrains max-w-sm leading-relaxed">
            Social strategy, copywriting, and campaign execution across live
            channels.
          </p>
        </div>
      </ScrollReveal>

      {/* Asymmetric SaaS Bento Showcase */}
      <ScrollReveal
        stagger
        staggerDelay={0.12}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        {creatorWorks.map((work, i) => {
          const spanClass =
            i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5";

          return (
            <ScrollRevealItem
              variant="fade-up"
              key={work.num}
              className={`${spanClass} group rounded-2xl border border-border bg-bg overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#f97316]/45 hover:shadow-[0_24px_60px_-24px_rgba(249,115,22,0.16)]`}
            >
              {/* Bespoke SaaS Visual Stage */}
              {renderStage(work, i)}

              {/* Editorial Details */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="font-jetbrains text-[11px] text-[#f97316] font-semibold tracking-wider">
                      {work.num}
                    </span>
                    <a
                      href={work.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${work.name}`}
                      className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-text3 group-hover:border-[#f97316] group-hover:text-[#f97316] group-hover:rotate-45 transition-all duration-300 clickable"
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  </div>

                  <h3 className="font-dm-serif text-2xl sm:text-[28px] text-text tracking-tight leading-tight">
                    {work.name}
                  </h3>
                  <div className="text-xs font-jetbrains text-text3 mt-1 mb-3">
                    {work.role}
                  </div>
                  <p className="text-sm text-text2 leading-relaxed">
                    {work.desc}
                  </p>
                </div>

                {/* Understated Proof & Channel Links (or Tags when links live in stage) */}
                {i === 3 ? (
                  <div className="pt-4 border-t border-border flex flex-wrap gap-2">
                    {work.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-jetbrains uppercase tracking-wider px-2.5 py-1 rounded border border-border bg-surface/70 text-text3"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="pt-4 border-t border-border flex flex-wrap gap-x-4 gap-y-2 text-[11px] font-jetbrains">
                    {work.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-text2 hover:text-[#f97316] underline decoration-border hover:decoration-[#f97316] underline-offset-4 transition-colors clickable"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={11} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </ScrollRevealItem>
          );
        })}
      </ScrollReveal>
    </section>
  );
}
