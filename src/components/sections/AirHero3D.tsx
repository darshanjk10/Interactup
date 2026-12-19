"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { OnboardingTrackType } from "@/types/interactup";

const GlassRibbonHero3D = dynamic(
  () => import("@/components/three/GlassRibbonHero3D").then((m) => m.GlassRibbonHero3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-44 w-44 rounded-full border border-white/25 bg-white/5" />
      </div>
    ),
  }
);

interface AirHero3DProps {
  onOpenOnboarding?: (track: OnboardingTrackType) => void;
}

export function AirHero3D({ onOpenOnboarding }: AirHero3DProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const ribbonY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const ribbonScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const ribbonOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.35, 0]);

  const copyY = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  const scrollToDoors = () => {
    document.getElementById("audience-doors")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToBooth = () => {
    document.getElementById("speaker-booth")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="air-sky-canvas relative flex min-h-[100vh] w-full flex-col justify-between overflow-hidden pt-[84px]"
    >
      {/* Signature Full-bleed Floating 3D Liquid Glass Sculpture */}
      <motion.div
        style={{ y: ribbonY, scale: ribbonScale, opacity: ribbonOpacity }}
        className="pointer-events-auto absolute inset-0 z-10 h-full w-full will-change-transform"
      >
        <GlassRibbonHero3D />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1150px] items-center justify-between px-6 pt-6"
      >
        <span className="font-mono-air text-[12px] uppercase text-white/75">
          Chapter 01 — Overview
        </span>
        <span className="font-mono-air text-[12px] uppercase text-white/75">
          6,000+ Members • 45+ Campuses
        </span>
      </motion.div>

      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="pointer-events-none relative z-20 mx-auto mt-auto max-w-[1150px] px-6 pb-16 pt-28 text-center will-change-transform"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-[44px] font-medium leading-[1.02] tracking-tight text-white sm:text-[64px] md:text-[78px]"
        >
          Human ambition,{" "}
          <span className="font-cursive-air text-[58px] sm:text-[82px] md:text-[100px] text-white">
            live
          </span>{" "}
          scale.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-5 max-w-xl text-[16px] font-normal leading-[1.5] text-white/85 sm:text-[18px]"
        >
          India&apos;s 100% free global public speaking, leadership, and live-execution ecosystem—built for students, campuses, corporates, and builders.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={scrollToDoors}
            className="btn-haze-air border-white px-6 py-3 cursor-pointer"
          >
            Choose Your Door ↓
          </button>
          <button
            type="button"
            onClick={scrollToBooth}
            className="btn-ghost-air px-6 py-3 cursor-pointer"
          >
            Try 30s Speaker Booth
          </button>
          {onOpenOnboarding && (
            <button
              type="button"
              onClick={() => onOpenOnboarding("student")}
              className="link-signal-air ml-1 text-[16px] cursor-pointer"
            >
              Join free
            </button>
          )}
        </motion.div>

        <p className="mt-10 text-[13px] font-medium text-white/65">
          Move cursor to sculpt the glass • Scroll to open 01 / Students → 04 / Builders
        </p>
      </motion.div>
    </section>
  );
}
