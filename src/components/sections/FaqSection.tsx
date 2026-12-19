"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ_ITEMS } from "@/data/galleryAndFaq";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section className="bg-transparent py-24">
      <div className="mx-auto max-w-[1150px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#426188]">
              Chapter 08 — FAQ
            </p>
            <h2 className="mt-2 text-[34px] font-medium leading-[1.08] text-white sm:text-[46px]">
              Common{" "}
              <span className="font-cursive-air text-[44px] sm:text-[58px] text-white">
                questions.
              </span>
            </h2>
            <p className="mt-4 text-[15px] font-normal leading-[1.6] text-white/65">
              Everything you need to know about joining InteractUp&apos;s free student cohorts, campus chapters, and live corporate projects.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/15 border-y border-white/15">
            {FAQ_ITEMS.map((faq) => {
              const open = faq.id === openId;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? "" : faq.id)}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer"
                  >
                    <span
                      className={`text-[18px] font-medium transition-colors duration-200 sm:text-[20px] ${
                        open ? "text-white" : "text-white/80 group-hover:text-white"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ duration: 0.22 }}
                      className={`shrink-0 text-[22px] leading-none ${
                        open ? "text-[#2b7fff]" : "text-white/55"
                      }`}
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 max-w-2xl text-[16px] font-normal leading-[1.6] text-white/72">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
