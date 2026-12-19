"use client";

import React, { useState } from "react";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { OnboardingTrackType } from "@/types/interactup";

export function ClosingIntake() {
  const [track, setTrack] = useState<OnboardingTrackType>("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [goal, setGoal] = useState("");
  const [receiptId, setReceiptId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReceiptId(`IU-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <section className="bg-transparent py-28">
      <div className="mx-auto max-w-[760px] px-6 text-center">
        <h2 className="text-[36px] font-medium leading-[1.05] text-white sm:text-[56px]">
          Give your voice space to{" "}
          <span className="font-cursive-air text-[48px] sm:text-[72px] text-white">
            breathe.
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[15px] text-white/80">
          Join InteractUp&apos;s free student cohorts, launch a campus chapter, or commission a Pan-India live audit.
        </p>

        <div className="mt-10 text-left">
          <TiltCard3D intensity={1.4} className="haze-island p-6 sm:p-8">
            {!receiptId ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {(["student", "campus", "corporate"] as OnboardingTrackType[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTrack(t)}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium cursor-pointer ${
                        track === t ? "bg-[#1b1b1b] text-white" : "bg-black/5 text-[#1b1b1b]"
                      }`}
                    >
                      {t === "student" ? "Student / Builder" : t === "campus" ? "Campus Chapter" : "Corporate Audit"}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    placeholder="Full name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-[4px] border border-[#1b1b1b]/20 bg-[#f5f5f5] px-3 py-2.5 text-[16px] text-[#1b1b1b] hover:border-[#1b1b1b] focus:border-[#000000] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-[4px] border border-[#1b1b1b]/20 bg-[#f5f5f5] px-3 py-2.5 text-[16px] text-[#1b1b1b] hover:border-[#1b1b1b] focus:border-[#000000] focus:outline-none"
                  />
                </div>

                <input
                  required
                  type="text"
                  placeholder="City / Hub (e.g. Delhi NCR, Bengaluru, Mumbai) *"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-[4px] border border-[#1b1b1b]/20 bg-[#f5f5f5] px-3 py-2.5 text-[16px] text-[#1b1b1b] hover:border-[#1b1b1b] focus:border-[#000000] focus:outline-none"
                />

                <textarea
                  required
                  rows={2}
                  placeholder="What would you like to explore or build?"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full rounded-[4px] border border-[#1b1b1b]/20 bg-[#f5f5f5] px-3 py-2.5 text-[16px] text-[#1b1b1b] hover:border-[#1b1b1b] focus:border-[#000000] focus:outline-none"
                />

                <button
                  type="submit"
                  className="btn-haze-air w-full bg-[#1b1b1b] text-white border-[#1b1b1b] py-3 cursor-pointer"
                >
                  Request Cohort Invite
                </button>
              </form>
            ) : (
              <div className="py-4 text-center">
                <p className="text-[12px] text-[#2b7fff]">Application logged</p>
                <p className="mt-2 text-[26px] font-medium text-[#1b1b1b]">{receiptId}</p>
                <p className="mt-2 text-[14px] text-[#1b1b1b]/75">
                  Thank you, {name}. Our National Committee desk will reach out to {email} within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setReceiptId(null)}
                  className="btn-haze-air mt-5 px-5 py-2 cursor-pointer"
                >
                  Submit another
                </button>
              </div>
            )}
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
