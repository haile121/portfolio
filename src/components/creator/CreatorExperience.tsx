"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ScrollReveal, ScrollRevealItem } from "../dev/ScrollReveal";
import { creatorExperience } from "../../data/creator";

export function CreatorExperience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.8", "end 0.6"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="px-8 md:px-16 pb-20 md:pb-32">
      {/* Header — slide-right */}
      <ScrollReveal
        variant="slide-right"
        className="flex items-baseline gap-5 mb-16"
      >
        <span className="font-jetbrains text-xs text-[#f97316] min-w-[40px]">
          03
        </span>
        <div className="flex-1 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-dm-serif text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-[1.1]">
            Experience
          </h2>
          <p className="text-xs text-text3 font-jetbrains max-w-sm leading-relaxed">
            Content strategy, brand voice, and measurable audience growth across
            local and international teams.
          </p>
        </div>
      </ScrollReveal>

      {/* Timeline with scroll-linked progress line */}
      <div ref={timelineRef} className="relative ml-5">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
        <motion.div
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute left-0 top-0 bottom-0 w-px bg-[#f97316]"
        />

        <ScrollReveal stagger staggerDelay={0.15} as="div" className="flex flex-col">
          {creatorExperience.map((exp) => (
            <ScrollRevealItem
              variant="fade-up"
              key={exp.date + exp.role}
              className="pl-10 sm:pl-12 pb-14 last:pb-2 relative before:absolute before:-left-[5px] before:top-1.5 before:w-[9px] before:h-[9px] before:bg-bg before:border-2 before:border-[#f97316] before:rounded-full hover:before:bg-[#f97316] before:transition-colors"
            >
              <div className="font-jetbrains text-[11px] text-[#f97316] mb-2 tracking-wider">
                {exp.date}
              </div>
              <h3 className="font-dm-serif text-[22px] sm:text-[26px] text-text tracking-tight leading-snug mb-1">
                {exp.role}
              </h3>
              <div className="text-sm text-text2 font-medium mb-3">
                {exp.company}
              </div>
              <p className="text-[15px] text-text2 leading-relaxed max-w-3xl mb-4">
                {exp.desc}
              </p>

              {exp.bullets && exp.bullets.length > 0 && (
                <ul className="space-y-2 text-[14px] text-text2 leading-relaxed max-w-3xl list-disc list-outside pl-4 marker:text-[#f97316]">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </ScrollRevealItem>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
