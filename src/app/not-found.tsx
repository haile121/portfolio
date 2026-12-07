"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const destinations = [
  {
    label: "Home",
    sub: "Split landing",
    href: "/",
    dotClass: "bg-text3",
    hoverClass: "hover:border-border2",
  },
  {
    label: "Developer",
    sub: "Engineering & systems",
    href: "/dev",
    dotClass: "bg-blue",
    hoverClass: "hover:border-blue",
  },
  {
    label: "Creator",
    sub: "Content & strategy",
    href: "/creator",
    dotClass: "bg-[#f97316]",
    hoverClass: "hover:border-[#f97316]",
  },
  {
    label: "Minimalist",
    sub: "Visual & CLI mode",
    href: "/minimalist",
    dotClass: "bg-text",
    hoverClass: "hover:border-border2",
  },
];

export default function NotFound() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <main className="min-h-screen bg-bg text-text flex flex-col justify-between px-6 sm:px-12 py-8">
      {/* Top Bar */}
      <header className="flex items-center justify-between max-w-5xl w-full mx-auto">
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

        <span className="font-jetbrains text-[11px] text-text3">
          HTTP 404
        </span>
      </header>

      {/* Center Editorial Composition */}
      <section className="max-w-2xl w-full mx-auto my-auto py-16 text-center flex flex-col items-center">
        {/* Requested unmatched path */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-surface font-jetbrains text-xs text-text2 mb-10 max-w-full">
          <span className="text-text3">404</span>
          <span className="text-border2">/</span>
          <span className="truncate max-w-[230px] sm:max-w-[380px] text-text">
            {pathname || "/unknown"}
          </span>
        </div>

        {/* Creative Split 4-0-4: Dev (Inter) | Split World Zero | Creator (DM Serif) */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-3 sm:gap-5 select-none leading-none mb-7"
        >
          <span className="font-inter font-extrabold text-[clamp(4.5rem,14vw,8.75rem)] tracking-tighter text-text">
            4
          </span>

          {/* Split Zero echoing the Dev | Creator split landing */}
          <div className="relative w-[clamp(3.8rem,12vw,7.4rem)] h-[clamp(4.6rem,14vw,8.8rem)] rounded-full border border-border2 overflow-hidden grid grid-cols-2 bg-bg2">
            {/* Left Half — Developer */}
            <div className="bg-blue-light/60 border-r border-border2 flex items-center justify-center">
              <span className="font-jetbrains text-xs sm:text-base font-medium text-blue">
                {"</>"}
              </span>
            </div>

            {/* Right Half — Creator */}
            <div className="bg-[#f97316]/10 flex items-center justify-center">
              <span className="font-dm-serif italic text-lg sm:text-2xl text-[#f97316]">
                ✦
              </span>
            </div>
          </div>

          <span className="font-dm-serif text-[clamp(4.8rem,14.5vw,9.2rem)] tracking-tight text-text">
            4
          </span>
        </div>

        <h1 className="font-dm-serif text-3xl sm:text-5xl tracking-tight text-text mb-3">
          An unwritten page.
        </h1>

        <p className="font-inter text-sm sm:text-base text-text2 max-w-md leading-relaxed mb-9">
          No code deployed or story published at this address. Step back or
          explore one of the live spaces below.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-surface hover:border-border2 text-text text-xs font-jetbrains font-semibold transition-colors clickable"
          >
            <ArrowLeft size={14} />
            <span>Go Back</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-text text-bg hover:opacity-90 text-xs font-jetbrains font-semibold transition-opacity clickable"
          >
            <span>Return Home</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Portfolio Routes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full text-left">
          {destinations.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`group rounded-xl border border-border bg-surface/60 hover:bg-surface p-3.5 transition-colors clickable ${item.hoverClass}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`w-2 h-2 rounded-full ${item.dotClass}`} />
                <ArrowUpRight
                  size={13}
                  className="text-text3 group-hover:text-text transition-colors"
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
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-5xl w-full mx-auto flex items-center justify-between text-[11px] font-jetbrains text-text3 border-t border-border pt-5">
        <span>© {new Date().getFullYear()} Hailemariam Agabzie</span>
        <span>dev · creator · minimalist</span>
      </footer>
    </main>
  );
}
