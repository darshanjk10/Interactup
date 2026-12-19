"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AuditMatrix } from "@/components/sections/AuditMatrix";
import { OnboardingModal } from "@/components/modals/OnboardingModal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { OnboardingTrackType } from "@/types/interactup";

export default function LiveProjectsPage() {
  const [open, setOpen] = useState(false);
  const [track, setTrack] = useState<OnboardingTrackType>("corporate");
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
                Pan-India Live Projects
              </p>
              <h1 className="mt-3 text-[44px] font-medium leading-[1.02] text-white sm:text-[68px]">
                Field verified,{" "}
                <span className="font-cursive-air text-[58px] sm:text-[84px]">nation</span>{" "}
                scale.
              </h1>
              <p className="mt-5 max-w-xl text-[17px] font-normal leading-[1.55] text-white/75">
                Mystery audits, fixed asset reconciliation, stock verification, and Gen-Z market research executed across India by vetted campus cohorts.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1} className="mt-10 grid grid-cols-2 gap-6 border-y border-white/15 py-6 sm:grid-cols-4">
              {[
                { v: "6", l: "Live execution tracks" },
                { v: "48–72h", l: "Mystery audit SLA" },
                { v: "45+", l: "Campus city hubs" },
                { v: "400+", l: "Business cases solved" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-[28px] font-medium text-white tabular-nums">{s.v}</div>
                  <div className="mt-0.5 text-[13px] font-normal text-white/60">{s.l}</div>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </section>
        <ScrollReveal><AuditMatrix onOpenOnboarding={openModal} /></ScrollReveal>
      </main>
      <Footer onOpenOnboarding={openModal} />
      <OnboardingModal isOpen={open} initialTrack={track} onClose={() => setOpen(false)} />
    </div>
  );
}
