import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { Linked, linkedSubhead, type TextWithLinks } from "@/app/components/common/TextLinks";

import Image from "next/image";
export interface WhyDataType {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  subheadLinks?: TextWithLinks["links"]; // optional: phrases in the intro that link to another page
  feature: {ferimg?: string; ferimgAlt?: string /* optional alt for ferimg; falls back to the old fixed alt */; title: string; text: string; layers: { label: string; tag: string }[] };
  items: { title: string; description: string; links?: TextWithLinks["links"] }[]; // links (optional): phrases in the description that link to another page
}

interface Props {
  data: WhyDataType;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  // Opt-in: on phones (below 640px) the cards fit their text, with no minimum height and the description right
  // under the title instead of pushed to the bottom. 640px and up stay as before. Default off.
  compactMobile?: boolean;
}

// lg uses a 6-column track so cards are 1/3 wide (span 2). An incomplete last row fills the width:
// two cards → 50% each (span 3), one card → full width (span 6). On sm (2 columns) a lone last card spans both.
// Full literal class strings so Tailwind picks them up.
function itemSpan(i: number, count: number) {
  const rem = count % 3;
  const fromEnd = count - i; // 1 = last item
  const lg = rem === 2 && fromEnd <= 2 ? "lg:col-span-3" : rem === 1 && fromEnd === 1 ? "lg:col-span-6" : "lg:col-span-2";
  const sm = count % 2 === 1 && fromEnd === 1 ? "sm:col-span-2" : "";
  return `${sm} ${lg}`;
}

export default function WhyChooseUs({ data, variant, subtitleClass, compactMobile = false }: Props) {
  const { feature } = data;
  const count = data.items.length;

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} subheadNode={linkedSubhead(data.subhead, data.subheadLinks)} />

        <div className="mt-52 grid overflow-hidden rounded-2xl gap-4 lg:gap-7.5  lg:grid-cols-[minmax(0,1fr)_minmax(0,2.05fr)]">
          {/* Featured card: the layers GS IT covers under one contract */}
          <div className="flex flex-col justify-between rounded-2xl bg-primary  text-white/85">
           {feature.ferimg && (
           <div className="aspect-[4/2]">
              <Image className="rounded-t-2xl h-full w-full  " alt={feature.ferimgAlt || "Classroom with a wraparound LED display wall"} loading="lazy" src={feature.ferimg} width={400} height={300} />
            </div> 
            )}
          <div className="p-4 lg:p-6">
              <h3 className="mb-3.5 text-[30px] font-normal leading-[1.3] tracking-[-0.01em] text-white">{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
            <div className=" grid gap-2 p-4 lg:p-6 pt-0 lg:pt-0">
              {feature.layers.map((l) => (
                <div key={l.label} className="flex justify-between gap-3 border-t border-white/20 py-3.5 text-18 text-white">
                  {l.label}
                  <span className="text-18 text-white/60">{l.tag}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`grid ${compactMobile ? "gap-4 sm:gap-6" : "gap-6"} sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-6`}>
            {data.items.map((item, i) => (
              <div
                key={item.title}
                className={`flex flex-col rounded-2xl ${compactMobile ? "sm:min-h-60 sm:justify-between" : "min-h-60 justify-between"} bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] p-4 lg:p-6 ${
                  itemSpan(i, count)
                }`}
              >
                <h3 className="text-24 font-medium leading-[1.5] tracking-[-0.03em] text-primary">{item.title}</h3>
                <p className="mt-3 text-18 text-paragraph/60"><Linked value={{ text: item.description, links: item.links }} /></p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
