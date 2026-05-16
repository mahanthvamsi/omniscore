"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { Match } from "@/lib/data";
import {
  buildMatchSummary,
  buildCommentary,
  RADIO_INTRO,
  RADIO_TRANSITION,
  RADIO_NO_LIVE,
} from "@/lib/commentary";

export type RadioStatus = "idle" | "playing" | "paused" | "loading";

interface UseRadioOptions {
  matches: Match[];
  azureKey?: string;
  azureRegion?: string;
}

// ─── Azure TTS via REST ───────────────────────────────────────────────────────
async function speakAzure(
  text: string,
  key: string,
  region: string,
  audioRef: React.MutableRefObject<HTMLAudioElement | null>
): Promise<void> {
  const ssml = `
    <speak version='1.0' xml:lang='en-GB'>
      <voice name='en-GB-RyanNeural'>
        <prosody rate='0%' pitch='0%'>${text}</prosody>
      </voice>
    </speak>`;

  const res = await fetch(
    `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`,
    {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-16khz-128kbitrate-mono-mp3",
      },
      body: ssml,
    }
  );

  if (!res.ok) throw new Error("Azure TTS failed");

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);

  return new Promise((resolve, reject) => {
    const audio = new Audio(url);
    audioRef.current = audio;
    audio.onended = () => { URL.revokeObjectURL(url); resolve(); };
    audio.onerror = () => { URL.revokeObjectURL(url); reject(); };
    audio.play().catch(reject);
  });
}

// ─── Web Speech fallback ──────────────────────────────────────────────────────
function speakWeb(
  text: string,
  utteranceRef: React.MutableRefObject<SpeechSynthesisUtterance | null>
): Promise<void> {
  return new Promise((resolve) => {
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "en-GB";
    utt.rate = 0.95;
    utt.pitch = 1;

    // Prefer a natural-sounding voice
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(
      (v) =>
        v.lang.startsWith("en") &&
        (v.name.includes("Daniel") ||
          v.name.includes("Karen") ||
          v.name.includes("Google UK") ||
          v.name.includes("Microsoft Ryan"))
    );
    if (preferred) utt.voice = preferred;

    utt.onend = () => resolve();
    utt.onerror = () => resolve(); // resolve anyway so cycling continues
    utteranceRef.current = utt;
    window.speechSynthesis.speak(utt);
  });
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useRadio({ matches, azureKey, azureRegion }: UseRadioOptions) {
  const [status, setStatus] = useState<RadioStatus>("idle");
  const [currentMatchId, setCurrentMatchId] = useState<string | null>(null);
  const [transcript, setTranscript] = useState("");

  const playingRef = useRef(false);
  const pausedRef = useRef(false);
  const matchIndexRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const matchesRef = useRef(matches);
  const introSpokenRef = useRef(false);

  // Keep matches ref fresh
  useEffect(() => { matchesRef.current = matches; }, [matches]);

  const stopAll = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== "undefined") {
      window.speechSynthesis?.cancel();
    }
  }, []);

  const speak = useCallback(async (text: string): Promise<void> => {
    if (!playingRef.current) return;
    setTranscript(text);

    if (azureKey && azureRegion) {
      try {
        await speakAzure(text, azureKey, azureRegion, audioRef);
        return;
      } catch {
        // fall through to Web Speech
      }
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      await speakWeb(text, utteranceRef);
    }
  }, [azureKey, azureRegion]);

  const radioLoop = useCallback(async () => {
    const liveMatches = matchesRef.current.filter((m) => m.status === "live");
    const pool = liveMatches.length > 0
      ? liveMatches
      : matchesRef.current.filter((m) => m.status === "upcoming").slice(0, 3);

    if (pool.length === 0) {
      await speak(RADIO_NO_LIVE);
      return;
    }

    // Speak intro once
    if (!introSpokenRef.current) {
      introSpokenRef.current = true;
      await speak(RADIO_INTRO);
      if (!playingRef.current) return;
      await new Promise((r) => setTimeout(r, 600));
    }

    // Cycle through matches continuously
    while (playingRef.current) {
      const idx = matchIndexRef.current % pool.length;
      const match = pool[idx];

      if (!match) break;

      setCurrentMatchId(match.id);

      // Transition phrase if not first
      if (idx > 0 || matchIndexRef.current > 0) {
        const prevMatch = pool[(idx - 1 + pool.length) % pool.length];
        const transition = RADIO_TRANSITION(
          prevMatch.competition,
          match.competition
        );
        await speak(transition);
        if (!playingRef.current) break;
        await new Promise((r) => setTimeout(r, 400));
      }

      // Main commentary
      const summary = buildMatchSummary(match);
      await speak(summary);
      if (!playingRef.current) break;

      // Pause between matches
      await new Promise((r) => setTimeout(r, 1200));
      if (!playingRef.current) break;

      // Extra detail commentary
      const detail = buildCommentary(match);
      if (detail !== summary) {
        await speak(detail);
        if (!playingRef.current) break;
        await new Promise((r) => setTimeout(r, 800));
      }

      matchIndexRef.current += 1;

      // Refresh pool each cycle
      const freshLive = matchesRef.current.filter((m) => m.status === "live");
      const freshPool = freshLive.length > 0
        ? freshLive
        : matchesRef.current.filter((m) => m.status === "upcoming").slice(0, 3);

      if (freshPool.length === 0) break;
    }

    if (playingRef.current) {
      setStatus("idle");
      playingRef.current = false;
      setCurrentMatchId(null);
    }
  }, [speak]);

  const play = useCallback(async (startMatchId?: string) => {
    if (playingRef.current) return;

    stopAll();
    playingRef.current = true;
    pausedRef.current = false;
    introSpokenRef.current = false;
    matchIndexRef.current = 0;

    if (startMatchId) {
      const pool = matchesRef.current.filter((m) => m.status === "live");
      const idx = pool.findIndex((m) => m.id === startMatchId);
      if (idx >= 0) matchIndexRef.current = idx;
    }

    setStatus("playing");
    await radioLoop();
  }, [stopAll, radioLoop]);

  const pause = useCallback(() => {
    playingRef.current = false;
    pausedRef.current = true;
    stopAll();
    setStatus("paused");
    setCurrentMatchId(null);
    setTranscript("");
  }, [stopAll]);

  const resume = useCallback(async () => {
    if (status !== "paused") return;
    introSpokenRef.current = true; // skip re-intro
    playingRef.current = true;
    setStatus("playing");
    await radioLoop();
  }, [status, radioLoop]);

  const stop = useCallback(() => {
    playingRef.current = false;
    introSpokenRef.current = false;
    matchIndexRef.current = 0;
    stopAll();
    setStatus("idle");
    setCurrentMatchId(null);
    setTranscript("");
  }, [stopAll]);

  const jumpToMatch = useCallback(async (matchId: string) => {
    stop();
    await new Promise((r) => setTimeout(r, 200));
    await play(matchId);
  }, [stop, play]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      playingRef.current = false;
      stopAll();
    };
  }, [stopAll]);

  const currentMatch = matches.find((m) => m.id === currentMatchId) ?? null;

  return { status, currentMatch, transcript, play, pause, resume, stop, jumpToMatch };
}