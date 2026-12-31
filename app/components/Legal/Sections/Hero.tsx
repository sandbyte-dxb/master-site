import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import type { LegalHeroData } from "../types";
import RichText from "./RichText";

// Top of a legal page: heading, intro, the "Last updated" date and the "at a glance" cards (the last two are optional)
export default function Hero({ data }: { data: LegalHeroData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionTag text={data.tag} />
        <div className="pt-4 xl:pt-6.5">
          <HeadingTag as="h1" text={data.heading} highlightLast={data.highlightLast} />
        </div>
        <p className="mt-4 max-w-[86ch] text-18 text-paragraph lg:mt-6.5">{data.lead}</p>
        {data.updated && (
          <p className="mt-4 text-18 text-paragraph">
            Last updated:{" "}
            <time dateTime={data.updated.date} className="font-medium text-primary">
              {data.updated.label}
            </time>
          </p>
        )}
        {data.glance && (
          <dl className="mt-52 grid gap-4 md:grid-cols-2 lg:gap-6 xl:grid-cols-4">
            {data.glance.map((g) => (
              <div key={g.title} className="rounded-2xl bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff] p-5 lg:p-6">
                <dt className="text-24-medium text-primary">{g.title}</dt>
                <dd className="mt-2 text-18 text-paragraph lg:mt-3">
                  <RichText text={g.text} />
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
