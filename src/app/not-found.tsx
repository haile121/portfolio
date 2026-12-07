"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const destinations = [
  {
    label: "Home",
    sub: "Split landing",
    href: "/",
    dotClass: "bg-text3",
    hoverClass: "hover:border-text3",
  },
  {
    label: "Developer",
    sub: "Engineering & systems",
    href: "/dev",
    dotClass: "bg-blue",
    hoverClass: "hover:border-blue/60",
  },
  {
    label: "Creator",
    sub: "Content & strategy",
    href: "/creator",
    dotClass: "bg-[#f97316]",
    hoverClass: "hover:border-[#f97316]/60",
  },
  {
    label: "Minimalist",
    sub: "Visual & CLI mode",
    href: "/minimalist",
    dotClass: "bg-emerald-500",
    hoverClass: "hover:border-emerald-500/60",
  },
];

export default function NotFound() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <main className="relative min-h-screen bg-bg text-text flex flex-col justify-between px-6 sm:px-12 py-8 overflow-hidden">
      {/* Subtle architectural dot backdrop */}
      <div
        className="absolute inset-0 opacity-[0.22] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(var(--border2) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Soft dual-identity ambient glow */}
      <div className="absolute -top-32 -left-24 w-80 h-80 rounded-full bg-blue/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-24 w-80 h-80 rounded-full bg-[#f97316]/10 blur-3xl pointer-events-none" />

      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between max-w-5xl w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 group clickable"
        >
          <span className="font-jetbrains text-xs font-bold px-2 py-0.5 rounded bg-surface border border-border text-text tracking-wider">
            HA
          </span>
          <span className="font-inter text-xs font-semibold text-text2 group-hover:text-text transition-colors">
            Hailemariam Agabzie
          </span>
        </Link>

        <div className="inline-flex items-center gap-2 font-jetbrains text-[11px] text-text3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] animate-pulse" />
          <span>STATUS // 404</span>
        </div>
      </header>

      {/* Center Editorial Composition */}
      <section className="relative z-10 max-w-2xl w-full mx-auto my-auto py-16 text-center flex flex-col items-center">
        {/* Live unmatched path pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-surface/90 backdrop-blur-sm font-jetbrains text-xs text-text2 mb-8 max-w-full"
        >
          <span className="text-[#f97316] font-bold">GET</span>
          <span className="truncate max-w-[220px] sm:max-w-[360px] text-text">
            {pathname || "/unknown"}
          </span>
          <span className="text-text3">→</span>
          <span className="text-blue font-semibold">404</span>
        </motion.div>

        {/* Creative Split 4-0-4 Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-2 sm:gap-4 select-none leading-none mb-6"
          aria-hidden="true"
        >
          <span className="font-inter font-extrabold text-[clamp(4.5rem,15vw,9.5rem)] tracking-tighter text-text">
            4
          </span>
          <span className="relative inline-flex items-center justify-center w-[clamp(3.8rem,12.5vw,7.8rem)] h-[clamp(3.8rem,12.5vw,7.8rem)] rounded-full border border-border2 bg-surface/60">
            <span className="absolute inset-2 rounded-full border border-dashed border-[#f97316]/50 animate-[spin_22s_linear_infinite]" />
            <span className="font-dm-serif italic text-[clamp(2.4rem,8vw,5rem)] bg-gradient-to-br from-blue to-[#f97316] bg-clip-text text-transparent">
              0
            </span>
          </span>
          <span className="font-inter font-extrabold text-[clamp(4.5rem,15vw,9.5rem)] tracking-tighter text-text">
            4
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-dm-serif text-3xl sm:text-5xl tracking-tight text-text mb-3"
        >
          Lost between worlds.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="font-inter text-sm sm:text-base text-text2 max-w-md leading-relaxed mb-9"
        >
          This page doesn&apos;t exist—or it moved somewhere cleaner. Pick a
          space below to jump back into the real work.
        </motion.p>

        {/* Primary Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
        >
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-surface hover:bg-bg text-text text-xs font-jetbrains font-semibold transition-all clickable"
          >
            <ArrowLeft size={14} />
            <span>Go Back</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-text text-bg hover:opacity-90 text-xs font-jetbrains font-semibold transition-all clickable"
          >
            <span>Return Home</span>
            <ArrowUpRight size={14} />
          </Link>
        </motion.div>

        {/* Destination Grid */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full text-left"
        >
          {destinations.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`group rounded-xl border border-border bg-surface/50 hover:bg-surface p-3.5 transition-all clickable ${item.hoverClass}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`w-2 h-2 rounded-full ${item.dotClass}`} />
                <ArrowUpRight
                  size={13}
                  className="text-text3 group-hover:text-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
              <div className="font-inter text-xs font-bold text-text">
                {item.label}
              </div>
              <div className="font-jetbrains text-[10px] text-text3 mt-0.5 truncate">
                {item.sub}
              </div>
            </Link>
          ))}
        </motion.div>
      </section>

      {/* Subtle Footer */}
      <footer className="relative z-10 max-w-5xl w-full mx-auto flex items-center justify-between text-[11px] font-jetbrains text-text3 border-t border-border pt-5">
        <span>© {new Date().getFullYear()} Hailemariam Agabzie</span>
        <span>dev · creator · minimalist</span>
      </footer>
    </main>
  );
}
