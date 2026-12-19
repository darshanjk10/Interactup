"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY_ITEMS } from "@/data/galleryAndFaq";
import { GalleryCategory, GalleryItem } from "@/types/interactup";

const TABS: GalleryCategory[] = [
  "All Archive",
  "Leader Talks",
  "Debates & Battles",
  "Reels & Clips",
  "Workshops & Meetups",
];

export function ExperienceGallery({
  onSelectSession,
}: {
  onSelectSession: (item: GalleryItem) => void;
}) {
  const [active, setActive] = useState<GalleryCategory>("All Archive");
  const filtered =
    active === "All Archive"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === active);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <section className="bg-transparent py-24">
      <div className="mx-auto max-w-[1150px] px-6">
        <div className="flex flex-col items-start gap-6 border-b border-white/15 pb-8">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#426188]">
              Chapter 07 — Community Live Archive
            </p>
            <h2 className="mt-2 text-[34px] font-medium leading-[1.06] text-white sm:text-[54px]">
              Moments from the{" "}
              <span className="font-cursive-air text-[46px] sm:text-[68px] text-white">
                stage.
              </span>
            </h2>
          </div>

          <div className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-white/20 bg-black/45 p-1.5 backdrop-blur-md">
            {TABS.map((tab) => {
              const selected = tab === active;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActive(tab)}
                  className="relative shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer"
                >
                  {selected && (
                    <motion.span
                      layoutId="archive-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#f5f5f5]"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      selected ? "text-[#1b1b1b]" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {tab}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            {/* Full-Bleed Documentary Speaker Hero Banner */}
            {featured && (
              <div className="group relative overflow-hidden rounded-[12px] border border-white/15 bg-[#000000] min-h-[360px] flex items-end">
                <img
                  src="/images/live-archive-speaker.png"
                  alt="Speaker on minimalist dark stage facing an engaged audience"
                  className="absolute inset-0 h-full w-full object-cover object-center opacity-80 transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                <div className="relative z-10 grid w-full grid-cols-1 gap-6 p-7 sm:p-10 md:grid-cols-12 md:items-end">
                  <div className="md:col-span-8">
                    <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium">
                      <span className="text-[#8ab4f8]">Featured • {featured.category}</span>
                      <span className="text-white/65">{featured.durationOrEdition}</span>
                    </div>
                    <h3 className="mt-2.5 text-[30px] font-medium leading-[1.1] text-white sm:text-[42px]">
                      {featured.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-[16px] font-normal leading-[1.6] text-white/80">
                      {featured.summary}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-3 md:col-span-4 md:items-end">
                    <span className="text-[14px] font-medium text-white/75">
                      {featured.speakerOrFormat}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectSession(featured)}
                      className="btn-haze-air border-white px-5 py-2.5 cursor-pointer"
                    >
                      Open Session Brief →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Open Hairline Archive Index */}
            {rest.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-x-10 md:grid-cols-2">
                {rest.map((item) => (
                  <div
                    key={item.id}
                    className="group border-b border-white/15 py-6 transition-colors duration-200 hover:border-white/45"
                  >
                    <div className="flex items-center justify-between text-[12px] font-medium">
                      <span className="text-[#2b7fff]">{item.category}</span>
                      <span className="text-white/50">{item.durationOrEdition}</span>
                    </div>
                    <h3 className="mt-2 text-[22px] font-medium leading-[1.25] text-white transition-transform duration-200 group-hover:translate-x-1">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] font-normal leading-[1.55] text-white/70">
                      {item.summary}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-[13px] font-medium">
                      <span className="text-white/55">{item.speakerOrFormat}</span>
                      <button
                        type="button"
                        onClick={() => onSelectSession(item)}
                        className="link-signal-air cursor-pointer"
                      >
                        Open brief →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
