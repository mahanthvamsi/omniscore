export type SportKey = "rugby" | "football" | "cricket" | "f1";

export const SPORT_META: Record<SportKey, {
  label: string;
  accent: string;
  accentText: string;
  secondary: string;
  navBg: string;
  navText: string;
  icon: string;
}> = {
  rugby: {
    label: "Rugby",
    accent: "#2D5016",
    accentText: "#F0E6C8",
    secondary: "#C9A84C",
    navBg: "#2D5016",
    navText: "#F0E6C8",
    icon: "🏉",
  },
  football: {
    label: "Football",
    accent: "#1A5E35",
    accentText: "#ffffff",
    secondary: "#a3e635",
    navBg: "#1A5E35",
    navText: "#ffffff",
    icon: "⚽",
  },
  cricket: {
    label: "Cricket",
    accent: "#1C2B4A",
    accentText: "#F5E6C8",
    secondary: "#C9A84C",
    navBg: "#1C2B4A",
    navText: "#F5E6C8",
    icon: "🏏",
  },
  f1: {
    label: "Formula 1",
    accent: "#15151E",
    accentText: "#ffffff",
    secondary: "#E8002D",
    navBg: "#15151E",
    navText: "#ffffff",
    icon: "🏎",
  },
};

export type MatchStatus = "live" | "upcoming" | "finished";

export interface Match {
  id: string;
  sport: SportKey;
  competition: string;
  status: MatchStatus;
  kickoff: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: string;
  awayScore: string;
  minute?: number;
  venue: string;
  extra?: string;
}

export interface NewsItem {
  id: string;
  sport: SportKey;
  headline: string;
  summary: string;
  category: string;
  time: string;
  readMins: number;
}

export interface Fixture {
  id: string;
  sport: SportKey;
  competition: string;
  date: string;
  homeTeam: string;
  awayTeam: string;
  venue: string;
  time: string;
}

export interface StandingRow {
  pos: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  pts: number;
  form: ("W" | "D" | "L")[];
}

export const MATCHES: Match[] = [
  {
    id: "r1", sport: "rugby", competition: "URC · Round 18",
    status: "live", kickoff: "Live", homeTeam: "Leinster", awayTeam: "Munster",
    homeScore: "17", awayScore: "14", minute: 58, venue: "Aviva Stadium",
    extra: "58' — Leinster attacking 22m",
  },
  {
    id: "f1m", sport: "football", competition: "Premier League · GW37",
    status: "live", kickoff: "Live", homeTeam: "Arsenal", awayTeam: "Man City",
    homeScore: "2", awayScore: "1", minute: 67, venue: "Emirates Stadium",
    extra: "xG: 2.41 – 0.89",
  },
  {
    id: "c1", sport: "cricket", competition: "T20I · 2nd Match",
    status: "live", kickoff: "Live", homeTeam: "Ireland", awayTeam: "England",
    homeScore: "94/3", awayScore: "162", venue: "Malahide",
    extra: "12.3 ov · RRR 8.37",
  },
  {
    id: "f1r", sport: "f1", competition: "Monaco Grand Prix",
    status: "live", kickoff: "Live", homeTeam: "Verstappen", awayTeam: "Leclerc",
    homeScore: "P1", awayScore: "P2", venue: "Circuit de Monaco",
    extra: "Lap 47 / 78",
  },
  {
    id: "r2", sport: "rugby", competition: "URC · Round 18",
    status: "upcoming", kickoff: "Sat 18 May · 17:30", homeTeam: "Ulster", awayTeam: "Connacht",
    homeScore: "—", awayScore: "—", venue: "Kingspan Stadium",
  },
  {
    id: "f2", sport: "football", competition: "Premier League · GW37",
    status: "upcoming", kickoff: "Sat 18 May · 15:00", homeTeam: "Liverpool", awayTeam: "Wolves",
    homeScore: "—", awayScore: "—", venue: "Anfield",
  },
  {
    id: "c2", sport: "cricket", competition: "T20I · 3rd Match",
    status: "upcoming", kickoff: "Sun 19 May · 14:00", homeTeam: "Ireland", awayTeam: "England",
    homeScore: "—", awayScore: "—", venue: "Malahide",
  },
  {
    id: "f1r2", sport: "f1", competition: "Canadian GP — Qualifying",
    status: "upcoming", kickoff: "Sat 8 Jun · 16:00", homeTeam: "Grid", awayTeam: "TBC",
    homeScore: "—", awayScore: "—", venue: "Circuit Gilles Villeneuve",
  },
  {
    id: "r3", sport: "rugby", competition: "URC · Round 17",
    status: "finished", kickoff: "Fri 10 May", homeTeam: "Munster", awayTeam: "Sharks",
    homeScore: "28", awayScore: "14", venue: "Thomond Park", extra: "FT",
  },
  {
    id: "f3", sport: "football", competition: "Premier League · GW36",
    status: "finished", kickoff: "Sun 12 May", homeTeam: "Chelsea", awayTeam: "Bournemouth",
    homeScore: "3", awayScore: "1", venue: "Stamford Bridge", extra: "FT",
  },
];

