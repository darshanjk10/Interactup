"use client";

import React from "react";
import { CloseIcon } from "@/components/icons/CustomIcons";
import { GalleryItem } from "@/types/interactup";

export function SessionBriefModal({
  item,
  onClose,
}: {
  item: GalleryItem | null;
  onClose: () => void;
}) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-lg haze-island p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close session brief"
          className="absolute right-5 top-5 rounded-[8px] border border-black/15 p-1.5 text-[#1b1b1b] cursor-pointer"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        <span className="text-[12px] text-[#2b7fff]">{item.category}</span>
        <h3 className="mt-2 text-[24px] font-medium leading-[1.2] text-[#1b1b1b]">{item.title}</h3>
        <p className="mt-2.5 text-[14px] text-[#1b1b1b]/75">{item.summary}</p>

        <ul className="mt-5 space-y-2 border-t border-black/10 pt-4 text-[14px] text-[#1b1b1b]">
          {item.takeaways.map((t, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2b7fff]" />
              <span>{t}</span>
            </li>
          ))}
        </ul>

        <button type="button" onClick={onClose} className="btn-haze-air mt-6 px-5 py-2 cursor-pointer">
          Close brief
        </button>
      </div>
    </div>
  );
}
