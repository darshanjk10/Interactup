"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AirLogoMark, CloseIcon } from "@/components/icons/CustomIcons";
import { OnboardingTrackType } from "@/types/interactup";

interface NavbarProps {
  onOpenOnboarding?: (track: OnboardingTrackType) => void;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Live Projects", href: "/live-projects" },
  { label: "Campuses", href: "/campuses" },
  { label: "Impact", href: "/impact" },
];

export function Navbar({ onOpenOnboarding }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentHighlight = hoveredHref ?? pathname;

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 pointer-events-none">
      <motion.div
        animate={{
          width: scrolled ? "min(1060px, 100%)" : "min(1150px, 100%)",
          backgroundColor: scrolled
            ? "rgba(0, 0, 0, 0.78)"
            : "rgba(0, 0, 0, 0.42)",
          borderColor: scrolled
            ? "rgba(255, 255, 255, 0.22)"
            : "rgba(255, 255, 255, 0.14)",
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto flex h-[64px] items-center justify-between gap-4 rounded-[12px] border px-4 sm:px-6 backdrop-blur-md"
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-white transition-opacity duration-200 hover:opacity-85"
        >
          <AirLogoMark className="h-5 w-6 text-white transition-transform duration-300 group-hover:scale-105" />
          <span className="text-[16px] font-medium tracking-tight text-white">
            InteractUp
          </span>
        </Link>

        {/* Smooth Sliding Hover Indicator */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            const highlighted = currentHighlight === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                className="relative px-3.5 py-2 text-[14px] font-medium transition-colors duration-200"
              >
                {highlighted && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    className={`absolute inset-0 rounded-[8px] border ${
                      active
                        ? "border-white/30 bg-white/10"
                        : "border-white/15 bg-white/[0.06]"
                    }`}
                  />
                )}
                <span
                  className={`relative z-10 flex items-center gap-1.5 transition-colors duration-200 ${
                    highlighted || active ? "text-white" : "text-white/75"
                  }`}
                >
                  {active && (
                    <span className="h-1 w-1 rounded-full bg-[#2b7fff]" />
                  )}
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenOnboarding?.("corporate")}
            className="btn-ghost-air px-4 py-2 text-[14px] cursor-pointer"
          >
            Partner With Us
          </button>
          <button
            type="button"
            onClick={() => onOpenOnboarding?.("student")}
            className="btn-haze-air border-white px-4 py-2 text-[14px] cursor-pointer"
          >
            Join Free
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          className="lg:hidden btn-ghost-air px-3.5 py-1.5 text-[14px] cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </motion.div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto absolute top-[82px] left-4 right-4 lg:hidden rounded-[12px] border border-white/20 bg-[#000000]/95 p-5 text-white backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-3">
              <span className="text-[14px] font-medium text-white/80">
                Navigate InteractUp
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-[8px] border border-white/25 p-1.5 text-white hover:bg-white/10"
                aria-label="Close Menu"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-[8px] px-3 py-2.5 text-[16px] font-medium transition-colors ${
                    pathname === item.href
                      ? "bg-[#f5f5f5] text-[#1b1b1b]"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2 border-t border-white/15 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOnboarding?.("corporate");
                }}
                className="btn-ghost-air w-full py-2.5"
              >
                Partner With Us
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOnboarding?.("student");
                }}
                className="btn-haze-air w-full border-white py-2.5"
              >
                Join Free
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
