"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AirHero3D } from "@/components/sections/AirHero3D";
import { AudienceDoors } from "@/components/sections/AudienceDoors";
import { PosterStatement } from "@/components/sections/PosterStatement";
import { SpeakerBooth } from "@/components/interactive/SpeakerBooth";
import { AuditMatrix } from "@/components/sections/AuditMatrix";
import { EcosystemGrid } from "@/components/sections/EcosystemGrid";
import { CampusImmersion } from "@/components/sections/CampusImmersion";
import { ExperienceGallery } from "@/components/sections/ExperienceGallery";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingIntake } from "@/components/sections/ClosingIntake";
import { OnboardingModal } from "@/components/modals/OnboardingModal";
import { SessionBriefModal } from "@/components/modals/SessionBriefModal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GalleryItem, OnboardingTrackType } from "@/types/interactup";

export default function HomePage() {
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [onboardingTrack, setOnboardingTrack] = useState<OnboardingTrackType>("student");
  const [selectedSession, setSelectedSession] = useState<GalleryItem | null>(null);

  const openOnboarding = (track: OnboardingTrackType) => {
    setOnboardingTrack(track);
    setOnboardingOpen(true);
  };

  return (
    <div className="min-h-screen bg-transparent text-white">
      <Navbar onOpenOnboarding={openOnboarding} />

      <main>
        <AirHero3D onOpenOnboarding={openOnboarding} />
        <AudienceDoors onOpenOnboarding={openOnboarding} />
        <PosterStatement />
        <ScrollReveal><SpeakerBooth /></ScrollReveal>
        <ScrollReveal><AuditMatrix onOpenOnboarding={openOnboarding} /></ScrollReveal>
        <ScrollReveal><EcosystemGrid onOpenOnboarding={openOnboarding} /></ScrollReveal>
        <ScrollReveal><CampusImmersion onOpenOnboarding={openOnboarding} /></ScrollReveal>
        <ScrollReveal><ExperienceGallery onSelectSession={setSelectedSession} /></ScrollReveal>
        <ScrollReveal><FaqSection /></ScrollReveal>
        <ScrollReveal><ClosingIntake /></ScrollReveal>
      </main>

      <Footer onOpenOnboarding={openOnboarding} />
      <OnboardingModal isOpen={onboardingOpen} initialTrack={onboardingTrack} onClose={() => setOnboardingOpen(false)} />
      <SessionBriefModal item={selectedSession} onClose={() => setSelectedSession(null)} />
    </div>
  );
}