export const NEWS: NewsItem[] = [
  { id: "n1", sport: "rugby", headline: "Frawley delivers masterclass as Leinster edge Munster in thriller", summary: "Sam Frawley's 58th-minute try proved the difference as Leinster edged a pulsating derby at a sold-out Aviva Stadium.", category: "Match Report", time: "2 hours ago", readMins: 4 },
  { id: "n2", sport: "rugby", headline: "URC table: Leinster consolidate top spot with derby win", summary: "With two rounds remaining, Leinster hold a six-point cushion over second-placed Glasgow Warriors.", category: "Standings", time: "1 hour ago", readMins: 2 },
  { id: "n3", sport: "rugby", headline: "Beirne injury scare adds to Munster's mounting concerns", summary: "Tadhg Beirne was withdrawn at half-time with what appeared to be a hamstring concern.", category: "Injury Update", time: "3 hours ago", readMins: 3 },
  { id: "n4", sport: "football", headline: "Saka brace fires Arsenal to vital win over Man City", summary: "Bukayo Saka scored twice in four minutes to give Arsenal a crucial three points in the title race.", category: "Match Report", time: "1 hour ago", readMins: 5 },
  { id: "n5", sport: "football", headline: "Arteta: 'We showed character when it mattered most'", summary: "Mikel Arteta praised his side's resilience after coming from behind to beat the champions.", category: "Press Conference", time: "45 mins ago", readMins: 3 },
  { id: "n6", sport: "football", headline: "Premier League title race: What each team needs in final two games", summary: "With the season entering its final stretch, we break down every scenario.", category: "Analysis", time: "30 mins ago", readMins: 7 },
  { id: "n7", sport: "cricket", headline: "Tucker's gritty half-century keeps Ireland alive in T20 chase", summary: "Lorcan Tucker's 52 not out off 31 balls has given Ireland a fighting chance against England in Dublin.", category: "Match Report", time: "In progress", readMins: 3 },
  { id: "n8", sport: "cricket", headline: "Archer returns to England T20 squad after injury lay-off", summary: "Jofra Archer has been named in the England side — his first appearance since February.", category: "Selection", time: "Yesterday", readMins: 2 },
  { id: "n9", sport: "cricket", headline: "Ireland's rise: How they became genuine T20 contenders", summary: "A look at the infrastructure, coaching changes and key players behind Ireland's rapid development.", category: "Feature", time: "2 days ago", readMins: 8 },
  { id: "n10", sport: "f1", headline: "Verstappen leads Monaco on lap 47 — Leclerc applying pressure", summary: "Max Verstappen holds a 2.1-second lead at the front of the Monaco Grand Prix.", category: "Race Update", time: "Live", readMins: 2 },
  { id: "n11", sport: "f1", headline: "Hamilton: 'Ferrari pace was a surprise to us this weekend'", summary: "Lewis Hamilton admitted Ferrari's one-lap performance in Monaco qualifying caught Mercedes off guard.", category: "Press Conference", time: "Yesterday", readMins: 3 },
  { id: "n12", sport: "f1", headline: "FIA confirms new track limits rule for Monaco chicane", summary: "Drivers will be penalised for exceeding track limits at the Nouvelle Chicane.", category: "Regulation", time: "2 days ago", readMins: 4 },
];

