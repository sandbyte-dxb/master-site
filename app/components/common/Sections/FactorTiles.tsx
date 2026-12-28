import type { ReactNode } from "react";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

export interface FactorTilesData extends SectionHeaderData {
  factors: string[]; // one short line per tile
}

// Light tiles naming what a quote depends on, three to a row from 1024px
// (e.g. remote IT support "Scoped to Your Users, Systems and Hours")
export default function FactorTiles({
  data,
  variant = "subtitle",
  id,
  children,
}: {
  data: FactorTilesData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  id?: string;
  children?: ReactNode; // blocks under the tiles, e.g. a dark CtaBand
}) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} />

        <ul className="mt-52 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {data.factors.map((f) => (
            <li key={f} className="rounded-2xl bg-[#F1F4FB] px-6 py-6 lg:py-7">
              <h3 className="text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-primary lg:text-20">{f}</h3>
            </li>
          ))}
        </ul>

        {children}
      </div>
    </section>
  );
}
