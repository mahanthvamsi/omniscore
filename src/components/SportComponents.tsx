"use client";
import { Match, NewsItem, StandingRow, Fixture, SPORT_META, SportKey } from "@/lib/data";
import { Volume2, VolumeX } from "lucide-react";

// ─── Radio context (set from RadioPlayer via window) ─────────────────────────
// We use a simple global event so MatchCard can trigger radio without prop drilling
function triggerRadioJump(matchId: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("omniscore:radio:jump", { detail: { matchId } }));
  }
}

// ─── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status, minute }: { status: Match["status"]; minute?: number }) {
  if (status === "live") {
    return (
      <span className="flex items-center gap-1 text-[10px] font-bold tracking-widest text-rose-500 uppercase">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-60" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-500" />
        </span>
        {minute ? `${minute}'` : "Live"}
      </span>
    );
  }
  if (status === "finished") {
    return <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest">FT</span>;
  }
  return null;
}

// ─── Match Card ───────────────────────────────────────────────────────────────
export function MatchCard({ match }: { match: Match }) {
  const meta = SPORT_META[match.sport];
  const isLive = match.status === "live";
  const isUpcoming = match.status === "upcoming";

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden border border-stone-100 group"
      style={{ borderTop: `3px solid ${isLive ? "#e8002d" : meta.accent}` }}
    >
      <div className="px-5 py-4">
        {/* Header row */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">
            {match.competition}
          </span>
          <div className="flex items-center gap-2">
            <StatusBadge status={match.status} minute={match.minute} />
            {/* Radio button — only show on live/upcoming */}
            {match.status !== "finished" && (
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); triggerRadioJump(match.id); }}
                className="w-6 h-6 rounded-md flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
                style={{ background: `${meta.accent}20`, color: meta.accent }}
                title="Listen live on OmniScore Radio"
              >
                <Volume2 className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Score */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 text-center">
            <p className="text-[11px] uppercase tracking-wider text-stone-400 mb-1 font-medium">
              {match.homeTeam}
            </p>
            <p
              className="text-4xl font-black tabular-nums leading-none tracking-tight"
              style={{ color: isUpcoming ? "#d4d4d4" : meta.accent }}
            >
              {match.homeScore}
            </p>
          </div>
          <div className="text-stone-200 font-light px-2 select-none text-center">
            {isUpcoming
              ? <span className="text-[10px] text-stone-400 font-mono leading-tight block">{match.kickoff}</span>
              : <span className="text-lg">—</span>
            }
          </div>
          <div className="flex-1 text-center">
            <p className="text-[11px] uppercase tracking-wider text-stone-400 mb-1 font-medium">
              {match.awayTeam}
            </p>
            <p className="text-4xl font-black tabular-nums leading-none tracking-tight text-stone-700">
              {match.awayScore}
            </p>
          </div>
        </div>

        {/* Extra / venue */}
        {match.extra && (
          <p className="mt-3 text-center text-[11px] text-stone-400 font-mono border-t border-stone-50 pt-2.5">
            {match.extra}
          </p>
        )}
        {!match.extra && (
          <p className="mt-2.5 text-center text-[11px] text-stone-400">{match.venue}</p>
        )}

        {/* Listen live hint */}
        {isLive && (
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); triggerRadioJump(match.id); }}
            className="mt-3 w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all border opacity-0 group-hover:opacity-100"
            style={{
              color: meta.accent,
              borderColor: `${meta.accent}30`,
              background: `${meta.accent}08`,
            }}
          >
            <Volume2 className="w-3 h-3" />
            Listen live
          </button>
        )}
      </div>
    </div>
  );
}

// ─── News Card ────────────────────────────────────────────────────────────────
export function NewsCard({ item, sport }: { item: NewsItem; sport: SportKey }) {
  const meta = SPORT_META[sport];
  return (
    <article className="bg-white rounded-2xl border border-stone-100 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group">
      <div className="h-1 w-full" style={{ background: meta.accent }} />
      <div className="p-5">
        <div className="flex items-center justify-between mb-2.5">
          <span
            className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded"
            style={{ background: `${meta.accent}18`, color: meta.accent }}
          >
            {item.category}
          </span>
          <span className="text-[11px] text-stone-400 font-mono">{item.time}</span>
        </div>
        <h3 className="text-sm font-bold text-stone-800 leading-snug mb-2 group-hover:text-stone-500 transition-colors">
          {item.headline}
        </h3>
        <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">{item.summary}</p>
        <p className="text-[10px] text-stone-400 mt-3">{item.readMins} min read</p>
      </div>
    </article>
  );
}

// ─── Featured News ────────────────────────────────────────────────────────────
export function FeaturedNewsCard({ item, sport }: { item: NewsItem; sport: SportKey }) {
  const meta = SPORT_META[sport];
  return (
    <article className="rounded-2xl overflow-hidden cursor-pointer group" style={{ background: meta.accent }}>
      <div className="p-6">
        <span
          className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded mb-3 inline-block"
          style={{ background: "rgba(255,255,255,0.15)", color: meta.accentText }}
        >
          {item.category}
        </span>
        <h2
          className="text-lg font-black leading-snug mb-2 group-hover:opacity-80 transition-opacity"
          style={{ color: meta.accentText }}
        >
          {item.headline}
        </h2>
        <p className="text-sm leading-relaxed opacity-70" style={{ color: meta.accentText }}>
          {item.summary}
        </p>
        <div className="mt-4 flex items-center gap-2">
          <span className="text-[11px] font-mono opacity-50" style={{ color: meta.accentText }}>{item.time}</span>
          <span className="opacity-30" style={{ color: meta.accentText }}>·</span>
          <span className="text-[11px] font-mono opacity-50" style={{ color: meta.accentText }}>{item.readMins} min read</span>
        </div>
      </div>
    </article>
  );
}

