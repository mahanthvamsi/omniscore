"use client";
import { useState, useEffect } from "react";
import { Radio, Play, Pause, Square, ChevronUp, ChevronDown, Volume2 } from "lucide-react";
import { useRadio, RadioStatus } from "@/hooks/useRadio";
import { SPORT_META } from "@/lib/data";
import { MATCHES } from "@/lib/data";

// ─── Status dot ───────────────────────────────────────────────────────────────
function StatusDot({ status }: { status: RadioStatus }) {
  if (status === "playing") {
    return (
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-60" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
      </span>
    );
  }
  if (status === "paused") {
    return <span className="w-2 h-2 rounded-full bg-amber-400" />;
  }
  return <span className="w-2 h-2 rounded-full bg-[#555]" />;
}

// ─── Waveform animation ───────────────────────────────────────────────────────
function Waveform() {
  return (
    <div className="flex items-end gap-[2px] h-4">
      {[3, 5, 7, 4, 6, 8, 3, 5].map((h, i) => (
        <div
          key={i}
          className="w-[2px] bg-rose-500 rounded-full"
          style={{
            height: `${h * 1.5}px`,
            animation: `wave 0.8s ease-in-out ${i * 0.1}s infinite alternate`,
          }}
        />
      ))}
      <style>{`
        @keyframes wave {
          from { transform: scaleY(0.4); opacity: 0.5; }
          to   { transform: scaleY(1);   opacity: 1; }
        }
      `}</style>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function RadioPlayer() {
  const [expanded, setExpanded] = useState(false);
  const [liveMatches] = useState(MATCHES);

  const { status, currentMatch, transcript, play, pause, resume, stop, jumpToMatch } =
    useRadio({ matches: liveMatches });

  const isPlaying = status === "playing";
  const isPaused  = status === "paused";
  const isActive  = isPlaying || isPaused;

  const livePool = liveMatches.filter((m) => m.status === "live");

  // Listen for jump events fired from MatchCard 🔊 buttons
  useEffect(() => {
    const handler = (e: Event) => {
      const matchId = (e as CustomEvent<{ matchId: string }>).detail.matchId;
      jumpToMatch(matchId);
      setExpanded(true);
    };
    window.addEventListener("omniscore:radio:jump", handler);
    return () => window.removeEventListener("omniscore:radio:jump", handler);
  }, [jumpToMatch]);

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 transition-all duration-300"
      style={{ background: "#111", borderTop: "1px solid #2a2a2a" }}
    >
      {/* ── Expanded panel ── */}
      {expanded && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 border-b border-[#2a2a2a]">
          {/* Transcript */}
          {transcript && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333]">
              <p className="text-[10px] uppercase tracking-widest text-[#555] mb-1.5">
                Live Commentary
              </p>
              <p className="text-sm text-[#ccc] leading-relaxed font-mono">
                &ldquo;{transcript}&rdquo;
              </p>
            </div>
          )}

          {/* Match selector */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-[#555] mb-2">
              {livePool.length > 0 ? "Jump to match" : "No live matches — upcoming"}
            </p>
            <div className="flex flex-wrap gap-2">
              {(livePool.length > 0 ? livePool : liveMatches.filter((m) => m.status === "upcoming").slice(0, 4)).map((m) => {
                const meta = SPORT_META[m.sport];
                const isCurrent = currentMatch?.id === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => jumpToMatch(m.id)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{
                      background: isCurrent ? meta.accent : "#1a1a1a",
                      color: isCurrent ? meta.accentText : "#aaa",
                      border: `1px solid ${isCurrent ? meta.accent : "#333"}`,
                    }}
                  >
                    <span>{meta.icon}</span>
                    <span>{m.homeTeam} vs {m.awayTeam}</span>
                    {isCurrent && isPlaying && <Waveform />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Azure note */}
          <p className="mt-3 text-[10px] text-[#444]">
            Using browser Web Speech API · Set <code className="text-[#666]">AZURE_SPEECH_KEY</code> + <code className="text-[#666]">AZURE_SPEECH_REGION</code> env vars for Azure Neural TTS
          </p>
        </div>
      )}

      {/* ── Main bar ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
        {/* Icon + label */}
        <div className="flex items-center gap-2 shrink-0">
          <Radio className="w-4 h-4 text-[#666]" />
          <span className="text-xs font-bold text-[#666] hidden sm:inline tracking-wide">
            RADIO
          </span>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <StatusDot status={status} />
          {isPlaying && currentMatch ? (
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[10px] text-[#555] shrink-0">
                {SPORT_META[currentMatch.sport].icon}
              </span>
              <p className="text-xs text-[#aaa] truncate">
                <span className="font-semibold text-white">
                  {currentMatch.homeTeam} {currentMatch.homeScore} – {currentMatch.awayScore} {currentMatch.awayTeam}
                </span>
                <span className="text-[#555] ml-1.5">{currentMatch.competition}</span>
              </p>
              <Waveform />
            </div>
          ) : isPaused ? (
            <p className="text-xs text-[#555]">Paused — tap play to continue</p>
          ) : (
            <p className="text-xs text-[#555]">
              {livePool.length > 0
                ? `${livePool.length} live match${livePool.length !== 1 ? "es" : ""} available`
                : "Tap play for upcoming match previews"}
            </p>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Play / Pause / Resume */}
          {!isActive ? (
            <button
              onClick={() => play()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition-colors"
            >
              <Play className="w-3 h-3 fill-white" />
              <span className="hidden sm:inline">Start Radio</span>
            </button>
          ) : isPlaying ? (
            <button
              onClick={pause}
              className="w-8 h-8 rounded-lg bg-[#2a2a2a] hover:bg-[#333] flex items-center justify-center transition-colors"
              title="Pause"
            >
              <Pause className="w-3.5 h-3.5 text-white" />
            </button>
          ) : (
            <button
              onClick={resume}
              className="w-8 h-8 rounded-lg bg-rose-600 hover:bg-rose-500 flex items-center justify-center transition-colors"
              title="Resume"
            >
              <Play className="w-3.5 h-3.5 text-white fill-white" />
            </button>
          )}

          {/* Stop */}
          {isActive && (
            <button
              onClick={stop}
              className="w-8 h-8 rounded-lg bg-[#2a2a2a] hover:bg-[#333] flex items-center justify-center transition-colors"
              title="Stop"
            >
              <Square className="w-3 h-3 text-[#aaa]" />
            </button>
          )}

          {/* Volume icon (decorative — browser handles volume) */}
          <Volume2 className="w-4 h-4 text-[#444] mx-1 hidden sm:block" />

          {/* Expand toggle */}
          <button
            onClick={() => setExpanded((e) => !e)}
            className="w-8 h-8 rounded-lg bg-[#1a1a1a] hover:bg-[#2a2a2a] flex items-center justify-center transition-colors"
            title={expanded ? "Collapse" : "Expand"}
          >
            {expanded
              ? <ChevronDown className="w-4 h-4 text-[#666]" />
              : <ChevronUp className="w-4 h-4 text-[#666]" />
            }
          </button>
        </div>
      </div>
    </div>
  );
}