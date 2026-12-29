"use client";

// Plan comparison in the style of the site's compare table (common/Difference/ComparisonTable):
// a soft blue panel, a plain feature column, light plan columns and one highlighted
// plan in the dark gradient. Takes any number of plan columns.
// Each column is its own rounded card; CSS subgrid keeps every row the same
// height across columns. Narrow screens scroll sideways; while the table scrolls, the highlighted
// plan moves next to the feature column so it is seen first.

export interface PlanCompareData {
  columns: string[]; // first = feature label, then one per plan
  rows: { cells: string[] }[]; // cells in the same order as columns
  highlight?: number; // column index to feature (default: the last plan)
  note?: string;
}

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const NOT = /^not included$/i;

// Phones: the tables scroll sideways, so a small line above them says so
function SwipeHint() {
  return (
    <p aria-hidden="true" className="mb-3 flex items-center gap-1.5 text-[14px] text-primary md:hidden">
      Swipe to compare
      <ArrowRight className="size-4" strokeWidth={2} />
    </p>
  );
}

export default function PlanCompareTable({ table, className = "mt-6 md:mt-52" }: { table: PlanCompareData; className?: string }) {
  const plans = table.columns.length - 1;
  const hl = table.highlight ?? table.columns.length - 1;
  const rowCount = table.rows.length + 1; // header + rows

  // True while the table is wider than its box, i.e. it scrolls sideways
  const scroller = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setScrolls(el.scrollWidth > el.clientWidth + 1));
    observer.observe(el);
    return () => observer.disconnect();
  }, [plans]);

  return (
    <>
      {/* Real table for screen readers; the visual grid below is column-based */}
      {/* sr-only on a wrapper: a <table> ignores the 1px width and would widen the page */}
      <div className="sr-only">
      <table>
        <thead>
          <tr>
            {table.columns.map((c) => (
              <th key={c} scope="col">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r, i) => (
            <tr key={i}>
              {r.cells.map((v, c) => (c === 0 ? <th key={c} scope="row">{v}</th> : <td key={c}>{v}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <div className={className}>
      <SwipeHint />
      {/* Phones: padding, and narrower columns (120px labels, 140px plans) so the edge of the next plan shows */}
      <div ref={scroller} aria-hidden="true" className="overflow-x-auto rounded-3xl bg-[#F3F6FB]  md:p-6">
        <div
          className="grid min-w-[calc(120px+var(--plans)*148px)] gap-x-2 [grid-template-columns:minmax(120px,1fr)_repeat(var(--plans),minmax(140px,1fr))] md:min-w-[calc(140px+var(--plans)*178px)] md:gap-x-4 md:[grid-template-columns:minmax(140px,1fr)_repeat(var(--plans),minmax(170px,1fr))] 3xl:gap-x-7.5"
          style={{
            "--plans": plans,
            gridTemplateRows: `repeat(${rowCount}, auto)`,
          } as React.CSSProperties}
        >
          {table.columns.map((col, c) => {
            const feature = c === 0;
            const dark = c === hl;
            return (
              <div
                key={col}
                className={`row-span-full grid grid-rows-subgrid ${
                  feature
                    ? "sticky left-0 z-10 bg-[#F3F6FB] shadow-[8px_0_12px_-10px_rgba(0,0,0,0.25)] lg:static lg:shadow-none"
                    : dark
                      ? "rounded-2xl bg-[linear-gradient(135deg,#1A2E6E_0%,#1A3FA0_100%)] shadow-[0_20px_40px_-12px_rgba(26,46,110,0.35)]"
                      : "rounded-2xl bg-[#F7FBFF]"
                }`}
                // order: feature column, highlighted plan, then the other plans
                style={{ gridRow: `1 / span ${rowCount}`, order: scrolls ? (feature ? -2 : dark ? -1 : 0) : undefined }}
              >
                <div
                  className={`flex items-start border-b border-[#D3D3D3] px-2 py-5 text-[16px] leading-[1.75] tracking-[-0.03em] md:px-4 md:py-6 md:font-medium lg:text-27 lg:leading-[1.2967] ${
                    feature ? "text-paragraph" : dark ? "text-white" : "text-[#111]"
                  }`}
                >
                  {col}
                </div>
                {table.rows.map((r, i) => {
                  const v = r.cells[c] ?? "";
                  return (
                    <div
                      key={i}
                      className={`flex items-center px-2 py-3 md:px-4 md:py-5 xl:py-6 ${
                        i < table.rows.length - 1 ? "border-b border-[#D3D3D3]" : ""
                      }`}
                    >
                      <p
                        className={`text-base md:text-18 ${
                          feature
                            ? "text-paragraph"
                            : dark
                              ? NOT.test(v)
                                ? "text-white/55"
                                : "text-white"
                              : NOT.test(v)
                                ? "text-[#ABAFB4]"
                                : "text-paragraph"
                        }`}
                      >
                        {v}
                      </p>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      </div>
      {table.note && <p className="mt-4 text-[15px] text-paragraph">{table.note}</p>}
    </>
  );
}

// Second comparison design: one rounded panel read row by row. Dark gradient header
// row, striped body rows and a tinted featured column (default: the middle plan).
// The feature column stays pinned while the table scrolls sideways on small screens.
export function PlanCompareRows({ table, className = "mt-6 md:mt-52" }: { table: PlanCompareData; className?: string }) {
  const plans = table.columns.length - 1;
  const hl = table.highlight ?? Math.ceil(plans / 2);
  const th = "px-3 py-4 text-left align-top md:px-5 md:py-5";

  return (
    <>
      <div className={className}>
      <SwipeHint />
      <div className="overflow-x-auto rounded-3xl border border-[#e3e8f0]">
        <table className="w-full border-collapse" style={{ minWidth: 140 + plans * 178 }}>
          <thead>
            <tr className="bg-[linear-gradient(135deg,#1A2E6E_0%,#1A3FA0_100%)] text-white">
              {table.columns.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  className={`${th} text-[16px] font-medium leading-[1.4] tracking-[-0.02em] lg:text-[22px] ${
                    i === 0 ? "sticky left-0 z-10 bg-[#1A2E6E] lg:static lg:bg-transparent" : ""
                  } ${i === hl ? "bg-white/10" : ""}`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r, ri) => {
              const stripe = ri % 2 ? "bg-[#F7FBFF]" : "bg-white";
              return (
                <tr key={ri} className={`${stripe} border-t border-[#e3e8f0]`}>
                  {r.cells.map((v, i) =>
                    i === 0 ? (
                      <th
                        key={i}
                        scope="row"
                        className={`${th} sticky left-0 z-10 ${stripe} text-base font-medium text-[#111] shadow-[8px_0_12px_-10px_rgba(0,0,0,0.25)] md:text-18 lg:static lg:shadow-none`}
                      >
                        {v}
                      </th>
                    ) : (
                      <td
                        key={i}
                        className={`${th} text-base md:text-18 ${i === hl ? "bg-[#EAF2FF] text-primary" : ""} ${
                          NOT.test(v) ? "text-[#ABAFB4]" : i === hl ? "" : "text-paragraph"
                        }`}
                      >
                        {v}
                      </td>
                    ),
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      </div>
      {table.note && <p className="mt-4 text-[15px] text-paragraph">{table.note}</p>}
    </>
  );
}
