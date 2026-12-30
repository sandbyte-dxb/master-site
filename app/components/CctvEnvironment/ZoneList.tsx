"use client";
import { useId, useState } from "react";
import type { ZonesSection } from "./types";

// Numbered camera zones. Below 1024px: an accordion, one zone open at a time (the first one to start with).
// From 1024px: a plain list with every text showing. The closed texts stay in the page HTML.
export default function ZoneList({ zones, textClass = "" }: { zones: ZonesSection["zones"]; textClass?: string }) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ol className="m-0 list-none p-0">
      {zones.map((z, i) => {
        const isOpen = open === i;
        return (
          <li key={z.n} className={`${i ? "border-t border-[#efefef] py-4" : "pb-4"} lg:grid lg:grid-cols-[42px_1fr] lg:gap-x-4`}>
            <div className="relative grid grid-cols-[42px_1fr_24px] items-center gap-x-4 lg:contents">
              <span aria-hidden="true" className="flex size-[42px] items-center justify-center rounded-lg bg-primary text-[16px] font-medium text-white lg:row-span-2">
                {z.n}
              </span>
              <div className="max-lg:flex max-lg:flex-wrap max-lg:items-center max-lg:gap-x-3 max-lg:gap-y-1">
                <b className="text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-paragraph">{z.title}</b>{" "}
                <span
                  className={`inline-flex lg:ml-2 rounded-full border px-2.5 py-0.5 align-[3px] text-[13px] leading-[1.5] ${
                    z.strong ? "border-primary bg-primary text-white" : "border-[#c7d9fb] bg-white text-primary"
                  }`}
                >
                  {z.tag}
                </span>
              </div>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`size-6 text-primary transition-transform duration-300 lg:hidden ${isOpen ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
              {/* Covers the whole row, so a tap anywhere on it opens the zone */}
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${uid}-${i}`}
                aria-label={`${z.title}, ${z.tag}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
              />
            </div>
            <div
              id={`${uid}-${i}`}
              className={`grid transition-[grid-template-rows,visibility] duration-300 lg:visible lg:col-start-2 lg:grid-rows-[1fr] ${
                isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className={`pt-2 pl-[58px] text-[16px] leading-[1.55] text-paragraph lg:pt-1 lg:pl-0 ${textClass}`}>{z.text}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
