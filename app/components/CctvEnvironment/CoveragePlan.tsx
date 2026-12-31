"use client";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type MouseEvent } from "react";
import { useLenis } from "@/app/components/common/Layout/LenisProvider";
import type { CoverageSection } from "./types";
import styles from "./CoveragePlan.module.css";

// Below 1024px the zones are an accordion
const SMALL = "(max-width: 1023px)";
const watchSmall = (onChange: () => void) => {
  const mq = window.matchMedia(SMALL);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

// Sample camera plan: selecting a camera on the plan (or a zone in the list) highlights its coverage.
// The plan SVG marks cameras with .pl-cm[data-z] and coverage cones with .pl-cv[data-z].
// Below 1024px: an accordion, one zone open at a time (the first one to start with), with the plan inside the open zone.
// The plan is in the page once; CSS order places it under the open zone's text.
export default function CoveragePlan({ data }: { data: CoverageSection }) {
  // undefined: nothing chosen yet (desktop: no zone highlighted; accordion: the first zone open)
  const [chosen, setChosen] = useState<string | null | undefined>(undefined);
  const small = useSyncExternalStore(watchSmall, () => window.matchMedia(SMALL).matches, () => false);
  const open = chosen === undefined ? "1" : chosen; // accordion
  const active = small ? open : (chosen ?? null); // highlighted on the plan
  const { scrollTo } = useLenis();
  const planRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const tapped = useRef<{ el: Element; top: number } | null>(null);

  useEffect(() => {
    planRef.current?.querySelectorAll<SVGElement>("[data-z]").forEach((el) => {
      el.classList.toggle("is-on", el.getAttribute("data-z") === active);
    });
  }, [active]);

  // Accordion: the plan moves to the zone just tapped, so first keep that zone's row where it was on the screen (no jump).
  // An opened zone then scrolls to the top of the screen (the header slides away), so its text and plan are in view.
  useLayoutEffect(() => {
    const t = tapped.current;
    tapped.current = null;
    if (!t) return;
    const moved = t.el.getBoundingClientRect().top - t.top;
    if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: "instant" });
    if (chosen) {
      const immediate = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollTo(t.el as HTMLElement, { offset: -12, immediate });
    }
  }, [chosen, scrollTo]);

  const toggle = (z: string | null) => {
    if (!z) return;
    const row = listRef.current?.children[Number(z) - 1];
    if (small && row) tapped.current = { el: row, top: row.getBoundingClientRect().top };
    setChosen(active === z ? null : z);
  };
  // On the plan: in the accordion, tapping the open zone's camera leaves the zone open (closing it would hide the plan)
  const pick = (z: string | null) => {
    if (!small || z !== active) toggle(z);
  };
  const camera = (e: MouseEvent | KeyboardEvent) => (e.target as Element).closest(".pl-cm")?.getAttribute("data-z") ?? null;
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const z = camera(e);
    if (z) {
      e.preventDefault();
      pick(z);
    }
  };

  return (
    <div className="mt-52 flex flex-col [overflow-anchor:none] lg:grid lg:items-start lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
      <figure
        style={{ "--o": Number(open) * 2 } as CSSProperties}
        className={`m-0 max-lg:order-(--o) max-lg:mb-4 ${open ? "flex" : "hidden lg:flex"} flex-col gap-3 overflow-hidden rounded-2xl border-[6px] border-[#f2f2f2] bg-white p-4 shadow-[0_24px_48px_-28px_rgba(17,74,159,0.35)]`}
      >
        <figcaption className="flex flex-wrap items-center justify-between gap-2">
          <b className="text-[18px] font-medium text-paragraph">{data.plan.title}</b>
          <span className="rounded-full bg-[#eef5ff] px-2.5 py-1 text-[13px] tracking-[0.04em] text-primary uppercase">{data.plan.badge}</span>
        </figcaption>
        {/* Clicks and keys on the cameras inside the SVG; the zone buttons are the accessible alternative */}
        <div
          ref={planRef}
          onClick={(e) => pick(camera(e))}
          onKeyDown={onKey}
          className={`${styles.plan} ${active ? styles.on : ""} flex flex-1 items-center rounded-[10px] bg-[#f2f2f9] p-2.5 md:max-lg:[&>svg]:mx-auto md:max-lg:[&>svg]:max-w-[460px]`}
          dangerouslySetInnerHTML={{ __html: data.plan.svg }}
        />
      </figure>
      <div className="max-lg:contents">
        <p className="mb-3 text-[14px] text-paragraph">{data.hint}</p>
        <ol ref={listRef} className="m-0 list-none p-0 max-lg:contents">
          {data.zones.map((z, i) => {
            const n = String(i + 1);
            const on = active === n;
            const isOpen = open === n;
            return (
              <li key={z.title} style={{ "--o": i * 2 + 1 } as CSSProperties} className={`max-lg:order-(--o) ${i ? "border-t border-[#efefef]" : ""}`}>
                <button
                  type="button"
                  {...(small ? { "aria-expanded": isOpen } : { "aria-pressed": on })}
                  onClick={() => toggle(n)}
                  className={`grid w-full cursor-pointer grid-cols-[42px_1fr_24px] items-center gap-x-4 lg:grid-cols-[42px_1fr] lg:items-start rounded-xl p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    on ? "bg-[#eef5ff] my-2 shadow-[inset_3px_0_0_#114a9f]" : "hover:bg-[#f8f9fd]"
                  }`}
                >
                  <span aria-hidden="true" className="flex size-[42px] items-center justify-center rounded-lg bg-primary text-[16px] font-medium text-white">
                    {n}
                  </span>
                  <span className="max-lg:contents">
                    <b className="block text-[20px] leading-[1.4] font-medium tracking-[-0.03em] text-paragraph">{z.title}</b>
                    <span className={`mt-1 text-[16px] max-lg:order-1 max-lg:col-span-2 max-lg:col-start-2 lg:block ${isOpen ? "block" : "hidden"} leading-[1.55] text-paragraph 3xl:text-[18px] 3xl:leading-[1.445]`}>
                      <strong className="font-medium text-primary">{z.verb}</strong> {z.text}
                    </span>
                  </span>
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
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
