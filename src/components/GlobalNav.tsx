"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Zap, ChevronDown, Menu, X } from "lucide-react";
import { SPORT_META, SportKey } from "@/lib/data";

const SPORTS: SportKey[] = ["rugby", "football", "cricket", "f1"];

export default function GlobalNav({ activeSport }: { activeSport?: SportKey }) {
  const [sportsOpen, setSportsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setSportsOpen(false);
      }
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#1a1a1a] border-b border-[#333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#1a1a1a]" strokeWidth={2.5} />
            </div>
            <span className="text-white font-black text-base tracking-tight leading-none">
              Omni<span className="text-[#c9a84c]">Score</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <Link href="/" className="px-3 py-1.5 text-sm text-[#aaa] hover:text-white transition-colors rounded">
              Home
            </Link>

            <div className="relative" ref={dropRef}>
              <button
                onClick={() => setSportsOpen((o) => !o)}
                onMouseEnter={() => setSportsOpen(true)}
                className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded transition-colors ${sportsOpen ? "text-white bg-white/10" : "text-[#aaa] hover:text-white"}`}
              >
                Sports <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${sportsOpen ? "rotate-180" : ""}`} />
              </button>

              {sportsOpen && (
                <div
                  onMouseLeave={() => setSportsOpen(false)}
                  className="absolute top-full left-0 mt-1 w-44 bg-[#1a1a1a] border border-[#333] rounded-xl shadow-2xl overflow-hidden"
                >
                  {SPORTS.map((s) => {
                    const m = SPORT_META[s];
                    return (
                      <Link
                        key={s}
                        href={`/${s}`}
                        onClick={() => setSportsOpen(false)}
                        className={`flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors hover:bg-white/10 ${activeSport === s ? "text-white font-semibold" : "text-[#ccc]"}`}
                      >
                        <span className="text-base leading-none">{m.icon}</span>
                        <span>{m.label}</span>
                        {activeSport === s && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: m.secondary }} />
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link href="/about" className="px-3 py-1.5 text-sm text-[#aaa] hover:text-white transition-colors rounded">
              About
            </Link>
          </nav>

          {/* Live badge + mobile toggle */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-rose-400 uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
              </span>
              Live
            </span>
            <button
              className="md:hidden text-[#aaa] hover:text-white"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#333] py-3 space-y-1">
            <Link href="/" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm text-[#ccc] hover:text-white rounded hover:bg-white/10">Home</Link>
            {SPORTS.map((s) => (
              <Link key={s} href={`/${s}`} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-[#ccc] hover:text-white rounded hover:bg-white/10">
                <span>{SPORT_META[s].icon}</span>{SPORT_META[s].label}
              </Link>
            ))}
            <Link href="/about" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm text-[#ccc] hover:text-white rounded hover:bg-white/10">About</Link>
          </div>
        )}
      </div>
    </header>
  );
}