"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

// Box for a table that is wider than a phone: "Swipe to compare" above it and a fade on the right edge show there are
// more columns. Both appear only while the table really scrolls; the fade goes away at the last column.
export default function SwipeTable({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      setScrolls(el.scrollWidth > el.clientWidth + 1);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    const ro = new ResizeObserver(check); // also runs once at the start
    ro.observe(el);
    el.addEventListener("scroll", check, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", check);
    };
  }, []);

  return (
    <div className={className}>
      {/* Below 718px, where the table no longer fits: kept in the page from the start, so the table doesn't jump down */}
      <p aria-hidden="true" className="mb-3 flex items-center gap-1.5 text-[14px] text-primary min-[718px]:hidden">
        Swipe to compare
        <ArrowRight className="size-4" strokeWidth={2} />
      </p>
      <div className="relative overflow-hidden rounded-2xl border border-[#e8e8e8] bg-[#f8f9fd]">
        <div ref={ref} className="overflow-x-auto">
          {children}
        </div>
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-[#114A9F]/20 to-transparent transition-opacity duration-300 ${
            scrolls && !atEnd ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </div>
  );
}
