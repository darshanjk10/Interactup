"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Pure photographic floating sky atmosphere inspired by air.inc.
 * Continuous ambient drift + scroll parallax + subtle pointer counter-parallax,
 * with flat monochrome depth overlay (no vivid UI gradients).
 */
export function FloatingAtmosphere() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 26,
    restDelta: 0.001,
  });

  const skyY = useTransform(smoothProgress, [0, 1], ["0%", "-12%"]);
  const skyScale = useTransform(smoothProgress, [0, 0.5, 1], [1.02, 1.08, 1.03]);
  const veilOpacity = useTransform(smoothProgress, [0, 0.28, 0.72, 1], [0.22, 0.72, 0.82, 0.45]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 45, damping: 24 });
  const py = useSpring(my, { stiffness: 45, damping: 24 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * -22);
      my.set((e.clientY / window.innerHeight - 0.5) * -14);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#000000]"
    >
      <motion.div
        style={{ y: skyY, scale: skyScale, x: px }}
        className="absolute -inset-x-[5%] -top-[5%] h-[126vh] will-change-transform"
      >
        <motion.div style={{ y: py }} className="animate-sky-drift h-full w-full">
          <div
            className="h-full w-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url("/images/air-sky-backdrop.png")' }}
          />
        </motion.div>
      </motion.div>

      {/* Flat atmospheric darkness veil — no chromatic gradients */}
      <motion.div
        style={{ opacity: veilOpacity }}
        className="absolute inset-0 bg-[#000000]"
      />
    </div>
  );
}
