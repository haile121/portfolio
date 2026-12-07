"use client";

import { useState } from "react";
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

function CreativeZero() {
  const [mode, setMode] = useState<"dual" | "dev" | "creator">("dual");

  const cycleMode = () => {
    setMode((prev) =>
      prev === "dual" ? "dev" : prev === "dev" ? "creator" : "dual",
    );
  };

  return (
    <motion.button
      type="button"
      onClick={cycleMode}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      title="Click to shift lens"
      aria-label="Interactive zero portal"
      className="group relative inline-flex items-center justify-center w-[clamp(3.9rem,12.5vw,7.9rem)] h-[clamp(4.6rem,14.5vw,9.2rem)] rounded-[999px] border border-border2 bg-surface/75 backdrop-blur-md shadow-[inset_0_0_24px_rgba(0,0,0,0.08)] overflow-hidden clickable focus:outline-none"
    >
      {/* Dual ambient core glow */}
      <span
        className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
          mode === "dev"
            ? "bg-[radial-gradient(circle,rgba(59,130,246,0.22),transparent_70%)]"
            : mode === "creator"
              ? "bg-[radial-gradient(circle,rgba(249,115,22,0.22),transparent_70%)]"
              : "bg-[conic-gradient(from_180deg_at_50%_50%,rgba(59,130,246,0.16),rgba(249,115,22,0.16),rgba(59,130,246,0.16))]"
        }`}
      />

      {/* Precision Viewfinder / Instrument Ring SVG */}
      <svg
        viewBox="0 0 120 140"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {/* Outer rotating dual-tone orbital arcs */}
        <g
          style={{ transformOrigin: "60px 70px" }}
          className="animate-[spin_18s_linear_infinite]"
        >
          <ellipse
            cx="60"
            cy="70"
            rx="46"
            ry="56"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.8"
            strokeDasharray="68 250"
            strokeLinecap="round"
            opacity="0.75"
          />
          <ellipse
            cx="60"
            cy="70"
            rx="46"
            ry="56"
            fill="none"
            stroke="#f97316"
            strokeWidth="1.8"
            strokeDasharray="68 250"
            strokeDashoffset="-159"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>

        {/* Subtle inner counter-rotating reticle */}
        <g
          style={{ transformOrigin: "60px 70px" }}
          className="animate-[spin_26s_linear_infinite_reverse]"
        >
          <ellipse
            cx="60"
            cy="70"
            rx="34"
            ry="42"
            fill="none"
            stroke="var(--border2)"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
        </g>

        {/* Crosshair ticks at N/S/E/W */}
        <line x1="60" y1="6" x2="60" y2="14" stroke="var(--text3)" strokeWidth="1.2" opacity="0.5" />
        <line x1="60" y1="126" x2="60" y2="134" stroke="var(--text3)" strokeWidth="1.2" opacity="0.5" />
        <line x1="8" y1="70" x2="15" y2="70" stroke="var(--text3)" strokeWidth="1.2" opacity="0.5" />
        <line x1="105" y1="70" x2="112" y2="70" stroke="var(--text3)" strokeWidth="1.2" opacity="0.5" />
      </svg>

      {/* Center Interactive Aperture / Code Core */}
      <span className="relative z-10 flex flex-col items-center justify-center transition-transform duration-300 group-hover:scale-110">
        {mode === "dual" && (
          <span className="relative flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-bg/90 border border-border shadow-md">
            <span className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-full bg-gradient-to-tr from-blue to-[#f97316] group-hover:rotate-180 transition-transform duration-500" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#f97316] animate-ping opacity-75" />
          </span>
        )}
        {mode === "dev" && (
          <span className="font-jetbrains text-base sm:text-2xl font-bold text-blue tracking-tighter">
            {"{ }"}
          </span>
        )}
        {mode === "creator" && (
          <span className="font-dm-serif italic text-xl sm:text-3xl text-[#f97316]">
            ✦
          </span>
        )}
      </span>
    </motion.button>
  );
}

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
          className="flex items-center justify-center gap-2 sm:gap-5 select-none leading-none mb-6"
        >
          <span
            aria-hidden="true"
            className="font-inter font-extrabold text-[clamp(4.5rem,15vw,9.5rem)] tracking-tighter text-text"
          >
            4
          </span>
          <CreativeZero />
          <span
            aria-hidden="true"
            className="font-inter font-extrabold text-[clamp(4.5rem,15vw,9.5rem)] tracking-tighter text-text"
          >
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
