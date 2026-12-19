"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FILLER_WORDS, SPEAKER_TOPICS } from "@/data/speakerTopics";
import { SpeakerTopic } from "@/types/interactup";

export interface SpeakerMetrics {
  fluencyScore: number;
  relevanceScore: number;
  wpm: number;
  fillerCount: number;
  wordCount: number;
}

export type BoothStatus = "idle" | "recording" | "completed";

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const DEMO_SAMPLE_LINES = [
  "Great leadership begins the moment we stop waiting for permission and step onto the stage.",
  "Across forty-five Indian campuses, students learn best when classroom theory collides with live market execution.",
  "When we speak without fear, we unlock clarity, build real peer trust, and turn ideas into measurable outcomes.",
];

export function useSpeakerBooth() {
  const [status, setStatus] = useState<BoothStatus>("idle");
  const [secondsLeft, setSecondsLeft] = useState<number>(30);
  const [topic, setTopic] = useState<SpeakerTopic>(SPEAKER_TOPICS[0]);
  const [transcript, setTranscript] = useState<string>("");
  const [micAvailable, setMicAvailable] = useState<boolean>(true);
  const [waveformBars, setWaveformBars] = useState<number[]>(() => Array(28).fill(12));
  const [metrics, setMetrics] = useState<SpeakerMetrics | null>(null);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const startTimeRef = useRef<number>(0);
  const transcriptRef = useRef<string>("");

  const computeMetrics = useCallback((rawText: string, elapsedSeconds: number): SpeakerMetrics => {
    const cleaned = rawText.trim();
    const words = cleaned ? cleaned.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const durationMin = Math.max(elapsedSeconds / 60, 0.15);
    const wpm = wordCount > 0 ? Math.round(wordCount / durationMin) : 0;

    const lower = cleaned.toLowerCase();
    let fillerCount = 0;
    for (const filler of FILLER_WORDS) {
      const regex = new RegExp(`\\b${filler}\\b`, "gi");
      const matches = lower.match(regex);
      if (matches) fillerCount += matches.length;
    }

    const matchedKeywords = topic.keywords.filter((kw) => lower.includes(kw)).length;
    const relevanceScore =
      wordCount === 0 ? 0 : Math.min(98, Math.max(58, 60 + matchedKeywords * 10 + Math.min(18, Math.floor(wordCount / 3))));

    const pacePenalty = wpm > 0 && (wpm < 95 || wpm > 185) ? 10 : 0;
    const fillerPenalty = fillerCount * 6;
    const fluencyScore =
      wordCount === 0 ? 0 : Math.min(99, Math.max(52, 92 - fillerPenalty - pacePenalty));

    return {
      fluencyScore,
      relevanceScore,
      wpm,
      fillerCount,
      wordCount,
    };
  }, [topic]);

  const cleanupMedia = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore stop errors
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
  }, []);

  const stopChallenge = useCallback(() => {
    cleanupMedia();
    const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    const finalTranscript =
      transcriptRef.current.trim() ||
      DEMO_SAMPLE_LINES.join(" ");
    transcriptRef.current = finalTranscript;
    setTranscript(finalTranscript);
    setMetrics(computeMetrics(finalTranscript, Math.min(30, elapsed)));
    setWaveformBars(Array(28).fill(14));
    setStatus("completed");
  }, [cleanupMedia, computeMetrics]);

  const drawWaveform = useCallback(() => {
    if (analyserRef.current) {
      const data = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(data);
      const step = Math.max(1, Math.floor(data.length / 28));
      const nextBars = Array.from({ length: 28 }, (_, idx) => {
        const val = data[idx * step] ?? 0;
        return Math.max(10, Math.min(100, Math.round((val / 255) * 100)));
      });
      setWaveformBars(nextBars);
    } else {
      setWaveformBars((prev) =>
        prev.map((_, i) => Math.max(14, Math.min(92, Math.round(35 + Math.sin(Date.now() / 160 + i) * 32 + Math.random() * 18))))
      );
    }
    rafRef.current = requestAnimationFrame(drawWaveform);
  }, []);

  const startChallenge = useCallback(async (customTopic?: SpeakerTopic) => {
    cleanupMedia();
    const nextTopic =
      customTopic ??
      SPEAKER_TOPICS[Math.floor(Math.random() * SPEAKER_TOPICS.length)];
    setTopic(nextTopic);
    setTranscript("");
    transcriptRef.current = "";
    setMetrics(null);
    setSecondsLeft(30);
    setStatus("recording");
    startTimeRef.current = Date.now();

    try {
      if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          audioCtxRef.current = ctx;
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 128;
          source.connect(analyser);
          analyserRef.current = analyser;
        }
        setMicAvailable(true);
      } else {
        setMicAvailable(false);
      }
    } catch {
      setMicAvailable(false);
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        const recognition = new SpeechRec();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-IN";
        recognition.onresult = (event) => {
          let combined = "";
          for (let i = 0; i < event.results.length; i++) {
            combined += event.results[i][0].transcript + " ";
          }
          transcriptRef.current = combined.trim();
          setTranscript(transcriptRef.current);
        };
        recognition.onerror = () => {
          // keep timer running in demo fallback mode
        };
        recognition.start();
        recognitionRef.current = recognition;
      } catch {
        // ignore speech recognition errors
      }
    }

    rafRef.current = requestAnimationFrame(drawWaveform);

    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          stopChallenge();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [cleanupMedia, drawWaveform, stopChallenge]);

  const runInstantDemo = useCallback(() => {
    cleanupMedia();
    const randomTopic = SPEAKER_TOPICS[Math.floor(Math.random() * SPEAKER_TOPICS.length)];
    setTopic(randomTopic);
    const demoText = DEMO_SAMPLE_LINES.join(" ");
    transcriptRef.current = demoText;
    setTranscript(demoText);
    setSecondsLeft(0);
    setMetrics(computeMetrics(demoText, 24));
    setStatus("completed");
  }, [cleanupMedia, computeMetrics]);

  const resetBooth = useCallback(() => {
    cleanupMedia();
    setStatus("idle");
    setSecondsLeft(30);
    setTranscript("");
    transcriptRef.current = "";
    setMetrics(null);
    setWaveformBars(Array(28).fill(12));
  }, [cleanupMedia]);

  useEffect(() => {
    return () => cleanupMedia();
  }, [cleanupMedia]);

  return {
    status,
    secondsLeft,
    topic,
    transcript,
    micAvailable,
    waveformBars,
    metrics,
    startChallenge,
    stopChallenge,
    runInstantDemo,
    resetBooth,
    setTopic,
  };
}
