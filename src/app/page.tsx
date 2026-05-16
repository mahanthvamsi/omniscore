"use client";

import { useState, useEffect, useRef } from "react";
import {
  Radio,
  Zap,
  TrendingUp,
  Activity,
  Target,
  Shield,
  Bot,
  Send,
  ChevronRight,
  BarChart2,
  Cpu,
  Globe,
  Clock,
  Users,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface ChatMessage {
  role: "user" | "ai";
  text: string;
  time: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const INITIAL_RUGBY = {
  home: "Leinster",
  away: "Munster",
  competition: "URC · Round 18",
  homeScore: 17,
  awayScore: 14,
  minute: 58,
  homeTerr: 62,
  awayTerr: 38,
  tryProb: 73,
  possession: { home: 55, away: 45 },
  phase: "Leinster attacking 22m",
};

const INITIAL_FOOTBALL = {
  home: "Arsenal",
  away: "Man City",
  competition: "Premier League · GW37",
  homeScore: 2,
  awayScore: 1,
  minute: 67,
  homeXg: 2.41,
  awayXg: 0.89,
  possession: { home: 48, away: 52 },
  shotHome: 9,
  shotAway: 5,
  shotOnHome: 4,
  shotOnAway: 2,
};

const INITIAL_CRICKET = {
  batting: "Ireland",
  bowling: "England",
  competition: "T20I · 2nd Match",
  runs: 94,
  wickets: 3,
  overs: "12.3",
  target: 163,
  rrr: 8.37,
  crr: 7.51,
  partnership: 44,
  lastWicket: "Tector b Archer 22",
  winProb: 38,
};

const INITIAL_CHAT: ChatMessage[] = [
  {
    role: "user",
    text: "What is the required run-rate for Ireland to win?",
    time: "68:12",
  },
  {
    role: "ai",
    text: "Ireland need **68 more runs** from **45 balls** — a required run rate of **9.07**. Their current RRR stands at 8.37, so they're slightly behind the curve.\n\nKey insight: In T20Is since 2022, Ireland's average powerplay-phase acceleration is +1.4 RPO when chasing, which gives them a **38% win probability** — but Lorcan Tucker (on 31*) has a strike rate of 148 in the last 5 overs historically. This is very much alive.",
    time: "68:13",
  },
  {
    role: "user",
    text: "Who should Ireland target in the final 5 overs?",
    time: "68:14",
  },
  {
    role: "ai",
    text: "Rehan Ahmed comes into the attack in ov 16 — Ireland bat well vs leg-spin (economy 9.2 vs leggies in T20Is). Recommend targeting him early. Avoid Archer overs 17–20 unless you have a set batter.",
    time: "68:15",
  },
];

// ─── Utility ─────────────────────────────────────────────────────────────────

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}
function fmtXg(n: number) {
  return n.toFixed(2);
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function LivePulse() {
  return (
    <span className="flex items-center gap-1.5">
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
      </span>
      <span className="text-red-400 font-bold text-xs tracking-widest">LIVE</span>
    </span>
  );
}

function GlassCard({
  children,
  className = "",
  accent = "blue",
}: {
  children: React.ReactNode;
  className?: string;
  accent?: "blue" | "emerald" | "amber";
}) {
  const borderMap = {
    blue: "border-blue-500/30 hover:border-blue-400/60",
    emerald: "border-emerald-500/30 hover:border-emerald-400/60",
    amber: "border-amber-500/30 hover:border-amber-400/60",
  };
  return (
    <div
      className={`
        relative rounded-2xl border bg-slate-900/70 backdrop-blur-md
        transition-all duration-300 shadow-xl overflow-hidden
        ${borderMap[accent]} ${className}
      `}
    >
      {/* top accent line */}
      <div
        className={`absolute top-0 left-0 right-0 h-px opacity-60 ${
          accent === "blue"
            ? "bg-gradient-to-r from-transparent via-blue-400 to-transparent"
            : accent === "emerald"
            ? "bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
            : "bg-gradient-to-r from-transparent via-amber-400 to-transparent"
        }`}
      />
      {children}
    </div>
  );
}

function ScoreBlock({
  home,
  away,
  homeScore,
  awayScore,
  scoreLabel,
  accentColor,
}: {
  home: string;
  away: string;
  homeScore: string | number;
  awayScore: string | number;
  scoreLabel?: string;
  accentColor: string;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex-1 text-center">
        <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">{home}</p>
        <p className={`text-4xl font-black tabular-nums ${accentColor}`}>{homeScore}</p>
      </div>
      <div className="px-4 text-center">
        {scoreLabel && <p className="text-xs text-slate-500 mb-1">{scoreLabel}</p>}
        <p className="text-slate-600 text-xl font-bold">—</p>
      </div>
      <div className="flex-1 text-center">
        <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">{away}</p>
        <p className="text-4xl font-black tabular-nums text-slate-200">{awayScore}</p>
      </div>
    </div>
  );
}

function StatBar({
  label,
  left,
  right,
  leftPct,
  color = "bg-blue-500",
}: {
  label: string;
  left: string | number;
  right: string | number;
  leftPct: number;
  color?: string;
}) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-slate-400">
        <span className="font-semibold text-slate-200">{left}</span>
        <span className="text-slate-500 uppercase tracking-widest text-[10px]">{label}</span>
        <span className="font-semibold text-slate-200">{right}</span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${leftPct}%` }}
        />
      </div>
    </div>
  );
}

function AiMeter({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  const circumference = 2 * Math.PI * 28;
  const offset = circumference - (value / 100) * circumference;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-16 h-16">
        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="28" fill="none" strokeWidth="5" stroke="#1e293b" />
          <circle
            cx="32"
            cy="32"
            r="28"
            fill="none"
            strokeWidth="5"
            stroke={color}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-black text-white">{value}%</span>
        </div>
      </div>
      <p className="text-[10px] text-slate-400 text-center leading-tight">{label}</p>
    </div>
  );
}

function MatchHeader({
  competition,
  minute,
  sport,
  accentColor,
}: {
  competition: string;
  minute?: number;
  sport: string;
  accentColor: string;
}) {
  return (
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2">
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${accentColor}`}>
          {sport}
        </span>
        <span className="text-xs text-slate-500">{competition}</span>
      </div>
      <div className="flex items-center gap-2">
        <LivePulse />
        {minute !== undefined && (
          <span className="text-xs font-mono text-slate-400">{minute}&apos;</span>
        )}
      </div>
    </div>
  );
}

