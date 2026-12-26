import { keepCaseWords } from "@/app/components/common/KeepCase";
import { toTitleCase } from "@/app/components/common/titleCase";

export interface QuoteBandData {
  tag: string;
  heading: string; // "\n" splits the white line from the light-blue highlighted line
  highlightLast: number;
  rating?: number; // stars out of 5 (default 5)
  source?: string; // e.g. "Google review"
  quote: string;
  name: string;
  role: string; // job title and company
}

// One client review on a navy band: tag and heading on the left, stars, quote and reviewer on the right
// (e.g. remote IT support "What Clients Say About Our Support")
export default function QuoteBand({ data, id }: { data: QuoteBandData; id?: string }) {
  const words = toTitleCase(data.heading).trim().split(/(\s+)/); // title case first, then the highlight split
  const wordIdx = words.map((w, i) => (i % 2 === 0 ? i : -1)).filter((i) => i >= 0);
  const cut = wordIdx[Math.max(0, wordIdx.length - data.highlightLast)];
  const lead = words.slice(0, cut).join("");
  const highlight = words.slice(cut).join("");
  const rating = data.rating ?? 5;

  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-linear-[135deg,#1a2e6e_0%,#114A9F_100%]">
      <div className="container grid gap-8 py-82 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12">
        <div>
          <div className="flex gap-2">
            <span className="relative top-1 size-2.5 min-w-2.5 bg-white md:top-2" />
            <span className="text-[12px] uppercase text-white/85 md:text-18">{keepCaseWords(data.tag)}</span>
          </div>
          <h2 className="text-heading mt-4 md:mt-6.5 md:whitespace-pre-line">
            <span className="text-white">{lead}</span>
            <span className="text-[#AFC8FF]">{highlight}</span>
          </h2>
        </div>

        <figure>
          <div className="flex items-center gap-3">
            <span aria-label={`${rating} out of 5 stars`} role="img" className="text-[22px] leading-none tracking-[2px] text-[#F5C518]">
              {"★".repeat(rating)}
            </span>
            {data.source && <span className="text-16 text-white/85">{data.source}</span>}
          </div>
          <blockquote className="mt-5 text-[20px] leading-[1.5] text-white md:text-[22px] lg:text-[24px]">{data.quote}</blockquote>
          <figcaption className="mt-6">
            <span className="block text-18 text-white">{data.name}</span>
            <span className="mt-1 block text-16 text-white/80">{data.role}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
