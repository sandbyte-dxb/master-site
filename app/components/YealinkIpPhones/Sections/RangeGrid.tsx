"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface RangePhone {
  title: string;
  text: string;
  image: string;
  href: string; // the whole card links here
}

export interface RangeGridDataType {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  linkLabel: string;
  moreLabel: string;
  lessLabel: string;
  data: RangePhone[];
}

interface Props {
  data: RangeGridDataType;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Phones shown before "View more": 6 on phones (3 rows), 8 on tablets and 10 on desktop (2 rows each)
const hiddenAt = (i: number) => (i >= 10 ? "hidden" : i >= 8 ? "max-xl:hidden" : i >= 6 ? "max-md:hidden" : "");

// Compact grid of the established range; every card links to the quote form.
// The first rows show until "View more"; the other cards are in the page HTML from the first load, only hidden.
export default function RangeGrid({ data, variant, subtitleClass }: Props) {
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const toggle = () => {
    if (expanded) sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    setExpanded(!expanded);
  };

  return (
    <section ref={sectionRef} id="range" className="bg-white py-82 rounded-2xl scroll-mt-4">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div id="range-list" className="mt-52 grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-5">
          {data.data.map((p, i) => {
            return (
              <Link
                key={p.title}
                href={p.href}
                className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#efefef] bg-white transition-colors duration-300 hover:border-[#c7d9fb] ${expanded ? "" : hiddenAt(i)}`}
              >
                <div className="grid aspect-[4/3] place-items-center border-b border-[#efefef] bg-white">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-4/5 w-4/5 object-contain" />
                </div>
                <div className="flex flex-1 flex-col gap-1 px-3.5 pb-3.5 pt-3">
                  <h3 className="text-16 font-medium leading-[1.3] tracking-[-0.03em] text-[#111]">{p.title}</h3>
                  <p className="text-[13.5px] leading-[1.45] text-paragraph">{p.text}</p>
                  <span className="mt-auto pt-1.5 text-[13.5px] font-medium text-primary">{data.linkLabel}</span>
                </div>
              </Link>
            );
          })}
        </div>

        {data.data.length > 6 && (
          <div className={`mt-10 flex justify-center ${data.data.length > 10 ? "" : data.data.length > 8 ? "xl:hidden" : "md:hidden"}`}>
            {/* same look as the site's outline CustomButton (which only renders links) */}
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="range-list"
              onClick={toggle}
              className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[50px] border border-primary bg-white px-5 py-3 text-primary md:w-fit md:py-4 xl:px-8"
            >
              <span className="absolute inset-0 -translate-x-full rounded-full bg-[#fafafa] transition-transform duration-500 ease-in-out group-hover:translate-x-0" />
              <span className="relative z-10 text-18 font-[500] !leading-[1] lg:font-light lg:!leading-[1.445]">
                {expanded ? data.lessLabel : data.moreLabel}
              </span>
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1}
                className={`relative z-10 size-6 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
