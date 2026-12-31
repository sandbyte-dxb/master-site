"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import Cta from "@/app/components/common/Cta";

export interface dataitem {
    tag: string;
    heading: string;
    highlightLast: number;
    subhead: string;
    tablecolumn: {
        key: string;
        label: string;
    }[];
    items: {
        key1: string;
        key2?: string;
        key3?: string;
        key4?: string;
        key5?: string;
    }[];
    cta: {
        title: string;
        description: string;
        button: string;
        href?: string; // optional button target (default: no link)
        background: string;
    };
}
interface LearningEnvironmentsProps {
  data: dataitem;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  classdesc?:string;
  freezeFirstColumn?: boolean; // below 1024px: the first column stays in place while the others scroll (default: on)
}
  export default function ThrowDistanceGuide({
  data,
  variant,
  subtitleClass,
  classdesc,
  freezeFirstColumn = true
}: LearningEnvironmentsProps) {
  const fiveColumnLayout = freezeFirstColumn && data.tablecolumn.length === 5;
  const threeColumnLayout = freezeFirstColumn && data.tablecolumn.length === 3;

  // Below 1024px the table is wider than the screen: a "Swipe" line above it and a fade on the right edge say so.
  // Both show only while it really scrolls; the fade goes away at the last column.
  const scroller = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(true); // true until measured, so the table doesn't jump down on phones
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const check = () => {
      setScrolls(el.scrollWidth > el.clientWidth + 1);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    const observer = new ResizeObserver(check); // also runs once at the start
    observer.observe(el);
    el.addEventListener("scroll", check, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", check);
    };
  }, []);

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
        {/* Table */}
        <p aria-hidden="true" className={`mt-52 -mb-3 flex items-center gap-1.5 text-[14px] text-primary lg:hidden ${scrolls ? "" : "hidden"}`}>
          Swipe to see all columns
          <ArrowRight className="size-4" strokeWidth={2} />
        </p>
        <div className={`relative border border-[#d3d3d3] rounded-2xl overflow-hidden bg-white ${scrolls ? "max-lg:mt-6 lg:mt-52" : "mt-52"}`}>
          <div
            ref={scroller}
            className="overflow-x-auto"
            tabIndex={freezeFirstColumn ? 0 : undefined}
            role={freezeFirstColumn ? "region" : undefined}
            aria-label={freezeFirstColumn ? `${data.tag} table` : undefined}
          >
            <table className={`w-full border-collapse ${freezeFirstColumn ? `${fiveColumnLayout ? "min-w-[720px]" : threeColumnLayout ? "min-w-[640px]" : "min-w-[802px]"} table-fixed lg:min-w-[900px] lg:table-auto` : "min-w-[900px]"}`}>
              {freezeFirstColumn && (
                <colgroup>
                  {fiveColumnLayout ? (
                    <>
                      <col className="w-[17%] lg:w-auto" />
                      <col className="w-[16%] lg:w-auto" />
                      <col className="w-[16%] lg:w-auto" />
                      <col className="w-[22%] lg:w-auto" />
                      <col className="w-[29%] lg:w-auto" />
                    </>
                  ) : threeColumnLayout ? (
                    <>
                      <col className="w-[140px] lg:w-auto" />
                      <col className="w-[250px] lg:w-auto" />
                      <col className="w-[250px] lg:w-auto" />
                    </>
                  ) : (
                    <>
                      <col className="w-[150px] lg:w-auto" />
                      <col className="w-[132px] lg:w-auto" />
                      <col className="w-[260px] lg:w-auto" />
                      <col className="w-[260px] lg:w-auto" />
                    </>
                  )}
                </colgroup>
              )}
              <thead>
                <tr className="bg-[#eef5ff] lg:bg-[#F6F6F6] border-b border-[#d3d3d3]">
                  {data.tablecolumn.map((col) => (
                    <th
                      key={col.key}
                      className={`text-left text-18 3xl:!leading-[1.778] font-medium text-primary lg:text-paragraph px-4 py-5 3xl:py-6 ${freezeFirstColumn && col.key === "key1" ? "sticky left-0 z-10 break-words whitespace-normal bg-[#eef5ff] lg:bg-[#F6F6F6] shadow-[inset_-1px_0_0_#d3d3d3,6px_0_8px_-6px_rgb(0_0_0_/_0.18)] lg:static lg:shadow-none lg:whitespace-nowrap" : freezeFirstColumn ? "break-words whitespace-normal lg:whitespace-nowrap" : "whitespace-nowrap"}`}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.items.map((row, i) => (
                  <tr
                    key={i}
                    className={i !== data.items.length - 1 ? "border-b border-[#d3d3d3]" : ""}
                  >
                    <td className={`px-4 py-4 3xl:py-6 text-18 3xl:!leading-[1.778] text-paragraph ${freezeFirstColumn ? "sticky left-0 z-[1] break-words whitespace-normal bg-white font-medium lg:font-normal shadow-[inset_-1px_0_0_#d3d3d3,6px_0_8px_-6px_rgb(0_0_0_/_0.18)] lg:static lg:shadow-none lg:whitespace-nowrap" : "whitespace-nowrap"}`}>
                      {row.key1}
                    </td>
                    <td className="px-4 py-4 3xl:py-6 text-18 3xl:!leading-[1.778] text-textgray ">
                      {row.key2}
                    </td>
                    {row.key3&&(
                    <td className="px-4 py-4 3xl:py-6 text-18 3xl:!leading-[1.778] text-textgray ">
                      {row.key3}
                    </td>
                    )}
                    {row.key4&&(
                    <td className="px-4 py-4 3xl:py-6 text-18 3xl:!leading-[1.778] text-textgray ">
                      {row.key4}
                    </td>
                    )}
                    {row.key5&&(
                    <td className="px-4 py-4 3xl:py-6 text-18 3xl:!leading-[1.778] text-textgray">
                      {row.key5}
                    </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-linear-to-l from-[#114A9F]/20 to-transparent transition-opacity duration-300 lg:hidden ${
              scrolls && !atEnd ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
        {data.cta.title && (
          <Cta items={data.cta} classdesc={classdesc} classcta="mt-4 lg:mt-52"/>
        )}
      </div>
    </section>
  );
}
