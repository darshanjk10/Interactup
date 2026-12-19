"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  sheenColor?: string;
  fullHeight?: boolean;
}

/**
 * Restrained flat Air hover surface:
 * subtle 1.6deg damped depth + hairline border illuminate on cursor move.
 * Set fullHeight={false} inside stacked vertical lists to avoid blank gaps.
 */
export function TiltCard3D({
  children,
  className = "",
  intensity = 1.6,
  sheenColor = "rgba(255, 255, 255, 0.14)",
  fullHeight = true,
}: TiltCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const safeIntensity = Math.min(intensity, 1.8);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [safeIntensity, -safeIntensity]),
    { stiffness: 220, damping: 32, mass: 0.65 }
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-safeIntensity, safeIntensity]),
    { stiffness: 220, damping: 32, mass: 0.65 }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const backgroundSheen = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(360px circle at ${x}% ${y}%, ${sheenColor}, transparent 62%)`
  );

  return (
    <div style={{ perspective: 1400 }} className={fullHeight ? "h-full" : "w-full"}>
      <motion.div
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative ${fullHeight ? "h-full" : "w-full"} overflow-hidden will-change-transform ${className}`}
      >
        <motion.div
          aria-hidden="true"
          style={{
            background: backgroundSheen,
            opacity: hovered ? 1 : 0,
          }}
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        />
        <div className={`relative z-20 ${fullHeight ? "h-full" : "w-full"}`}>{children}</div>
      </motion.div>
    </div>
  );
}
