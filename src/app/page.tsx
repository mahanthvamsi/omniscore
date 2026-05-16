"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MATCHES, NEWS, SPORT_META, SportKey } from "@/lib/data";
import { MatchCard, NewsCard } from "@/components/SportComponents";

const SPORTS: SportKey[] = ["rugby", "football", "cricket", "f1"];

function useLiveMatches() {
  const [matches, setMatches] = useState(MATCHES);
  useEffect(() => {
    const id = setInterval(() => {
      setMatches((prev) =>
        prev.map((m) => {
          if (m.status !== "live") return m;
          const cap = m.sport === "f1" ? 78 : 90;
          return { ...m, minute: m.minute !== undefined ? Math.min(m.minute + 1, cap) : m.minute };
        })
      );
    }, 3000);
    return () => clearInterval(id);
  }, []);
  return matches;
}

export default function HomePage() {
  const matches = useLiveMatches();
  const liveMatches = matches.filter((m) => m.status === "live");
  const upcomingMatches = matches.filter((m) => m.status === "upcoming").slice(0, 4);
  const heroMatches = liveMatches.length > 0 ? liveMatches : upcomingMatches;
  const isLive = liveMatches.length > 0;
  const latestNews = NEWS.slice(0, 6);

  return (
    <div>
      {/* Hero — live scores or upcoming */}
      <section className="bg-[#1a1a1a] border-b border-[#333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-3 mb-5">
            {isLive ? (
              <>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
                </span>
                <h2 className="text-white font-black text-lg tracking-tight">Live Now</h2>
                <span className="text-[#555] text-sm">{liveMatches.length} match{liveMatches.length !== 1 ? "es" : ""} in progress</span>
              </>
            ) : (
              <h2 className="text-white font-black text-lg tracking-tight">Upcoming Matches</h2>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {heroMatches.map((m) => (
              <Link key={m.id} href={`/${m.sport}`} className="block hover:opacity-90 transition-opacity">
                <MatchCard match={m} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sport cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-baseline gap-4 mb-5">
          <h2 className="text-base font-black text-stone-800 tracking-tight">Sports</h2>
          <div className="flex-1 h-px bg-stone-200" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {SPORTS.map((s) => {
            const meta = SPORT_META[s];
            const live = matches.find((m) => m.sport === s && m.status === "live");
            return (
              <Link
                key={s}
                href={`/${s}`}
                className="group rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-200"
                style={{ background: meta.accent }}
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-8">
                    <span className="text-3xl leading-none">{meta.icon}</span>
                    <ArrowRight
                      className="w-4 h-4 opacity-40 group-hover:opacity-80 group-hover:translate-x-0.5 transition-all"
                      style={{ color: meta.accentText }}
                    />
                  </div>
                  <p className="font-black text-base tracking-tight leading-none mb-1" style={{ color: meta.accentText }}>
                    {meta.label}
                  </p>
                  {live ? (
                    <p className="text-[11px] opacity-60 font-mono" style={{ color: meta.accentText }}>
                      {live.homeTeam} {live.homeScore} – {live.awayScore} {live.awayTeam}
                    </p>
                  ) : (
                    <p className="text-[11px] opacity-50" style={{ color: meta.accentText }}>
                      Scores · News · Fixtures
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest news */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="flex items-baseline gap-4 mb-5">
          <h2 className="text-base font-black text-stone-800 tracking-tight">Latest News</h2>
          <div className="flex-1 h-px bg-stone-200" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {latestNews.map((n) => (
            <NewsCard key={n.id} item={n} sport={n.sport} />
          ))}
        </div>
      </section>
    </div>
  );
}