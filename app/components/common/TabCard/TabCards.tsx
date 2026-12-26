// Index.tsx
"use client";

import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import Cta from "@/app/components/common/Cta";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Card from "./Card";
import { useState, useRef, useEffect, useCallback } from "react";

export interface incards {
  id?: string;
  title?: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  image: string;
  alt?: string; // optional alt text for the image; falls back to titleLine1
  highlighted?: boolean;
  url?: string;
  href?: string;
}

export interface carddata {
  id: string;
  label: string;
  cards: incards[];
}

export interface ctatype {
  title?: string;
  description?: string;
  button: string;
  href?: string;
  background?: string; 
}

export interface FeatureItem {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  cardData: carddata[];
  cta?: ctatype;
}

interface dataProps {
  data: FeatureItem;
  gridcount?: "2" | "3" | "4" | "5" | "6";
  subtitleClass?: string;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  classdesc?:string;
  sectionId?: string;
}

export default function Index({ data, gridcount, variant, subtitleClass, classdesc, sectionId }: dataProps) {
  const [activeTab, setActiveTab] = useState(data.cardData[0].id);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [endSpace, setEndSpace] = useState(0); // phones/tablets: room after the last tab so it can scroll to the left edge
  const scrollRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeSolution = data.cardData.find((tab) => tab.id === activeTab) ?? data.cardData[0];

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 1);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);

    // Below 1024px, when the tabs overflow the row, add space after the last tab (row width minus the tab
    // and the 12px gap), so any clicked tab, the last one included, can move to the left edge
    const tabs = tabRefs.current.filter(Boolean) as HTMLButtonElement[];
    const last = tabs[tabs.length - 1];
    if (!last) return;
    const lastRight = last.getBoundingClientRect().right - el.getBoundingClientRect().left + el.scrollLeft;
    const small = window.matchMedia("(max-width: 1023px)").matches;
    setEndSpace(small && lastRight > el.clientWidth + 1 ? Math.max(0, el.clientWidth - last.offsetWidth - 12) : 0);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll, data.cardData]);

  const scrollByAmount = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.6;
    el.scrollBy({ left: direction === "next" ? amount : -amount, behavior: "smooth" });
  };

  // When a tab is clicked, if it's sitting flush against the visible
  // left/right edge of the scroll container (with more tabs further in
  // that direction), nudge the scroll so the neighboring tab peeks into
  // view too — "moves it one position over" instead of leaving it pinned
  // at the very edge.
  const scrollTabIntoView = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;

    const buttons = tabRefs.current;
    const activeBtn = buttons[index];
    if (!activeBtn) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();

    const GAP = 12; // roughly matches gap-3 / 2xl:gap-7.5 buffer, tweak as needed

    // Below 1024px: move the clicked tab to the left edge of the row (the arrows sit above the row, so none covers it);
    // the space after the last tab (endSpace) lets the last tab reach the left edge too
    if (window.matchMedia("(max-width: 1023px)").matches) {
      const target = container.scrollLeft + (btnRect.left - containerRect.left);
      container.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
      return;
    }

    // Loop backward/forward through neighbors to find the adjacent tab,
    // since we need its width to know how much extra scroll to add.
    const findNeighbor = (dir: -1 | 1) => {
      for (let i = index + dir; i >= 0 && i < buttons.length; i += dir) {
        if (buttons[i]) return buttons[i];
      }
      return null;
    };

    const isFlushRight = btnRect.right >= containerRect.right - 1;
    const isFlushLeft = btnRect.left <= containerRect.left + 1;

    if (isFlushRight) {
      const nextTab = findNeighbor(1);
      if (nextTab) {
        const nextWidth = nextTab.getBoundingClientRect().width;
        container.scrollBy({ left: nextWidth + GAP, behavior: "smooth" });
      }
    } else if (isFlushLeft) {
      const prevTab = findNeighbor(-1);
      if (prevTab) {
        const prevWidth = prevTab.getBoundingClientRect().width;
        container.scrollBy({ left: -(prevWidth + GAP), behavior: "smooth" });
      }
    }
  };

  // Phones and tablets: the arrows above the tabs switch to the previous / next tab and move it to the left of the row
  const activeIndex = Math.max(0, data.cardData.findIndex((tab) => tab.id === activeTab));
  const stepTab = (dir: "prev" | "next") => {
    const index = activeIndex + (dir === "next" ? 1 : -1);
    const tab = data.cardData[index];
    if (!tab) return;
    setActiveTab(tab.id);
    requestAnimationFrame(() => scrollTabIntoView(index));
  };

  const handleTabClick = (tabId: string, index: number) => {
    setActiveTab(tabId);
    // Wait a tick so layout/active-state styling settles before measuring.
    requestAnimationFrame(() => scrollTabIntoView(index));
  };

  return (
    <section id={sectionId} className="bg-white py-82 rounded-2xl scroll-mt-24">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        {/* Phones and tablets: prev / next arrows in a row above the tabs (top right), so they never cover a tab;
            each click opens the previous / next tab */}
        {(canScrollPrev || canScrollNext) && (
          <div className="lg:hidden mt-52 flex items-center justify-end gap-2">
            {(["prev", "next"] as const).map((dir) => {
              const enabled = dir === "prev" ? activeIndex > 0 : activeIndex < data.cardData.length - 1;
              const Arrow = dir === "prev" ? ArrowLeft : ArrowRight;
              return (
                <button
                  key={dir}
                  type="button"
                  onClick={() => stepTab(dir)}
                  disabled={!enabled}
                  aria-label={dir === "prev" ? "Previous tab" : "Next tab"}
                  className="cursor-pointer w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-[0px_0px_7px_1px_#dcd9d9] transition-opacity disabled:opacity-40 disabled:cursor-default"
                >
                  <Arrow className="w-7 h-7 text-primary" strokeWidth={1} />
                </button>
              );
            })}
          </div>
        )}

        <div className={`group relative mb-4 2xl:mb-10.5 ${canScrollPrev || canScrollNext ? "mt-3 lg:mt-52" : "mt-52"} overflow-hidden rounded-[32px]`}>
          {canScrollPrev && (
            <div className="hidden lg:block">
              <div className="hidden lg:block absolute w-[15%] h-full left-0 top-0 blur-lg bg-[linear-gradient(270deg,#ffffff8f_3.29%,#ffffff_23.29%,#ffffffde_94.24%)] transition-opacity duration-300 group-hover:opacity-0"></div>
              <button
                type="button"
                onClick={() => scrollByAmount("prev")}
                aria-label="Previous tabs"
                className="cursor-pointer absolute left-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 3xl:w-[49px] 3xl:h-[49px] rounded-full bg-white flex items-center justify-center shadow-[0px_0px_7px_1px_#dcd9d9] hover:border-primary transition-colors"
              >
                <ArrowLeft className="w-7 h-7 text-primary" strokeWidth={1} />
              </button>
            </div>
          )}

          <div
            ref={scrollRef}
            className="flex flex-nowrap overflow-x-auto gap-3 2xl:gap-7.5 scrollbar-hide scroll-smooth"
          >
            {data.cardData.map((tab, index) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  onClick={() => handleTabClick(tab.id, index)}
                  className={`shrink-0 px-3 lg:px-5 2xl:px-8 py-2 lg:py-3 2xl:px-8 2xl:py-4 3xl:py-[21.8px] tracking-[-3%] rounded-full font-medium text-18 lg:text-24 !leading-[1.25] transition-colors border cursor-pointer hover:bg-primary/75 hover:text-white hover:border-primary/75 ${
                    isActive
                      ? "bg-primary text-white border-primary z-10"
                      : "bg-white text-paragraph border-[#D3D3D3] hover:border-[#D3D3D3]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            {endSpace > 0 && <div aria-hidden="true" className="shrink-0 lg:hidden" style={{ width: endSpace }} />}
          </div>

          {canScrollNext && (
            <div className="hidden lg:block">
              <div className="hidden lg:block absolute w-[15%] h-full -right-2 top-0 blur-lg bg-[linear-gradient(90deg,#ffffff8f_3.29%,#ffffff_23.29%,#ffffffde_94.24%)] transition-opacity duration-300 group-hover:opacity-0"></div>
              <button
                type="button"
                onClick={() => scrollByAmount("next")}
                aria-label="Next tabs"
                className="atst cursor-pointer absolute right-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 3xl:w-[49px] 3xl:h-[49px] rounded-full bg-white flex items-center justify-center shadow-[0px_0px_7px_1px_#dcd9d9] hover:border-primary transition-colors"
              >
                <ArrowRight className="w-7 h-7 text-primary" strokeWidth={1} />
              </button>
            </div>
          )}
        </div>

        {/* Card renders the active tab's product cards, not the CTA */}
        <Card data={activeSolution.cards} gridcount={gridcount} />

        {/* Cta renders separately, guarded since data.cta is optional */}
        {data.cta && <div className="mt-52 3xl:mt-[68px]"><Cta items={data.cta} classdesc={classdesc}/></div>}
      </div>
    </section>
  );
}