// ─── Match Cards ─────────────────────────────────────────────────────────────

function RugbyCard({ data }: { data: typeof INITIAL_RUGBY }) {
  return (
    <GlassCard accent="blue" className="p-5">
      <MatchHeader
        competition={data.competition}
        minute={data.minute}
        sport="RUGBY"
        accentColor="text-blue-400 border-blue-500/40 bg-blue-500/10"
      />

      <ScoreBlock
        home={data.home}
        away={data.away}
        homeScore={data.homeScore}
        awayScore={data.awayScore}
        accentColor="text-blue-400"
      />

      <div className="space-y-3 mt-3 border-t border-slate-800 pt-3">
        <StatBar
          label="Territory"
          left={`${data.homeTerr}%`}
          right={`${data.awayTerr}%`}
          leftPct={data.homeTerr}
          color="bg-blue-500"
        />
        <StatBar
          label="Possession"
          left={`${data.possession.home}%`}
          right={`${data.possession.away}%`}
          leftPct={data.possession.home}
          color="bg-blue-400"
        />
      </div>

      <div className="mt-4 flex items-center justify-between bg-slate-800/50 rounded-xl px-4 py-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-semibold text-slate-300">AI Try Probability</span>
        </div>
        <AiMeter label="Try Next 5'" value={data.tryProb} color="#3b82f6" />
      </div>

      <div className="mt-3 px-1">
        <p className="text-[10px] text-slate-500 flex items-center gap-1">
          <Activity className="w-3 h-3" />
          {data.phase}
        </p>
      </div>
    </GlassCard>
  );
}

