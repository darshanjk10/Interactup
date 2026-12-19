"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function PosterStatement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0.25, 1, 1, 0.3]);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-transparent py-24 md:py-32"
    >
      <motion.div
        style={{ y, opacity }}
        className="mx-auto w-full max-w-[1150px] px-6 text-center will-change-transform"
      >
        <p className="font-compressed-air flex flex-col items-center gap-3 sm:gap-5 text-[clamp(40px,9vw,128px)] leading-[1.05] text-white select-none">
          <span>SPEAK IT ONCE.</span>
          <span>
            <span className="text-[#426188]">LEAD</span> EVERYWHERE.
          </span>
        </p>
      </motion.div>
    </section>
  );
}
