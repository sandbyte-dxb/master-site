"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface itemkey {
  id: string;
  title: string;
  label:string;
  description: string;
  image: string;
  alt?: string; // optional alt text for the image; falls back to the title
}

export interface TabGroup {
  id: string;
  label: string;
  items: itemkey[];
}

export interface frdata {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  tab?: boolean;
  items?: itemkey[]; // used when tab is false/undefined
  tabData?: TabGroup[]; // used when tab is true
}

interface IconbgCardGridProps {
  data: frdata;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

function CardGrid({ items }: { items: itemkey[] }) {
  return (
    <div className="  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6">
      {items.map((item, i) => (
        <div key={i}>
          <div className="relative w-full aspect-[5.309/3] overflow-hidden">
            {item.image && (
              <Image
                src={item.image}
                alt={item.alt || item.title}
                fill
                className="object-cover"
              />
            )}
          </div>
          <p className="mt-4 text-primary font-light text-18 2xl:!leading-[1.778]">{item.label}</p>
          <h3 className="text-27 font-medium tracking-[-3%] !leading-[1.2967] text-primary mb-2">
            {item.title}
          </h3>
          <p className="text-paragraph text-18 ">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export default function TabImageCard({
  data,
  variant,
  subtitleClass,
}: IconbgCardGridProps) { 

  return (
    <section className="bg-white rounded-2xl py-82">
      <div className="container">
        <SectionHeader data={data} subtitleClass={subtitleClass} variant={variant} />

        {data.tabData && data.tabData.length > 0 && <ImageCardTabs tabData={data.tabData} />}
      </div>
    </section>
  );
}

function ImageCardTabs({ tabData }: { tabData: TabGroup[] }) {
  const [activeTab, setActiveTab] = useState(tabData[0].id);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [endSpace, setEndSpace] = useState(0); // phones/tablets: room after the last tab so it can scroll to the left edge
  const scrollRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeGroup = tabData.find((tab) => tab.id === activeTab) ?? tabData[0];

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
  }, [checkScroll, tabData]);

  const scrollByAmount = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.6;
    el.scrollBy({ left: direction === "next" ? amount : -amount, behavior: "smooth" });
  };

  const scrollTabIntoView = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;

    const buttons = tabRefs.current;
    const activeBtn = buttons[index];
    if (!activeBtn) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const GAP = 12;

    // Below 1024px: move the clicked tab to the left edge of the row (the arrows sit above the row, so none covers it);
    // the space after the last tab (endSpace) lets the last tab reach the left edge too
    if (window.matchMedia("(max-width: 1023px)").matches) {
      const target = container.scrollLeft + (btnRect.left - containerRect.left);
      container.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
      return;
    }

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

  const handleTabClick = (tabId: string, index: number) => {
    setActiveTab(tabId);
    requestAnimationFrame(() => scrollTabIntoView(index));
  };

  // Phones and tablets: the arrows above the tabs switch to the previous / next tab and move it to the left of the row (as in TabCards)
  const activeIndex = Math.max(0, tabData.findIndex((tab) => tab.id === activeTab));
  const stepTab = (dir: "prev" | "next") => {
    const index = activeIndex + (dir === "next" ? 1 : -1);
    const tab = tabData[index];
    if (tab) handleTabClick(tab.id, index);
  };

  return (
    <>
      {/* Phones and tablets: prev / next arrows in a row above the tabs (top right), so they never cover a tab */}
      {(canScrollPrev || canScrollNext) && (
        <div className="lg:hidden mt-52 flex items-center justify-end gap-2">
          {(["prev", "next"] as const).map((dir) => {
            const enabled = dir === "prev" ? activeIndex > 0 : activeIndex < tabData.length - 1;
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
          {tabData.map((tab, index) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                onClick={() => handleTabClick(tab.id, index)}
                className={`shrink-0 px-3 lg:px-5 2xl:px-8 py-2 lg:py-3 2xl:py-4 3xl:py-[21.8px] tracking-[-3%] rounded-full font-medium text-18 lg:text-24 !leading-[1.25] transition-colors border cursor-pointer hover:bg-primary/75 hover:text-white hover:border-primary/75 ${
                  isActive
                    ? "bg-[linear-gradient(135deg,#1A2E6E_0%,#1A3FA0_100%)] text-white border-primary z-10"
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
              className="cursor-pointer absolute right-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 3xl:w-[49px] 3xl:h-[49px] rounded-full bg-white flex items-center justify-center shadow-[0px_0px_7px_1px_#dcd9d9] hover:border-primary transition-colors"
            >
              <ArrowRight className="w-7 h-7 text-primary" strokeWidth={1} />
            </button>
          </div>
        )}
      </div>

      <CardGrid items={activeGroup.items} />
    </>
  );
}