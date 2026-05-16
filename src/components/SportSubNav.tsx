"use client";
import { SportKey, SPORT_META } from "@/lib/data";

export type SportTab = "scores" | "news" | "fixtures" | "stats" | "standings";

const TABS: { key: SportTab; label: string }[] = [
  { key: "scores",    label: "Live Scores" },
  { key: "fixtures",  label: "Fixtures" },
  { key: "news",      label: "News" },
  { key: "standings", label: "Standings" },
  { key: "stats",     label: "Stats" },
];

export default function SportSubNav({
  sport,
  active,
  onChange,
}: {
  sport: SportKey;
  active: SportTab;
  onChange: (t: SportTab) => void;
}) {
  const meta = SPORT_META[sport];

  return (
    <div style={{ background: meta.navBg }} className="border-b border-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 py-3 border-b border-white/10">
          <span className="text-xl leading-none">{meta.icon}</span>
          <h1 className="text-base font-black tracking-tight leading-none" style={{ color: meta.accentText }}>
            {meta.label}
          </h1>
        </div>
        <div className="flex overflow-x-auto no-scrollbar -mb-px">
          {TABS.map((tab) => {
            const isActive = tab.key === active;
            return (
              <button
                key={tab.key}
                onClick={() => onChange(tab.key)}
                className="shrink-0 px-4 sm:px-5 py-3 text-sm font-semibold tracking-wide border-b-2 transition-colors whitespace-nowrap"
                style={{
                  color: isActive ? meta.secondary : `${meta.accentText}99`,
                  borderBottomColor: isActive ? meta.secondary : "transparent",
                  background: "transparent",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}