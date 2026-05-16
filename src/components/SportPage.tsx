"use client";
import { useState, useEffect } from "react";
import SportSubNav, { SportTab } from "@/components/SportSubNav";
import {
  MatchCard, NewsCard, FeaturedNewsCard,
  StandingsTable, FixturesList, StatsMock,
} from "@/components/SportComponents";
import { MATCHES, NEWS, STANDINGS, FIXTURES, SportKey } from "@/lib/data";

export default function SportPage({ sport }: { sport: SportKey }) {
  const [tab, setTab] = useState<SportTab>("scores");
  const [matches, setMatches] = useState(MATCHES);

  useEffect(() => {
    const id = setInterval(() => {
      setMatches((prev) =>
        prev.map((m) => {
          if (m.status !== "live" || m.sport !== sport) return m;
          const cap = m.sport === "f1" ? 78 : 90;
          return { ...m, minute: m.minute !== undefined ? Math.min(m.minute + 1, cap) : m.minute };
        })
      );
    }, 3000);
    return () => clearInterval(id);
  }, [sport]);

  const sportMatches = matches.filter((m) => m.sport === sport);
  const liveMatches = sportMatches.filter((m) => m.status === "live");
  const finishedMatches = sportMatches.filter((m) => m.status === "finished");
  const sportNews = NEWS.filter((n) => n.sport === sport);
  const featuredNews = sportNews[0];
  const restNews = sportNews.slice(1);

  return (
    <div>
      <SportSubNav sport={sport} active={tab} onChange={setTab} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {tab === "scores" && (
          <div className="space-y-6">
            {liveMatches.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-3">Live</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {liveMatches.map((m) => <MatchCard key={m.id} match={m} />)}
                </div>
              </div>
            )}
            {finishedMatches.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-3">Recent Results</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {finishedMatches.map((m) => <MatchCard key={m.id} match={m} />)}
                </div>
              </div>
            )}
            {liveMatches.length === 0 && finishedMatches.length === 0 && (
              <div className="text-center py-16">
                <p className="text-2xl mb-2">📭</p>
                <p className="text-stone-400 text-sm">No live or recent scores right now.</p>
              </div>
            )}
          </div>
        )}

        {tab === "news" && (
          <div className="space-y-6">
            {featuredNews && <FeaturedNewsCard item={featuredNews} sport={sport} />}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {restNews.map((n) => <NewsCard key={n.id} item={n} sport={sport} />)}
            </div>
          </div>
        )}

        {tab === "fixtures" && (
          <div className="max-w-2xl">
            <FixturesList fixtures={FIXTURES} sport={sport} />
          </div>
        )}

        {tab === "standings" && (
          <div className="max-w-3xl">
            <StandingsTable rows={STANDINGS[sport]} sport={sport} />
          </div>
        )}

        {tab === "stats" && (
          <div className="max-w-md">
            <StatsMock sport={sport} />
          </div>
        )}
      </div>
    </div>
  );
}