import type { ReactNode } from "react";
import { CircleCheck, CircleMinus } from "lucide-react";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

export interface CanCannotColumn {
  title: string;
  tone: "yes" | "no"; // yes: green tick before each item; no: orange minus
  items: { title: string; text: string }[];
}

export interface CanCannotColumnsData extends SectionHeaderData {
  columns: CanCannotColumn[];
}

// Two lists side by side on a light panel: what is covered and what is not, each item a short title with a line of text
// (e.g. remote IT support "What We Fix Remotely. What Needs Someone On Site.")
export default function CanCannotColumns({
  data,
  variant = "subtitle",
  id,
  children,
}: {
  data: CanCannotColumnsData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  id?: string;
  children?: ReactNode; // blocks under the lists, e.g. a dark CtaBand note
}) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} />

        <div className="mt-52 grid gap-4 rounded-2xl bg-[#EEF4FD] p-3 md:grid-cols-2 lg:gap-6 lg:p-6">
          {data.columns.map((col) => {
            const Icon = col.tone === "yes" ? CircleCheck : CircleMinus;
            return (
              <div key={col.title} className="min-w-0 rounded-xl bg-white px-4 py-6 lg:px-8 lg:py-8">
                <h3 className="text-24-medium tracking-[-0.03em] text-primary">{col.title}</h3>
                <ul className="mt-4 lg:mt-6">
                  {col.items.map((item) => (
                    <li key={item.title} className="flex items-start gap-3 border-b border-[#E9EDF3] py-4 first:pt-0 last:border-b-0 last:pb-0 lg:gap-4">
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.6}
                        className={`mt-1 h-5 w-5 shrink-0 ${col.tone === "yes" ? "text-[#2E9B5F]" : "text-[#D9692B]"}`}
                      />
                      <div>
                        <h4 className="text-18 font-medium text-[#1A2E6E]">{item.title}</h4>
                        <p className="mt-1 text-18 leading-[1.444] text-paragraph">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {children}
      </div>
    </section>
  );
}
