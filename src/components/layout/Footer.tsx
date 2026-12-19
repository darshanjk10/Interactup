"use client";

import React from "react";
import Link from "next/link";
import { AirLogoMark, ArrowUpRightIcon } from "@/components/icons/CustomIcons";
import { OnboardingTrackType } from "@/types/interactup";

interface FooterProps {
  onOpenOnboarding?: (track: OnboardingTrackType) => void;
}

export function Footer({ onOpenOnboarding }: FooterProps) {
  return (
    <footer className="bg-black/30 backdrop-blur-xl border-t border-white/12 text-white">
      <div className="mx-auto max-w-[1150px] px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <AirLogoMark className="w-7 h-5 text-white" />
              <span className="text-[16px] font-medium">InteractUp</span>
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.6] text-white/65">
              A 100% free global public speaking, debate &amp; leadership community spanning 6,000+ members and 45+ premier campuses.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="https://www.interactup.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-air inline-flex items-center gap-1.5 px-4 py-2"
              >
                Official Site <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onOpenOnboarding?.("campus")}
                className="btn-haze-air border-white px-4 py-2 cursor-pointer"
              >
                Launch Chapter
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[12px] uppercase tracking-wider text-white/45">Routes</p>
            <ul className="mt-3 space-y-2.5 text-[14px] text-white/80">
              <li><Link href="/programs" className="hover:text-white">13 Ecosystems</Link></li>
              <li><Link href="/live-projects" className="hover:text-white">Live Projects &amp; SLAs</Link></li>
              <li><Link href="/campuses" className="hover:text-white">Campus Chapters</Link></li>
              <li><Link href="/impact" className="hover:text-white">National Impact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[12px] uppercase tracking-wider text-white/45">Direct Desk</p>
            <p className="mt-3 text-[14px] text-white/80">
              WhatsApp Community Desk: <span className="text-white">+91 83838 48516</span>
            </p>
            <p className="mt-2 text-[14px] text-white/65">
              University Immersion: New Delhi Edition (2–7 Days)
            </p>
            <p className="mt-6 text-[13px] text-white/45">
              © 2026 InteractUp Community. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
