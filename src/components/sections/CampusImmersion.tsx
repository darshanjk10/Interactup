"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { CAMPUS_BENEFITS, IMMERSION_DAYS } from "@/data/campuses";
import { OnboardingTrackType } from "@/types/interactup";

export function CampusImmersion({
  onOpenOnboarding,
}: {
  onOpenOnboarding?: (track: OnboardingTrackType) => void;
}) {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const [openBenefitId, setOpenBenefitId] = useState<string>(CAMPUS_BENEFITS[0].id);
  const [activeDayIdx, setActiveDayIdx] = useState<number>(0);
  const [cohortSize, setCohortSize] = useState<number>(20);
  const [days, setDays] = useState<number>(2);
  const estimatedTotal = cohortSize * days * 3000;

  return (
    <section className="bg-transparent py-24">
      <div className="mx-auto max-w-[1150px] px-6">
        {/* Cinematic Full-Width New Delhi Architectural Banner */}
        <div
          ref={bannerRef}
          className="relative overflow-hidden rounded-[12px] border border-white/15 bg-[#000000] min-h-[340px] flex items-end"
        >
          <motion.img
            src="/images/delhi-immersion.png"
            alt="New Delhi colonnades and India Gate at twilight dusk reflecting in calm water"
            style={{ y: photoY, scale: 1.1 }}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-85 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          <div className="relative z-10 flex w-full flex-col justify-between gap-6 p-7 sm:p-10 md:flex-row md:items-end">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#8ab4f8]">
                Chapter 06 — Campus Chapters &amp; New Delhi Edition
              </p>
              <h2 className="mt-2 text-[34px] font-medium leading-[1.06] text-white sm:text-[52px]">
                Academic theory meets{" "}
                <span className="font-cursive-air text-[48px] sm:text-[68px] text-white">
                  real
                </span>{" "}
                execution.
              </h2>
            </div>

            <div className="shrink-0 rounded-[11px] border border-white/25 bg-black/50 px-5 py-3.5 backdrop-blur-md">
              <div className="text-[12px] font-medium uppercase tracking-[0.08em] text-white/70">
                New Delhi Immersion
              </div>
              <div className="mt-0.5 text-[28px] font-medium text-white tabular-nums">
                ₹3,000{" "}
                <span className="text-[13px] font-normal text-white/70">/ student / day</span>
              </div>
            </div>
          </div>
        </div>

        {/* Open Hairline Split: 7 Benefits Accordion + Haze Itinerary Sheet */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between pb-3 text-[13px] font-medium">
              <span className="text-white">7 chapter benefits</span>
              <span className="text-[#2b7fff]">45+ campuses</span>
            </div>
            <div className="divide-y divide-white/15 border-y border-white/15">
              {CAMPUS_BENEFITS.map((b) => {
                const open = b.id === openBenefitId;
                return (
                  <div key={b.id}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenBenefitId(open ? "" : b.id)}
                      className="group flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3 text-[16px] font-medium text-white/85 transition-colors group-hover:text-white">
                        <span className={`font-mono-air text-[12px] ${open ? "text-[#2b7fff]" : "text-[#426188]"}`}>
                          {b.index}
                        </span>
                        <span className={open ? "text-white" : ""}>{b.title}</span>
                      </span>
                      <motion.span
                        animate={{ rotate: open ? 45 : 0 }}
                        transition={{ duration: 0.22 }}
                        className="text-[20px] leading-none text-white/60"
                      >
                        +
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 pl-7 text-[15px] font-normal leading-[1.6] text-white/70">
                            {b.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 haze-island p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#2b7fff]">
                2–7 Days • 20+ Students
              </span>
              <span className="text-[13px] font-medium text-[#1b1b1b]/55">
                InteractUp Credits
              </span>
            </div>
            <h3 className="mt-2 text-[28px] font-medium text-[#1b1b1b]">
              Modular itinerary
            </h3>

            <div className="mt-5 inline-flex flex-wrap gap-1 rounded-full border border-black/10 bg-black/[0.04] p-1">
              {IMMERSION_DAYS.map((d, i) => {
                const selected = activeDayIdx === i;
                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => setActiveDayIdx(i)}
                    className="relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer"
                  >
                    {selected && (
                      <motion.span
                        layoutId="immersion-day-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#1b1b1b]"
                      />
                    )}
                    <span className={`relative z-10 ${selected ? "text-white" : "text-[#1b1b1b]/70"}`}>
                      {d.day}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDayIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 border-t border-black/10 pt-5"
              >
                <div className="text-[20px] font-medium text-[#1b1b1b]">
                  {IMMERSION_DAYS[activeDayIdx].title}
                </div>
                <ul className="mt-4 divide-y divide-black/10">
                  {IMMERSION_DAYS[activeDayIdx].highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-3 py-3 text-[15px] font-normal text-[#1b1b1b]/80"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2b7fff]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Full-Width Horizontal Cohort Budget Band */}
        <div className="mt-10 haze-island p-7 sm:p-9">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-3">
              <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#2b7fff]">
                Cohort Estimator
              </span>
              <div className="mt-1 text-[34px] font-medium leading-none text-[#1b1b1b] tabular-nums">
                ₹{estimatedTotal.toLocaleString("en-IN")}
              </div>
              <p className="mt-1.5 text-[13px] font-normal text-[#1b1b1b]/60">
                Starting total estimate
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-6">
              <label className="block text-[14px] font-medium text-[#1b1b1b]">
                <div className="flex justify-between">
                  <span>Cohort size</span>
                  <span className="tabular-nums">{cohortSize} students</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={100}
                  step={5}
                  value={cohortSize}
                  onChange={(e) => setCohortSize(Number(e.target.value))}
                  className="mt-3 w-full accent-[#1b1b1b] cursor-pointer"
                />
              </label>

              <label className="block text-[14px] font-medium text-[#1b1b1b]">
                <div className="flex justify-between">
                  <span>Duration</span>
                  <span className="tabular-nums">{days} days</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={7}
                  step={1}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="mt-3 w-full accent-[#1b1b1b] cursor-pointer"
                />
              </label>
            </div>

            <div className="md:col-span-3 md:text-right">
              <button
                type="button"
                onClick={() => onOpenOnboarding?.("campus")}
                className="btn-haze-air w-full md:w-auto bg-[#1b1b1b] text-white border-[#1b1b1b] hover:bg-[#000000] px-6 py-3 cursor-pointer"
              >
                Request Proposal
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
