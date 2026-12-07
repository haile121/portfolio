"use client";

import { ArrowUpRight, TrendingUp } from "lucide-react";
import { ScrollReveal, ScrollRevealItem } from "../dev/ScrollReveal";
import { creatorCaseStudies } from "../../data/creator";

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
        <div className="flex-1 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-dm-serif text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-[1.1]">
            Selected work
          </h2>
          <p className="text-xs text-text3 font-jetbrains max-w-sm leading-relaxed">
            Verified social campaigns, growth metrics, and live client channels.
          </p>
        </div>
      </ScrollReveal>

      {/* Editorial Case Study Grid */}
      <ScrollReveal
        stagger
        staggerDelay={0.12}
        className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border border border-border"
      >
        {creatorCaseStudies.map((study) => (
          <ScrollRevealItem
            variant="fade-up"
            key={study.num}
            className="group relative bg-bg hover:bg-surface/70 transition-colors duration-300 p-7 sm:p-10 flex flex-col justify-between overflow-hidden"
          >
            {/* Left Accent Bar */}
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#f97316] scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />

            <div className="space-y-6">
              {/* Top Meta Row */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5 font-jetbrains text-[11px] uppercase tracking-widest text-[#f97316] mb-2">
                    <span>{study.num}</span>
                    <span className="text-border">•</span>
                    <span className="text-text3">{study.period}</span>
                  </div>
                  <h3 className="font-dm-serif text-2xl sm:text-3xl text-text tracking-tight leading-tight">
                    {study.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-text2 mt-1">
                    {study.role}
                  </p>
                </div>

                <div className="w-9 h-9 rounded-full border border-border bg-surface flex items-center justify-center text-[#f97316] shrink-0">
                  <TrendingUp size={16} />
                </div>
              </div>

              {/* Key Metrics Strip */}
              <div
                className={`grid gap-2.5 ${
                  study.metrics.length === 2
                    ? "grid-cols-2"
                    : "grid-cols-2 sm:grid-cols-4"
                }`}
              >
                {study.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-border bg-surface/60 px-3 py-2.5"
                  >
                    <div className="font-dm-serif text-xl sm:text-2xl text-text leading-none">
                      {metric.value}
                    </div>
                    <div className="text-[10px] font-jetbrains text-text3 mt-1 leading-tight">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Role & Strategy */}
              <div>
                <div className="font-jetbrains text-[10px] uppercase tracking-widest text-text3 mb-1.5">
                  Role &amp; Strategy
                </div>
                <p className="text-sm text-text2 leading-relaxed">
                  {study.strategy}
                </p>
              </div>

              {/* Measurable Results & Impact */}
              <div>
                <div className="font-jetbrains text-[10px] uppercase tracking-widest text-text3 mb-2">
                  Measurable Results &amp; Impact
                </div>
                <ul className="space-y-2.5">
                  {study.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-[13px] sm:text-sm text-text2 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#f97316]"
                    >
                      <span>{item.prefix}</span>
                      {item.links?.map((link, linkIdx) => (
                        <span key={link.href}>
                          {linkIdx > 0 && (
                            <span className="text-text3"> and </span>
                          )}
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 font-semibold text-[#f97316] hover:underline clickable"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight size={12} />
                          </a>
                        </span>
                      ))}
                      {item.suffix && <span>{item.suffix}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer: Channel Links & Tags */}
            <div className="pt-6 mt-7 border-t border-border space-y-3">
              <div className="flex flex-wrap gap-2">
                {study.channels.map((channel) => (
                  <a
                    key={channel.href}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#f97316]/30 bg-[#f97316]/10 text-[#f97316] hover:bg-[#f97316] hover:text-white text-[11px] font-jetbrains font-semibold transition-all clickable"
                  >
                    <span>{channel.label}</span>
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-jetbrains uppercase tracking-wider px-2.5 py-1 rounded border border-border bg-surface text-text3"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ScrollRevealItem>
        ))}
      </ScrollReveal>
    </section>
  );
}
