"use client";

import { ArrowUpRight } from "lucide-react";
import { ScrollReveal, ScrollRevealItem } from "../dev/ScrollReveal";
import { creatorWorks } from "../../data/creator";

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

      {/* Clean editorial rows matching DevProjects */}
      <ScrollReveal
        stagger
        staggerDelay={0.12}
        className="flex flex-col gap-px bg-border"
      >
        {creatorWorks.map((work, i) => (
          <ScrollRevealItem
            variant={i % 2 === 0 ? "slide-left" : "slide-right"}
            key={work.num}
            className="group flex flex-col md:flex-row md:items-center gap-8 md:gap-10 p-8 md:p-12 lg:p-16 relative overflow-hidden transition-colors duration-300 bg-bg hover:bg-surface"
          >
            {/* Left orange hover bar */}
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#f97316] scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] z-20" />

            <div className="flex-1 relative z-10">
              <div className="font-jetbrains text-[11px] text-[#f97316] mb-2 font-semibold tracking-wider">
                {work.num}
              </div>
              <h3 className="font-dm-serif text-[clamp(1.6rem,2.7vw,2.4rem)] mb-1.5 tracking-tight text-text">
                {work.name}
              </h3>
              <div className="text-xs font-jetbrains text-text3 mb-4">
                {work.role}
              </div>
              <p className="text-[15px] text-text2 leading-relaxed max-w-[680px] mb-5">
                {work.desc}
              </p>

              {/* Clean minimal external links */}
              <div className="flex flex-wrap gap-x-5 gap-y-2 mb-5 text-xs font-jetbrains">
                {work.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-text2 hover:text-[#f97316] underline decoration-border hover:decoration-[#f97316] underline-offset-4 transition-colors clickable"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>

              {/* Clean tags */}
              <div className="flex gap-2 flex-wrap">
                {work.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-bold tracking-wider uppercase text-text3 py-1.5 px-3 border border-border rounded-md bg-bg/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Action Arrow Button */}
            <a
              href={work.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${work.name}`}
              className="w-[52px] h-[52px] border border-border rounded-full flex items-center justify-center text-text3 shrink-0 transition-all duration-300 group-hover:border-[#f97316] group-hover:text-[#f97316] group-hover:rotate-45 relative z-10 self-start md:self-center bg-bg/80 clickable"
            >
              <ArrowUpRight size={24} />
            </a>
          </ScrollRevealItem>
        ))}
      </ScrollReveal>
    </section>
  );
}
