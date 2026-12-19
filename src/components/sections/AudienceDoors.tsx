"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { AUDIENCE_TRACKS, TRUST_LOGOS } from "@/data/audiences";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { AudienceId, OnboardingTrackType } from "@/types/interactup";

interface AudienceDoorsProps {
  onOpenOnboarding: (track: OnboardingTrackType) => void;
}

export function AudienceDoors({ onOpenOnboarding }: AudienceDoorsProps) {
  const [activeId, setActiveId] = useState<AudienceId>("students");
  const active = AUDIENCE_TRACKS.find((t) => t.id === activeId) ?? AUDIENCE_TRACKS[0];

  const handlePrimary = () => {
    if (active.primaryAction === "booth") {
      document.getElementById("speaker-booth")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (active.primaryAction === "onboarding-campus") return onOpenOnboarding("campus");
    if (active.primaryAction === "onboarding-corporate") return onOpenOnboarding("corporate");
    onOpenOnboarding("student");
  };

  const marqueeItems = [...TRUST_LOGOS, ...TRUST_LOGOS];

  return (
    <section
      id="audience-doors"
      className="relative w-full scroll-mt-[84px] py-20"
    >
      <div className="mx-auto max-w-[1150px] px-6">
        <ScrollReveal className="text-center">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#426188]">
            Chapter 02 — Four Doors
          </p>
          <h2 className="mt-3 text-[34px] font-medium leading-[1.08] text-white sm:text-[56px]">
            One ecosystem,{" "}
            <span className="font-cursive-air text-[48px] sm:text-[68px] text-white">
              four
            </span>{" "}
            pathways.
          </h2>
        </ScrollReveal>

        {/* Pill Toggle — strictly permitted for segmented toggles */}
        <ScrollReveal delay={0.08} className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Choose your InteractUp pathway"
            className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-white/20 bg-black/40 p-1 backdrop-blur-md"
          >
            {AUDIENCE_TRACKS.map((track) => {
              const selected = track.id === activeId;
              return (
                <button
                  key={track.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveId(track.id)}
                  className="relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-200 cursor-pointer"
                >
                  {selected && (
                    <motion.span
                      layoutId="door-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#f5f5f5]"
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors duration-200 ${
                      selected ? "text-[#1b1b1b]" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {track.doorLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Clean, Full-Width Editorial Haze Island — ZERO forced 3D box */}
        <ScrollReveal delay={0.14} className="mt-8">
          <TiltCard3D intensity={1.4} className="haze-island p-6 sm:p-10">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                {/* Left: Narrative & Actions */}
                <div className="lg:col-span-7">
                  <span className="text-[13px] font-medium text-[#2b7fff]">
                    {active.eyebrow}
                  </span>
                  <h3 className="mt-2.5 text-[30px] font-medium leading-[1.1] text-[#1b1b1b] sm:text-[42px]">
                    {active.headline}
                  </h3>
                  <p className="mt-4 max-w-xl text-[16px] font-normal leading-[1.55] text-[#1b1b1b]/80">
                    {active.subheadline}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handlePrimary}
                      className="btn-haze-air bg-[#1b1b1b] text-white border-[#1b1b1b] hover:bg-[#000000] px-5 py-2.5 cursor-pointer"
                    >
                      {active.primaryCta}
                    </button>
                    <Link
                      href={active.secondaryHref}
                      className="btn-haze-air px-5 py-2.5"
                    >
                      {active.secondaryCta}
                    </Link>
                  </div>
                </div>

                {/* Right: Flat Proof Matrix & Highlights (clean 11px inner blocks) */}
                <div className="lg:col-span-5 flex flex-col gap-4 border-t border-black/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div className="grid grid-cols-2 gap-3">
                    {active.proofMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-[11px] border border-[#1b1b1b]/10 bg-white p-4 transition-colors duration-200 hover:border-[#1b1b1b]/35"
                      >
                        <div className="text-[24px] font-medium text-[#1b1b1b] tabular-nums">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-[13px] font-normal leading-[1.35] text-[#1b1b1b]/65">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-2 pt-1">
                    {active.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-[14px] font-medium text-[#1b1b1b]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2b7fff]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </TiltCard3D>
        </ScrollReveal>

        {/* Air-style Seamless Horizontal Logo Marquee */}
        <div className="mt-14 overflow-hidden border-t border-white/15 pt-8">
          <p className="text-center text-[13px] font-medium text-[#426188]">
            Supporting real leadership &amp; execution across India
          </p>
          <div className="relative mt-6 overflow-hidden">
            <div className="animate-marquee-air flex w-max items-center gap-12 whitespace-nowrap">
              {marqueeItems.map((logo, idx) => (
                <span
                  key={`${logo}-${idx}`}
                  className="text-[15px] font-medium text-white/70 transition-colors duration-200 hover:text-white"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
