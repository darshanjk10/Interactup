"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CampusImmersion } from "@/components/sections/CampusImmersion";
import { OnboardingModal } from "@/components/modals/OnboardingModal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { OnboardingTrackType } from "@/types/interactup";

export default function CampusesPage() {
  const [open, setOpen] = useState(false);
  const [track, setTrack] = useState<OnboardingTrackType>("campus");
  const openModal = (t: OnboardingTrackType) => {
    setTrack(t);
    setOpen(true);
  };

  return (
    <div className="min-h-screen bg-transparent text-white">
      <Navbar onOpenOnboarding={openModal} />
      <main>
        <section className="pt-36 pb-10">
          <div className="mx-auto max-w-[1150px] px-6">
            <ScrollReveal>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#426188]">
                Campus Partnerships &amp; Immersion
              </p>
              <h1 className="mt-3 text-[44px] font-medium leading-[1.02] text-white sm:text-[68px]">
                Bring the{" "}
                <span className="font-cursive-air text-[58px] sm:text-[84px]">stage</span>{" "}
                to campus.
              </h1>
              <p className="mt-5 max-w-xl text-[17px] font-normal leading-[1.55] text-white/75">
                Launch an official InteractUp College Chapter or send a cohort to the New Delhi Immersion Programme starting at ₹3,000 per student per day.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1} className="mt-10 grid grid-cols-2 gap-6 border-y border-white/15 py-6 sm:grid-cols-4">
              {[
                { v: "45+", l: "Premier campus chapters" },
                { v: "2–7 Days", l: "Delhi immersion duration" },
                { v: "20+", l: "Minimum cohort size" },
                { v: "7", l: "Official chapter benefits" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-[28px] font-medium text-white tabular-nums">{s.v}</div>
                  <div className="mt-0.5 text-[13px] font-normal text-white/60">{s.l}</div>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </section>
        <ScrollReveal><CampusImmersion onOpenOnboarding={openModal} /></ScrollReveal>
      </main>
      <Footer onOpenOnboarding={openModal} />
      <OnboardingModal isOpen={open} initialTrack={track} onClose={() => setOpen(false)} />
    </div>
  );
}