export const STANDINGS: Record<SportKey, StandingRow[]> = {
  rugby: [
    { pos: 1, team: "Leinster",  played: 16, won: 13, drawn: 0, lost: 3,  pts: 62, form: ["W","W","W","W","L"] },
    { pos: 2, team: "Glasgow",   played: 16, won: 11, drawn: 1, lost: 4,  pts: 56, form: ["W","D","W","L","W"] },
    { pos: 3, team: "Bulls",     played: 16, won: 10, drawn: 0, lost: 6,  pts: 50, form: ["W","W","L","W","W"] },
    { pos: 4, team: "Munster",   played: 16, won: 9,  drawn: 1, lost: 6,  pts: 47, form: ["L","W","W","D","L"] },
    { pos: 5, team: "Ulster",    played: 16, won: 8,  drawn: 0, lost: 8,  pts: 40, form: ["L","L","W","W","W"] },
  ],
  football: [
    { pos: 1, team: "Arsenal",   played: 36, won: 25, drawn: 5, lost: 6,  pts: 80, form: ["W","W","D","W","W"] },
    { pos: 2, team: "Man City",  played: 36, won: 24, drawn: 5, lost: 7,  pts: 77, form: ["W","L","W","D","L"] },
    { pos: 3, team: "Liverpool", played: 36, won: 23, drawn: 6, lost: 7,  pts: 75, form: ["W","W","W","L","D"] },
    { pos: 4, team: "Chelsea",   played: 36, won: 17, drawn: 4, lost: 15, pts: 55, form: ["W","L","W","W","L"] },
    { pos: 5, team: "Newcastle", played: 36, won: 16, drawn: 5, lost: 15, pts: 53, form: ["D","W","L","W","D"] },
  ],
  cricket: [
    { pos: 1, team: "India",     played: 8, won: 7, drawn: 0, lost: 1, pts: 14, form: ["W","W","W","W","L"] },
    { pos: 2, team: "England",   played: 8, won: 6, drawn: 0, lost: 2, pts: 12, form: ["W","W","L","W","W"] },
    { pos: 3, team: "Australia", played: 8, won: 5, drawn: 0, lost: 3, pts: 10, form: ["W","L","W","W","L"] },
    { pos: 4, team: "S. Africa", played: 8, won: 4, drawn: 0, lost: 4, pts: 8,  form: ["L","W","W","L","W"] },
    { pos: 5, team: "Ireland",   played: 8, won: 3, drawn: 0, lost: 5, pts: 6,  form: ["L","W","L","W","L"] },
  ],
  f1: [
    { pos: 1, team: "Verstappen", played: 7, won: 5, drawn: 0, lost: 2, pts: 136, form: ["W","W","L","W","W"] },
    { pos: 2, team: "Leclerc",    played: 7, won: 2, drawn: 0, lost: 5, pts: 98,  form: ["L","W","W","L","L"] },
    { pos: 3, team: "Norris",     played: 7, won: 1, drawn: 0, lost: 6, pts: 87,  form: ["L","L","W","W","L"] },
    { pos: 4, team: "Hamilton",   played: 7, won: 0, drawn: 0, lost: 7, pts: 72,  form: ["L","L","L","L","W"] },
    { pos: 5, team: "Sainz",      played: 7, won: 0, drawn: 0, lost: 7, pts: 65,  form: ["L","W","L","L","L"] },
  ],
};

export const FIXTURES: Fixture[] = [
  { id: "fx1", sport: "rugby",    competition: "URC Round 18", date: "Sat 18 May", time: "17:30", homeTeam: "Ulster",    awayTeam: "Connacht",   venue: "Kingspan Stadium" },
  { id: "fx2", sport: "rugby",    competition: "URC Round 18", date: "Sat 18 May", time: "19:35", homeTeam: "Scarlets",  awayTeam: "Cardiff",    venue: "Parc y Scarlets" },
  { id: "fx3", sport: "football", competition: "PL GW37",      date: "Sat 18 May", time: "12:30", homeTeam: "Everton",   awayTeam: "Sheffield",  venue: "Goodison Park" },
  { id: "fx4", sport: "football", competition: "PL GW37",      date: "Sat 18 May", time: "15:00", homeTeam: "Liverpool", awayTeam: "Wolves",     venue: "Anfield" },
  { id: "fx5", sport: "cricket",  competition: "T20I Series",   date: "Sun 19 May", time: "14:00", homeTeam: "Ireland",   awayTeam: "England",    venue: "Malahide" },
  { id: "fx6", sport: "f1",       competition: "Canadian GP",   date: "Sun 9 Jun",  time: "19:00", homeTeam: "Grid",      awayTeam: "Full field", venue: "Circuit Gilles Villeneuve" },
  { id: "fx7", sport: "f1",       competition: "Canadian GP Q", date: "Sat 8 Jun",  time: "16:00", homeTeam: "Grid",      awayTeam: "Full field", venue: "Circuit Gilles Villeneuve" },
];