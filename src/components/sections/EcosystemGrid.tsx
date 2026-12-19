"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ECOSYSTEMS } from "@/data/ecosystems";
import { EcosystemCategory, OnboardingTrackType } from "@/types/interactup";

const TABS: EcosystemCategory[] = [
  "All Initiatives",
  "Soft Skills & Stage",
  "Hard Skills & Careers",
  "Execution & Startups",
  "Wellness & Global",
];

const TICKER_ITEMS = [
  "FLUENCY BATCHES",
  "THEATRE GROUP",
  "INSPIRETALK",
  "BLUEPRINT SYNDICATE",
  "START-UP GROUP",
  "CONNECT CIRCLE",
  "MIND NUTRIENTS",
  "INTERACTUP INTERNATIONAL",
];

export function EcosystemGrid({
  onOpenOnboarding,
}: {
  onOpenOnboarding?: (track: OnboardingTrackType) => void;
}) {
  const [activeTab, setActiveTab] = useState<EcosystemCategory>("All Initiatives");
  const [expandedId, setExpandedId] = useState<string>(ECOSYSTEMS[0].id);

  const filtered =
    activeTab === "All Initiatives"
      ? ECOSYSTEMS
      : ECOSYSTEMS.filter((item) => item.category === activeTab);

  const showSpotlights = activeTab === "All Initiatives" && filtered.length >= 3;
  const spotlights = showSpotlights ? filtered.slice(0, 3) : [];
  const directoryItems = showSpotlights ? filtered.slice(3) : filtered;

  return (
    <section className="bg-transparent py-24 overflow-hidden">
      {/* Bold Full-Bleed Uppercase Kinetic Ticker */}
      <div className="mb-16 border-y border-white/15 py-5 overflow-hidden">
        <div className="animate-marquee-air flex w-max items-center gap-10 whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="font-compressed-air text-[32px] sm:text-[44px] leading-none text-white/30"
            >
              {word}
              <span className="ml-10 text-[#426188]">•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1150px] px-6">
        <div className="flex flex-col items-start gap-6 border-b border-white/15 pb-8 mb-10">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#426188]">
              Chapter 05 — 13 Specialized Ecosystems
            </p>
            <h2 className="mt-2 text-[34px] font-medium leading-[1.06] text-white sm:text-[54px]">
              Everything you need,{" "}
              <span className="font-cursive-air text-[46px] sm:text-[68px] text-white">
                built
              </span>{" "}
              together.
            </h2>
          </div>

          <div className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-white/20 bg-black/45 p-1.5 backdrop-blur-md">
            {TABS.map((tab) => {
              const selected = tab === activeTab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className="relative shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 cursor-pointer"
                >
                  {selected && (
                    <motion.span
                      layoutId="eco-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#f5f5f5]"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      selected ? "text-[#1b1b1b]" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {tab === "All Initiatives" ? `All (${ECOSYSTEMS.length})` : tab}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 1-Big-2-Small Editorial Spotlight */}
        {showSpotlights && (
          <div className="mb-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7 haze-island p-8 sm:p-10 flex flex-col justify-between min-h-[260px]">
              <div>
                <div className="flex items-center justify-between text-[12px] font-medium">
                  <span className="text-[#2b7fff]">Flagship • {spotlights[0].tag}</span>
                  <span className="text-[#1b1b1b]/55">{spotlights[0].accessType}</span>
                </div>
                <h3 className="mt-4 text-[32px] font-medium leading-[1.1] text-[#1b1b1b] sm:text-[40px]">
                  {spotlights[0].name}
                </h3>
                <p className="mt-3 max-w-xl text-[16px] font-normal leading-[1.6] text-[#1b1b1b]/75">
                  {spotlights[0].summary}
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-4 text-[14px]">
                <span className="text-[#1b1b1b]/60">{spotlights[0].cadence}</span>
                <button
                  type="button"
                  onClick={() => onOpenOnboarding?.("student")}
                  className="btn-haze-air bg-[#1b1b1b] text-white border-[#1b1b1b] hover:bg-[#000000] px-4 py-2 cursor-pointer"
                >
                  Join circle →
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              {spotlights.slice(1, 3).map((item) => (
                <div
                  key={item.id}
                  className="flex-1 rounded-[12px] border border-white/20 bg-black/45 p-6 backdrop-blur-md transition-colors duration-200 hover:border-white/50 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[12px] font-medium text-[#2b7fff]">{item.tag}</span>
                    <h3 className="mt-2 text-[22px] font-medium text-white">{item.name}</h3>
                    <p className="mt-2 text-[14px] font-normal leading-[1.55] text-white/70">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[13px]">
                    <span className="text-white/55">{item.cadence}</span>
                    <button
                      type="button"
                      onClick={() => onOpenOnboarding?.("student")}
                      className="link-signal-air cursor-pointer"
                    >
                      Join →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Open Expandable Hairline Directory for remaining circles */}
        <div className="divide-y divide-white/15 border-y border-white/15">
          {directoryItems.map((item, idx) => {
            const open = expandedId === item.id;
            const displayIdx = showSpotlights ? idx + 4 : idx + 1;
            return (
              <motion.div
                key={item.id}
                layout
                onMouseEnter={() => setExpandedId(item.id)}
                className={`group transition-colors duration-200 ${
                  open ? "bg-white/[0.04]" : "hover:bg-white/[0.03]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setExpandedId(open ? "" : item.id)}
                  className="flex w-full flex-col gap-2 py-5 px-2 sm:px-4 text-left md:flex-row md:items-center md:justify-between cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 md:gap-6">
                    <span
                      className={`font-mono-air text-[12px] transition-colors duration-200 ${
                        open ? "text-[#2b7fff]" : "text-[#426188] group-hover:text-white"
                      }`}
                    >
                      {String(displayIdx).padStart(2, "0")}
                    </span>
                    <h3
                      className={`text-[21px] font-medium leading-[1.2] transition-all duration-200 sm:text-[24px] ${
                        open
                          ? "text-white translate-x-1"
                          : "text-white/80 group-hover:text-white group-hover:translate-x-1"
                      }`}
                    >
                      {item.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-5 pl-8 md:pl-0 text-[13px] font-medium">
                    <span className="text-[#2b7fff]">{item.tag}</span>
                    <span className="hidden sm:inline text-white/55">{item.accessType}</span>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ duration: 0.22 }}
                      className="text-[20px] leading-none text-white/60"
                    >
                      +
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col justify-between gap-4 pb-6 pl-10 pr-4 sm:pl-14 md:flex-row md:items-end">
                        <p className="max-w-2xl text-[16px] font-normal leading-[1.6] text-white/75">
                          {item.summary}
                        </p>
                        <div className="flex shrink-0 items-center gap-5 text-[14px]">
                          <span className="text-white/55">{item.cadence}</span>
                          <button
                            type="button"
                            onClick={() => onOpenOnboarding?.("student")}
                            className="link-signal-air cursor-pointer"
                          >
                            Join circle →
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
