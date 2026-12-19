"use client";

import React, { useEffect, useState } from "react";
import { CloseIcon } from "@/components/icons/CustomIcons";
import { OnboardingTrackType } from "@/types/interactup";

interface OnboardingModalProps {
  isOpen: boolean;
  initialTrack: OnboardingTrackType;
  onClose: () => void;
}

export function OnboardingModal({ isOpen, initialTrack, onClose }: OnboardingModalProps) {
  const [track, setTrack] = useState<OnboardingTrackType>(initialTrack);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [receipt, setReceipt] = useState<string | null>(null);

  useEffect(() => {
    setTrack(initialTrack);
    setReceipt(null);
  }, [initialTrack, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-lg haze-island p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 rounded-[8px] border border-black/15 p-1.5 text-[#1b1b1b] cursor-pointer"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        <span className="text-[12px] text-[#2b7fff]">InteractUp Intake</span>
        <h2 className="mt-1 text-[26px] font-medium text-[#1b1b1b]">
          {receipt ? `Receipt ${receipt}` : "Join or partner with us"}
        </h2>

        {!receipt ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setReceipt(`IU-2026-${Math.floor(1000 + Math.random() * 9000)}`);
            }}
            className="mt-5 space-y-3.5"
          >
            <div className="flex flex-wrap gap-1.5">
              {(["student", "campus", "corporate"] as OnboardingTrackType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTrack(t)}
                  className={`rounded-full px-3 py-1 text-[12px] font-medium cursor-pointer ${
                    track === t ? "bg-[#1b1b1b] text-white" : "bg-black/5 text-[#1b1b1b]"
                  }`}
                >
                  {t === "student" ? "Student" : t === "campus" ? "Campus Chapter" : "Corporate Audit"}
                </button>
              ))}
            </div>
            <input required placeholder="Full name *" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-[4px] border border-black/10 bg-white px-3 py-2.5 text-[15px] text-[#1b1b1b]" />
            <input required type="email" placeholder="Email address *" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-[4px] border border-black/10 bg-white px-3 py-2.5 text-[15px] text-[#1b1b1b]" />
            <input required placeholder="City hub *" value={city} onChange={(e) => setCity(e.target.value)} className="w-full rounded-[4px] border border-black/10 bg-white px-3 py-2.5 text-[15px] text-[#1b1b1b]" />
            <button type="submit" className="btn-haze-air w-full bg-[#1b1b1b] text-white border-[#1b1b1b] py-2.5 cursor-pointer">
              Generate Receipt ID
            </button>
          </form>
        ) : (
          <div className="mt-4">
            <p className="text-[14px] text-[#1b1b1b]/75">
              Logged for <strong>{name}</strong> ({track}). Our desk will reply to <strong>{email}</strong> shortly.
            </p>
            <button type="button" onClick={onClose} className="btn-haze-air mt-5 px-5 py-2 cursor-pointer">
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
