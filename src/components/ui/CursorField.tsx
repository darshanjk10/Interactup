"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Subtle global cursor-reactive optical light field.
 * Gives every movement across the canvas a refined atmospheric reflection.
 */
export function CursorField() {
  const [visible, setVisible] = useState(false);
  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);

  const x = useSpring(rawX, { stiffness: 180, damping: 28, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28, mass: 0.45 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX - 240);
      rawY.set(e.clientY - 240);
      if (!visible) setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [rawX, rawY, visible]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, opacity: visible ? 1 : 0 }}
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[480px] w-[480px] rounded-full transition-opacity duration-500 will-change-transform hidden md:block"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(195,222,255,0.09)_0%,rgba(66,97,136,0.04)_38%,transparent_70%)]" />
    </motion.div>
  );
}
