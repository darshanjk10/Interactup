"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LIVE_PROJECT_TRACKS } from "@/data/liveProjects";
import { OnboardingTrackType } from "@/types/interactup";

const CATEGORIES = ["All", "Audits", "Research", "Activation"] as const;

export function AuditMatrix({
  onOpenOnboarding,
}: {
  onOpenOnboarding?: (track: OnboardingTrackType) => void;
}) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const filtered =
    filter === "All"
      ? LIVE_PROJECT_TRACKS
      : LIVE_PROJECT_TRACKS.filter((t) => t.category === filter);
  const [selectedId, setSelectedId] = useState<string>(LIVE_PROJECT_TRACKS[0].id);
  const active =
    filtered.find((t) => t.id === selectedId) ??
    filtered[0] ??
    LIVE_PROJECT_TRACKS[0];

  return (
    <section className="bg-transparent py-24">
      <div className="mx-auto max-w-[1150px] px-6">
        <div className="flex flex-col items-start gap-6 border-b border-white/15 pb-8">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#426188]">
              Chapter 04 — Pan-India Live Projects
            </p>
            <h2 className="mt-2 text-[34px] font-medium leading-[1.06] text-white sm:text-[54px]">
              Real audits,{" "}
              <span className="font-cursive-air text-[46px] sm:text-[68px] text-white">
                field
              </span>{" "}
              verified.
            </h2>
          </div>

          <div className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-white/20 bg-black/45 p-1.5 backdrop-blur-md">
            {CATEGORIES.map((cat) => {
              const activeCat = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className="relative shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 cursor-pointer"
                >
                  {activeCat && (
                    <motion.span
                      layoutId="audit-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#f5f5f5]"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      activeCat ? "text-[#1b1b1b]" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {cat}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Expressive Anton Big-Number Track Explorer + Sticky Pinned Dossier */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 divide-y divide-white/15 border-b border-white/15">
            {filtered.map((track, idx) => {
              const selected = track.id === active.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedId(track.id)}
                  className="group relative flex w-full items-center gap-5 py-6 text-left transition-colors duration-200 cursor-pointer"
                >
                  {selected && (
                    <motion.span
                      layoutId="audit-active-rail"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute left-0 top-4 bottom-4 w-[2px] bg-[#2b7fff]"
                    />
                  )}
                  <span
                    className={`pl-4 font-compressed-air text-[44px] leading-none transition-colors duration-200 select-none ${
                      selected ? "text-[#2b7fff]" : "text-white/25 group-hover:text-white/60"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 transition-transform duration-200 group-hover:translate-x-1">
                    <h3
                      className={`text-[20px] font-medium leading-[1.2] transition-colors duration-200 ${
                        selected ? "text-white" : "text-white/70 group-hover:text-white"
                      }`}
                    >
                      {track.title}
                    </h3>
                    <p
                      className={`mt-1 text-[14px] font-normal leading-[1.4] ${
                        selected ? "text-white/80" : "text-white/50 group-hover:text-white/70"
                      }`}
                    >
                      {track.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky Field Dossier */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 haze-island p-7 sm:p-10">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/10 pb-6">
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#2b7fff]">
                      {active.status} • {active.category}
                    </p>
                    <h3 className="mt-2 text-[30px] font-medium leading-[1.1] text-[#1b1b1b] sm:text-[38px]">
                      {active.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenOnboarding?.("corporate")}
                    className="btn-haze-air bg-[#1b1b1b] text-white border-[#1b1b1b] hover:bg-[#000000] px-5 py-2.5 cursor-pointer"
                  >
                    Commission Track
                  </button>
                </div>

                <p className="mt-5 text-[16px] font-normal leading-[1.6] text-[#1b1b1b]/80">
                  {active.fullDesc}
                </p>

                <div className="mt-7 divide-y divide-black/10 border-y border-black/10">
                  {[
                    { label: "Turnaround SLA", value: active.slaHours },
                    { label: "Cohort Size", value: active.cohortSize },
                    { label: "Deliverable Format", value: active.deliverableFormat },
                    { label: "Vetting Rule", value: active.vettingRule },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <span className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#1b1b1b]/55">
                        {spec.label}
                      </span>
                      <span className="text-[15px] font-medium text-[#1b1b1b] sm:text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-[12px] font-medium uppercase tracking-[0.08em] text-[#1b1b1b]/55">
                    <span>Active Pan-India Clusters</span>
                    <span className="text-[#2b7fff]">{active.cities.length} hubs</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {active.cities.map((c) => (
                      <span
                        key={c}
                        className="inline-flex items-center gap-2 rounded-[8px] border border-[#1b1b1b]/15 bg-white px-3 py-1.5 text-[14px] font-medium text-[#1b1b1b] transition-colors duration-200 hover:border-[#1b1b1b]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2b7fff]" />
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
