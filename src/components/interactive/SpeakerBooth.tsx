"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useSpeakerBooth } from "@/hooks/useSpeakerBooth";
import { SPEAKER_TOPICS } from "@/data/speakerTopics";
import { MicIcon, PlayIcon } from "@/components/icons/CustomIcons";

const GlassWaveform3D = dynamic(
  () => import("@/components/three/GlassWaveform3D").then((m) => m.GlassWaveform3D),
  { ssr: false }
);

export function SpeakerBooth() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.0, 1.06]);

  const {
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
  } = useSpeakerBooth();

  const progressPct = ((30 - secondsLeft) / 30) * 100;

  return (
    <section id="speaker-booth" className="bg-transparent py-24 scroll-mt-[84px]">
      <div className="mx-auto max-w-[1150px] px-6">
        {/* Dramatic Photographic Keynote Stage Banner */}
        <div
          ref={stageRef}
          className="relative overflow-hidden rounded-[12px] border border-white/15 bg-[#000000]"
        >
          <motion.img
            src="/images/stage-spotlight.png"
            alt="Empty modern keynote auditorium bathed in a twilight blue spotlight"
            style={{ scale: bgScale }}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-75 will-change-transform"
          />
          <div className="absolute inset-0 bg-black/35" />

          {/* Oversized faint live timer watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-4 font-compressed-air text-[clamp(64px,13vw,160px)] leading-none text-white/[0.08] select-none"
          >
            {secondsLeft}S
          </div>

          <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10 md:p-12 min-h-[310px]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#8ab4f8]">
                  Chapter 03 — 30-Second Speaker Booth
                </p>
                <h2 className="mt-2 text-[34px] font-medium leading-[1.06] text-white sm:text-[52px]">
                  Step onto the{" "}
                  <span className="font-cursive-air text-[48px] sm:text-[68px] text-white">
                    stage.
                  </span>
                </h2>
              </div>

              <div className="flex items-center gap-3 rounded-[8px] border border-white/25 bg-black/45 px-4 py-2 backdrop-blur-md">
                <span
                  className={`h-2 w-2 rounded-full ${
                    status === "recording" ? "bg-[#2b7fff] animate-pulse" : "bg-white/70"
                  }`}
                />
                <span className="text-[13px] font-medium text-white">
                  {status === "recording"
                    ? micAvailable
                      ? "Mic live"
                      : "Simulated mode"
                    : status === "completed"
                    ? "Complete"
                    : "Studio ready"}
                </span>
                <span className="font-mono-air border-l border-white/20 pl-3 text-[16px] text-white">
                  {secondsLeft}s
                </span>
              </div>
            </div>

            {/* Live 3D Glass Waveform floating directly inside the stage spotlight */}
            <div className="mt-6 h-[160px] w-full">
              <GlassWaveform3D bars={waveformBars} recording={status === "recording"} />
            </div>
          </div>

          {/* Razor-thin live progress rail */}
          <div className="relative z-10 h-[3px] w-full bg-white/15">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.3, ease: "linear" }}
              className="h-full bg-[#ffffff]"
            />
          </div>
        </div>

        {/* Single Unified Haze Console Deck — hairline split, animated metric bars */}
        <div className="mt-6 haze-island overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Topic Picker, Prompt & Transcript */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-1.5">
                {SPEAKER_TOPICS.map((t) => {
                  const active = topic.id === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      disabled={status === "recording"}
                      onClick={() => setTopic(t)}
                      className="relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 cursor-pointer disabled:opacity-50"
                    >
                      {active && (
                        <motion.span
                          layoutId="speaker-topic-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#1b1b1b]"
                        />
                      )}
                      <span
                        className={`relative z-10 ${
                          active ? "text-white" : "text-[#1b1b1b]/75 hover:text-[#1b1b1b]"
                        }`}
                      >
                        {t.category}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 border-t border-black/10 pt-6"
                >
                  <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#2b7fff]">
                    Impromptu Prompt
                  </p>
                  <p className="mt-2 text-[22px] font-medium leading-[1.35] text-[#1b1b1b] sm:text-[26px]">
                    {topic.prompt}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 border-t border-black/10 pt-5">
                <div className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.1em] text-[#1b1b1b]/55">
                  <MicIcon className="h-3.5 w-3.5 text-[#2b7fff]" />
                  <span>Live Transcript</span>
                </div>
                <p className="mt-2 min-h-[54px] text-[16px] font-normal leading-[1.6] text-[#1b1b1b]/80">
                  {transcript
                    ? transcript
                    : status === "recording"
                    ? "Listening... Speak clearly on your topic."
                    : "Press Start 30s Challenge or run an instant sample to see live cadence and filler detection."}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {status !== "recording" ? (
                  <button
                    type="button"
                    onClick={() => startChallenge(topic)}
                    className="btn-haze-air bg-[#1b1b1b] text-white border-[#1b1b1b] hover:bg-[#000000] inline-flex items-center gap-2 px-5 py-2.5 cursor-pointer"
                  >
                    <PlayIcon className="w-3.5 h-3.5" />
                    <span>{status === "completed" ? "Try Again" : "Start 30s Challenge"}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopChallenge}
                    className="btn-haze-air bg-[#1b1b1b] text-white border-[#1b1b1b] hover:bg-[#000000] px-5 py-2.5 cursor-pointer"
                  >
                    Finish &amp; Score
                  </button>
                )}

                <button
                  type="button"
                  onClick={runInstantDemo}
                  className="btn-haze-air px-5 py-2.5 cursor-pointer"
                >
                  Run Instant Sample
                </button>

                {status === "completed" && (
                  <button
                    type="button"
                    onClick={resetBooth}
                    className="link-signal-air text-[14px] cursor-pointer"
                  >
                    Reset booth
                  </button>
                )}
              </div>
            </div>

            {/* Right: Animated Telemetry Bars */}
            <div className="flex flex-col justify-between border-t border-black/10 p-6 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#2b7fff]">
                  {status === "completed" ? "Diagnostic Complete" : "Instant Telemetry"}
                </p>
                <div className="mt-6 space-y-5">
                  {[
                    {
                      label: "Fluency Score",
                      value: metrics ? `${metrics.fluencyScore}%` : "—",
                      pct: metrics ? metrics.fluencyScore : 0,
                    },
                    {
                      label: "Topic Relevance",
                      value: metrics ? `${metrics.relevanceScore}%` : "—",
                      pct: metrics ? metrics.relevanceScore : 0,
                    },
                    {
                      label: "Speaking Pace",
                      value: metrics ? `${metrics.wpm} wpm` : "—",
                      pct: metrics ? Math.min(100, Math.round((metrics.wpm / 180) * 100)) : 0,
                    },
                    {
                      label: "Filler Control",
                      value: metrics ? `${metrics.fillerCount} fillers` : "—",
                      pct: metrics ? Math.max(10, 100 - metrics.fillerCount * 16) : 0,
                    },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="flex items-baseline justify-between text-[15px] font-medium">
                        <span className="text-[#1b1b1b]/75">{row.label}</span>
                        <span className="text-[22px] text-[#1b1b1b] tabular-nums">{row.value}</span>
                      </div>
                      <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-black/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${row.pct}%` }}
                          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full bg-[#1b1b1b]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-6 border-t border-black/10 pt-4 text-[14px] font-normal leading-[1.55] text-[#1b1b1b]/70">
                {metrics
                  ? `Captured ${metrics.wordCount} words at ${metrics.wpm} WPM. Follow up inside Mrs. Shweta Shukla's 4-person fluency batches.`
                  : "Free diagnostic before every live debate, Turncoat round, or Mock Press Hot Seat."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
