import { Match } from "./data";

// ─── Commentary phrases ───────────────────────────────────────────────────────

const RUGBY_PHRASES = [
  (m: Match) => `${m.homeTeam} lead ${m.awayTeam} ${m.homeScore} points to ${m.awayScore}, in the ${m.minute}th minute of the ${m.competition} clash at ${m.venue}.`,
  (m: Match) => `It's ${m.homeScore} to ${m.awayScore} here in the ${m.minute}th minute. ${m.homeScore > m.awayScore ? m.homeTeam : m.awayScore > m.homeScore ? m.awayTeam : "The teams are level"} ${m.homeScore === m.awayScore ? "with everything still to play for." : "holding the advantage."}`,
  (m: Match) => `We're in the ${m.minute}th minute at ${m.venue}. The score stands at ${m.homeTeam} ${m.homeScore}, ${m.awayTeam} ${m.awayScore}.`,
];

const FOOTBALL_PHRASES = [
  (m: Match) => `${m.homeTeam} lead ${m.awayTeam} ${m.homeScore} goals to ${m.awayScore} in the ${m.minute}th minute of this ${m.competition} fixture at ${m.venue}.`,
  (m: Match) => `Minute ${m.minute} at ${m.venue}. The scoreline reads ${m.homeTeam} ${m.homeScore}, ${m.awayTeam} ${m.awayScore}. ${m.extra ? `Expected goals so far: ${m.extra.replace("xG: ", "").replace("–", "to")}.` : ""}`,
  (m: Match) => `It's ${m.homeScore} to ${m.awayScore} here. ${Number(m.homeScore) > Number(m.awayScore) ? m.homeTeam : Number(m.awayScore) > Number(m.homeScore) ? m.awayTeam : "Neither side"} ${Number(m.homeScore) === Number(m.awayScore) ? "can find a breakthrough" : "are in front"} with ${90 - (m.minute ?? 0)} minutes remaining.`,
];

const CRICKET_PHRASES = [
  (m: Match) => `${m.homeTeam} are currently on ${m.homeScore} in their chase of ${m.awayScore} set by ${m.awayTeam}. ${m.extra ? m.extra.replace("·", ".") + "." : ""}`,
  (m: Match) => `The run chase continues at ${m.venue}. ${m.homeTeam} need ${Math.max(0, parseInt(m.awayScore) - parseInt(m.homeScore))} more runs to win. ${m.extra ?? ""}`,
  (m: Match) => `${m.homeTeam} versus ${m.awayTeam} in this ${m.competition}. The batting side on ${m.homeScore}, target ${m.awayScore}. ${m.extra ?? ""}`,
];

const F1_PHRASES = [
  (m: Match) => `At the ${m.venue}, ${m.homeTeam} leads in position one, with ${m.awayTeam} in second place. ${m.extra ?? ""}`,
  (m: Match) => `${m.extra ? m.extra + "." : ""} ${m.homeTeam} continues to lead the ${m.competition} at ${m.venue}.`,
  (m: Match) => `We are live from ${m.venue}. Current race leader is ${m.homeTeam}, ahead of ${m.awayTeam} in second. ${m.extra ?? ""}`,
];

const UPCOMING_PHRASE = (m: Match) =>
  `Coming up: ${m.homeTeam} versus ${m.awayTeam} in the ${m.competition}, at ${m.venue}. Kickoff at ${m.kickoff}.`;

const FINISHED_PHRASE = (m: Match) =>
  `Full time in the ${m.competition}. ${m.homeTeam} ${m.homeScore}, ${m.awayTeam} ${m.awayScore} at ${m.venue}.`;

// ─── Intro / transition phrases ───────────────────────────────────────────────

export const RADIO_INTRO =
  "Welcome to OmniScore Pro Radio. I'll be keeping you updated across all live matches. Sit back and enjoy the action.";

export const RADIO_TRANSITION = (from: string, to: string) =>
  `That's the latest from the ${from} match. Now let's cross over to ${to}.`;

export const RADIO_NO_LIVE =
  "There are no live matches at the moment. Here's what's coming up next.";

export const RADIO_PAUSE =
  "OmniScore Pro Radio is paused. Tap play to continue.";

// ─── Main commentary builder ──────────────────────────────────────────────────

let phraseIndex = 0;

export function buildCommentary(match: Match): string {
  if (match.status === "upcoming") return UPCOMING_PHRASE(match);
  if (match.status === "finished") return FINISHED_PHRASE(match);

  phraseIndex = (phraseIndex + 1) % 3;

  switch (match.sport) {
    case "rugby":    return RUGBY_PHRASES[phraseIndex](match);
    case "football": return FOOTBALL_PHRASES[phraseIndex](match);
    case "cricket":  return CRICKET_PHRASES[phraseIndex](match);
    case "f1":       return F1_PHRASES[phraseIndex](match);
    default:         return `${match.homeTeam} ${match.homeScore}, ${match.awayTeam} ${match.awayScore}.`;
  }
}

export function buildMatchSummary(match: Match): string {
  if (match.status === "upcoming") return UPCOMING_PHRASE(match);
  if (match.status === "finished") return FINISHED_PHRASE(match);

  const intro = `Now covering the ${match.competition} at ${match.venue}. `;
  return intro + buildCommentary(match);
}