"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EcosystemGrid } from "@/components/sections/EcosystemGrid";
import { SpeakerBooth } from "@/components/interactive/SpeakerBooth";
import { OnboardingModal } from "@/components/modals/OnboardingModal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { OnboardingTrackType } from "@/types/interactup";

export default function ProgramsPage() {
  const [open, setOpen] = useState(false);
  const [track, setTrack] = useState<OnboardingTrackType>("student");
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
                Programs &amp; Fluency
              </p>
              <h1 className="mt-3 text-[44px] font-medium leading-[1.02] text-white sm:text-[68px]">
                13 ecosystems,{" "}
                <span className="font-cursive-air text-[58px] sm:text-[84px]">zero</span>{" "}
                limits.
              </h1>
              <p className="mt-5 max-w-xl text-[17px] font-normal leading-[1.55] text-white/75">
                Explore every free speaking circle, debate arena, theatre group, leadership talk, and startup syndicate built inside InteractUp.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1} className="mt-10 grid grid-cols-2 gap-6 border-y border-white/15 py-6 sm:grid-cols-4">
              {[
                { v: "13", l: "Specialized circles" },
                { v: "100%", l: "Free student access" },
                { v: "4", l: "Members per fluency batch" },
                { v: "120+", l: "Live speaking showcases" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-[28px] font-medium text-white tabular-nums">{s.v}</div>
                  <div className="mt-0.5 text-[13px] font-normal text-white/60">{s.l}</div>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </section>
        <ScrollReveal><EcosystemGrid onOpenOnboarding={openModal} /></ScrollReveal>
        <ScrollReveal><SpeakerBooth /></ScrollReveal>
      </main>
      <Footer onOpenOnboarding={openModal} />
      <OnboardingModal isOpen={open} initialTrack={track} onClose={() => setOpen(false)} />
    </div>
  );
}