// ─── Standings Table ──────────────────────────────────────────────────────────
export function StandingsTable({ rows, sport }: { rows: StandingRow[]; sport: SportKey }) {
  const meta = SPORT_META[sport];
  const formColor = (f: "W" | "D" | "L") =>
    f === "W" ? "#16a34a" : f === "D" ? "#ca8a04" : "#e11d48";

  return (
    <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-stone-50">
        <h3 className="text-sm font-black tracking-tight text-stone-800">Standings</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-stone-50">
              {["#", "Team", "P", "W", "D", "L", "Pts", "Form"].map((h) => (
                <th key={h} className="px-4 py-2.5 text-left font-semibold text-stone-400 uppercase tracking-widest text-[10px]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.pos} className={`border-b border-stone-50 last:border-0 ${i === 0 ? "bg-stone-50/50" : ""}`}>
                <td className="px-4 py-3 font-bold text-stone-400">{row.pos}</td>
                <td className="px-4 py-3 font-semibold text-stone-800">{row.team}</td>
                <td className="px-4 py-3 text-stone-500 tabular-nums">{row.played}</td>
                <td className="px-4 py-3 text-stone-500 tabular-nums">{row.won}</td>
                <td className="px-4 py-3 text-stone-500 tabular-nums">{row.drawn}</td>
                <td className="px-4 py-3 text-stone-500 tabular-nums">{row.lost}</td>
                <td className="px-4 py-3 font-black tabular-nums" style={{ color: meta.accent }}>{row.pts}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {row.form.map((f, j) => (
                      <span
                        key={j}
                        className="w-5 h-5 rounded-sm text-[10px] font-bold text-white flex items-center justify-center"
                        style={{ background: formColor(f) }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Fixtures ─────────────────────────────────────────────────────────────────
export function FixturesList({ fixtures, sport }: { fixtures: Fixture[]; sport: SportKey }) {
  const meta = SPORT_META[sport];
  const filtered = fixtures.filter((f) => f.sport === sport);

  return (
    <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-stone-50">
        <h3 className="text-sm font-black tracking-tight text-stone-800">Upcoming Fixtures</h3>
      </div>
      <div className="divide-y divide-stone-50">
        {filtered.map((f) => (
          <div key={f.id} className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-stone-50/60 transition-colors">
            <div className="shrink-0 text-center min-w-[60px]">
              <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider">{f.date}</p>
              <p className="text-xs font-mono font-bold" style={{ color: meta.accent }}>{f.time}</p>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-stone-800">{f.homeTeam} <span className="text-stone-400 font-normal">vs</span> {f.awayTeam}</p>
              <p className="text-[11px] text-stone-400">{f.competition} · {f.venue}</p>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="px-5 py-4 text-sm text-stone-400">No upcoming fixtures.</p>
        )}
      </div>
    </div>
  );
}

// ─── Stats ────────────────────────────────────────────────────────────────────
export function StatsMock({ sport }: { sport: SportKey }) {
  const meta = SPORT_META[sport];
  const stats =
    sport === "rugby" ? [
      { label: "Top Try Scorer",    name: "James Lowe",      val: "12 tries" },
      { label: "Top Points Scorer", name: "Ross Byrne",      val: "187 pts" },
      { label: "Most Tackles",      name: "Peter O'Mahony",  val: "143" },
    ] : sport === "football" ? [
      { label: "Top Scorer",   name: "Erling Haaland",  val: "26 goals" },
      { label: "Most Assists", name: "K. De Bruyne",    val: "18 assists" },
      { label: "Best xG",      name: "Bukayo Saka",     val: "xG 19.2" },
    ] : sport === "cricket" ? [
      { label: "Most Runs",        name: "Rohit Sharma", val: "742 runs" },
      { label: "Most Wickets",     name: "Jofra Archer", val: "23 wkts" },
      { label: "Best Strike Rate", name: "Tim David",    val: "SR 178.4" },
    ] : [
      { label: "Championship Leader", name: "M. Verstappen", val: "136 pts" },
      { label: "Most Fastest Laps",   name: "L. Norris",     val: "4 laps" },
      { label: "Best Qualifying",     name: "C. Leclerc",    val: "3 poles" },
    ];

  return (
    <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-stone-50">
        <h3 className="text-sm font-black tracking-tight text-stone-800">Season Leaders</h3>
      </div>
      <div className="divide-y divide-stone-50">
        {stats.map((s, i) => (
          <div key={i} className="px-5 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-stone-400 uppercase tracking-widest mb-0.5">{s.label}</p>
              <p className="text-sm font-bold text-stone-800">{s.name}</p>
            </div>
            <span className="text-sm font-black tabular-nums" style={{ color: meta.accent }}>{s.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}