function FootballCard({ data }: { data: typeof INITIAL_FOOTBALL }) {
  return (
    <GlassCard accent="emerald" className="p-5">
      <MatchHeader
        competition={data.competition}
        minute={data.minute}
        sport="FOOTBALL"
        accentColor="text-emerald-400 border-emerald-500/40 bg-emerald-500/10"
      />

      <ScoreBlock
        home={data.home}
        away={data.away}
        homeScore={data.homeScore}
        awayScore={data.awayScore}
        accentColor="text-emerald-400"
      />

      <div className="space-y-3 mt-3 border-t border-slate-800 pt-3">
        <StatBar
          label="xG (Expected Goals)"
          left={fmtXg(data.homeXg)}
          right={fmtXg(data.awayXg)}
          leftPct={(data.homeXg / (data.homeXg + data.awayXg)) * 100}
          color="bg-emerald-500"
        />
        <StatBar
          label="Possession"
          left={`${data.possession.home}%`}
          right={`${data.possession.away}%`}
          leftPct={data.possession.home}
          color="bg-emerald-400"
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { label: "Shots", home: data.shotHome, away: data.shotAway },
          { label: "On Target", home: data.shotOnHome, away: data.shotOnAway },
          { label: "xG", home: fmtXg(data.homeXg), away: fmtXg(data.awayXg) },
        ].map((s) => (
          <div key={s.label} className="bg-slate-800/50 rounded-lg p-2 text-center">
            <p className="text-[10px] text-slate-500 mb-1">{s.label}</p>
            <p className="text-xs font-bold text-emerald-300">
              {s.home} <span className="text-slate-600">–</span> {s.away}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <TrendingUp className="w-3 h-3 text-emerald-400" />
        <p className="text-[10px] text-slate-500">
          Arsenal overperforming xG by{" "}
          <span className="text-emerald-300 font-semibold">
            +{(data.homeScore - data.homeXg).toFixed(2)}
          </span>
        </p>
      </div>
    </GlassCard>
  );
}

function CricketCard({ data }: { data: typeof INITIAL_CRICKET }) {
  const ballsLeft = Math.round((20 - parseFloat(data.overs)) * 6);
  const runsNeeded = data.target - data.runs;
  return (
    <GlassCard accent="amber" className="p-5">
      <MatchHeader
        competition={data.competition}
        sport="CRICKET"
        accentColor="text-amber-400 border-amber-500/40 bg-amber-500/10"
      />

      <div className="py-3 border-b border-slate-800">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">{data.batting}</p>
            <p className="text-4xl font-black text-amber-400 tabular-nums">
              {data.runs}
              <span className="text-slate-500 text-lg font-semibold">
                /{data.wickets}
              </span>
            </p>
            <p className="text-xs text-slate-500 mt-0.5 font-mono">{data.overs} ov</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Target</p>
            <p className="text-2xl font-black text-slate-200">{data.target}</p>
            <p className="text-xs text-slate-500 mt-0.5">
              {runsNeeded} needed · {ballsLeft} balls
            </p>
          </div>
        </div>
      </div>

      <div className="mt-3 space-y-3">
        <StatBar
          label="Win Probability"
          left={`IRE ${data.winProb}%`}
          right={`ENG ${100 - data.winProb}%`}
          leftPct={data.winProb}
          color="bg-amber-500"
        />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { label: "CRR", val: data.crr, color: "text-amber-300" },
          { label: "RRR", val: data.rrr, color: "text-red-400" },
          { label: "Partnership", val: data.partnership, color: "text-slate-200" },
        ].map((s) => (
          <div key={s.label} className="bg-slate-800/50 rounded-lg p-2 text-center">
            <p className="text-[10px] text-slate-500 mb-1">{s.label}</p>
            <p className={`text-sm font-black ${s.color}`}>{s.val}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-start gap-2 bg-slate-800/40 rounded-lg px-3 py-2">
        <Target className="w-3 h-3 text-amber-400 mt-0.5 shrink-0" />
        <div>
          <p className="text-[10px] text-slate-500">Last wicket</p>
          <p className="text-[11px] text-slate-300 font-mono">{data.lastWicket}</p>
        </div>
      </div>
    </GlassCard>
  );
}

// ─── Oracle Sidebar ───────────────────────────────────────────────────────────

function OracleSidebar({
  messages,
  inputVal,
  setInputVal,
}: {
  messages: ChatMessage[];
  inputVal: string;
  setInputVal: (v: string) => void;
}) {
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <aside className="flex flex-col h-full min-h-0">
      {/* header */}
      <div className="px-4 py-4 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center">
            <Bot className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-200 leading-tight">The Oracle</p>
            <p className="text-[10px] text-blue-400 leading-tight">Azure AI Match Assistant</p>
          </div>
          <span className="ml-auto flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Online
          </span>
        </div>
        <div className="flex gap-2 mt-2 flex-wrap">
          {["GPT-4o", "Azure OpenAI", "3 matches"].map((tag) => (
            <span
              key={tag}
              className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* messages */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 min-h-0 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-700">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[90%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                msg.role === "user"
                  ? "bg-blue-600/30 border border-blue-500/40 text-blue-100 rounded-tr-sm"
                  : "bg-slate-800/80 border border-slate-700/60 text-slate-300 rounded-tl-sm"
              }`}
            >
              {msg.role === "ai" && (
                <div className="flex items-center gap-1 mb-1 opacity-60">
                  <Bot className="w-3 h-3 text-blue-400" />
                  <span className="text-[9px] text-blue-400 font-semibold">Oracle</span>
                </div>
              )}
              {/* render bold markdown roughly */}
              <p>
                {msg.text.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
                  part.startsWith("**") && part.endsWith("**") ? (
                    <strong key={j} className="text-white font-semibold">
                      {part.slice(2, -2)}
                    </strong>
                  ) : (
                    part
                  )
                )}
              </p>
              <p className={`text-[9px] mt-1 opacity-40 ${msg.role === "user" ? "text-right" : ""}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* suggested prompts */}
      <div className="px-3 py-2 border-t border-slate-800 shrink-0">
        <p className="text-[9px] text-slate-600 mb-1.5 uppercase tracking-widest">Suggested</p>
        <div className="space-y-1">
          {["Leinster try probability analysis", "Arsenal xG breakdown", "Ireland win path"].map(
            (s) => (
              <button
                key={s}
                className="w-full text-left text-[10px] text-blue-400 hover:text-blue-300 px-2 py-1 rounded-lg hover:bg-blue-500/10 transition-colors flex items-center gap-1.5"
              >
                <ChevronRight className="w-3 h-3 shrink-0" />
                {s}
              </button>
            )
          )}
        </div>
      </div>

      {/* input */}
      <div className="px-3 py-3 border-t border-slate-800 shrink-0">
        <div className="flex items-center gap-2 bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2 focus-within:border-blue-500/60 transition-colors">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Ask Oracle anything..."
            className="flex-1 bg-transparent text-xs text-slate-200 placeholder-slate-600 outline-none"
          />
          <button className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center hover:bg-blue-500 transition-colors shrink-0">
            <Send className="w-3 h-3 text-white" />
          </button>
        </div>
        <p className="text-[9px] text-slate-700 mt-1.5 text-center">
          Powered by Azure OpenAI · GPT-4o
        </p>
      </div>
    </aside>
  );
}

// ─── Top Stats Ticker ─────────────────────────────────────────────────────────

function StatsTicker() {
  const items = [
    "⚡ Leinster averaging 4.2 phases before breakdown",
    "🎯 Arsenal xG last 5 matches: 8.91 (2nd best EPL)",
    "🏏 Ireland powerplay avg T20: 44/2 in last 10",
    "📊 Munster conceded 0 tries in last 3 away games",
    "🔥 Erling Haaland — 0 shots vs Arsenal this season",
    "🤖 Oracle accuracy this round: 81.4% predictions correct",
  ];
  return (
    <div className="overflow-hidden bg-slate-950/80 border-b border-slate-800/60">
      <div className="flex gap-0 animate-[ticker_30s_linear_infinite]" style={{ width: "max-content" }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-[11px] text-slate-400 px-8 py-1.5 border-r border-slate-800/40 whitespace-nowrap">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function OmniScorePro() {
  const [audioOn, setAudioOn] = useState(false);
  const [rugby, setRugby] = useState(INITIAL_RUGBY);
  const [football, setFootball] = useState(INITIAL_FOOTBALL);
  const [cricket, setCricket] = useState(INITIAL_CRICKET);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [oracleInput, setOracleInput] = useState("");
  const [tick, setTick] = useState(0);

  // Simulate live updates every 3 s
  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => t + 1);

      setRugby((r) => ({
        ...r,
        minute: Math.min(r.minute + 1, 80),
        homeTerr: clamp(r.homeTerr + rand(-3, 4), 35, 75),
        awayTerr: 0, // computed below
        tryProb: clamp(r.tryProb + rand(-7, 8), 15, 95),
        possession: {
          home: clamp(r.possession.home + rand(-2, 2), 35, 70),
          away: 0,
        },
      }));

      setFootball((f) => ({
        ...f,
        minute: Math.min(f.minute + 1, 90),
        homeXg: Math.min(f.homeXg + Math.random() * 0.12, 4.5),
        awayXg: Math.min(f.awayXg + Math.random() * 0.08, 3.0),
        possession: {
          home: clamp(f.possession.home + rand(-2, 2), 35, 65),
          away: 0,
        },
      }));

      setCricket((c) => {
        const newRuns = c.runs + rand(0, 2);
        const newOvers = (parseFloat(c.overs) + 0.1).toFixed(1);
        const oFloat = parseFloat(newOvers);
        const ballsLeft = Math.round((20 - oFloat) * 6);
        const needed = c.target - newRuns;
        const rrr = ballsLeft > 0 ? (needed / (ballsLeft / 6)) : 0;
        const winP = clamp(c.winProb + rand(-3, 4), 5, 85);
        return {
          ...c,
          runs: newRuns,
          overs: newOvers,
          rrr: parseFloat(rrr.toFixed(2)),
          crr: parseFloat((newRuns / oFloat).toFixed(2)),
          winProb: winP,
        };
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  // Fix derived fields
  const liveRugby = {
    ...rugby,
    awayTerr: 100 - rugby.homeTerr,
    possession: { home: rugby.possession.home, away: 100 - rugby.possession.home },
  };
  const liveFootball = {
    ...football,
    possession: { home: football.possession.home, away: 100 - football.possession.home },
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* ── Ticker CSS ── */}
      <style>{`
        @keyframes ticker { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 2px; }
      `}</style>

      {/* ── Grid background ── */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.5) 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* glow */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-blue-600/10 blur-[100px] rounded-full" />

      {/* ── NAVBAR ── */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-3 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/40">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-base font-black tracking-tight text-white">OmniScore</span>
            <span className="text-base font-black tracking-tight text-blue-400"> Pro</span>
            <span className="ml-2 text-[9px] text-slate-600 font-mono align-middle">v2.4.1</span>
          </div>
        </div>

        {/* Centre meta */}
        <div className="hidden md:flex items-center gap-6">
          {[
            { icon: Globe, label: "3 Matches", sub: "Active" },
            { icon: BarChart2, label: "Oracle AI", sub: "Azure GPT-4o" },
            { icon: Shield, label: "Data Feed", sub: "Real-Time" },
            { icon: Clock, label: `Tick ${tick}`, sub: "3s interval" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5 text-left">
              <item.icon className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <div>
                <p className="text-[11px] font-semibold text-slate-200 leading-tight">{item.label}</p>
                <p className="text-[9px] text-slate-600 leading-tight">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-4">
          <LivePulse />
          {/* Audio toggle */}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <Radio className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-slate-400 hidden sm:inline">Audio Narrative:</span>
            <span className={`text-xs font-bold ${audioOn ? "text-blue-400" : "text-slate-500"}`}>
              {audioOn ? "On" : "Off"}
            </span>
            <button
              onClick={() => setAudioOn((a) => !a)}
              className={`relative w-10 h-5 rounded-full transition-colors duration-300 border ${
                audioOn
                  ? "bg-blue-600/40 border-blue-500"
                  : "bg-slate-800 border-slate-700"
              }`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300 shadow ${
                  audioOn ? "left-5 bg-blue-400" : "left-0.5 bg-slate-500"
                }`}
              />
            </button>
          </label>
          {/* avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-xs font-bold text-white border border-blue-500/40">
            <Users className="w-4 h-4" />
          </div>
        </div>
      </nav>

      {/* ── Ticker ── */}
      <StatsTicker />

      {/* ── MAIN LAYOUT ── */}
      <div className="flex flex-1 min-h-0 overflow-hidden relative z-10">
        {/* Match Feed */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="mb-4 flex items-center gap-3">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">
              Live Command Feed
            </h2>
            <div className="flex-1 h-px bg-slate-800" />
            <span className="text-xs text-slate-600 font-mono">{new Date().toUTCString().slice(0, 25)}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <RugbyCard data={liveRugby} />
            <FootballCard data={liveFootball} />
            <CricketCard data={cricket} />
          </div>

          {/* Bottom stats bar */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "AI Predictions Made", val: "1,284", delta: "+12 today", color: "text-blue-400" },
              { label: "Oracle Accuracy", val: "81.4%", delta: "+2.1% vs last wk", color: "text-emerald-400" },
              { label: "Live Data Points", val: "48.2K", delta: "per minute", color: "text-amber-400" },
              { label: "Latency", val: "42ms", delta: "Azure CDN", color: "text-purple-400" },
            ].map((s) => (
              <div key={s.label} className="bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">{s.label}</p>
                <p className={`text-2xl font-black ${s.color} tabular-nums`}>{s.val}</p>
                <p className="text-[10px] text-slate-600 mt-0.5">{s.delta}</p>
              </div>
            ))}
          </div>

          {/* Microsoft badge */}
          <div className="mt-4 flex items-center gap-2 justify-center opacity-30">
            <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
              <div className="bg-red-500 rounded-sm" />
              <div className="bg-green-500 rounded-sm" />
              <div className="bg-blue-500 rounded-sm" />
              <div className="bg-yellow-500 rounded-sm" />
            </div>
            <span className="text-[10px] text-slate-500">Built on Microsoft Azure · OmniScore Pro 2025</span>
          </div>
        </main>

        {/* Oracle Sidebar */}
        <aside className="hidden xl:flex w-72 2xl:w-80 flex-col border-l border-slate-800/80 bg-slate-950/80 backdrop-blur-sm shrink-0 h-full">
          <OracleSidebar
            messages={messages}
            inputVal={oracleInput}
            setInputVal={setOracleInput}
          />
        </aside>
      </div>
    </div>
  );
}
