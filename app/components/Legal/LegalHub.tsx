import type { ReactNode } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";
import type { LegalHeading } from "./types";
import { data } from "./data/legal";
import Hero from "./Sections/Hero";
import Blocks from "./Sections/Blocks";
import Contact from "./Sections/Contact";

const Card = ({ data, children }: { data: LegalHeading & { id: string; subhead?: string }; children: ReactNode }) => (
  <section id={data.id} className="rounded-2xl bg-white py-82">
    <div className="container">
      <SectionHeader data={data} />
      {children}
    </div>
  </section>
);

// /legal: links to the legal documents, how the service agreements work and who to contact
export default function LegalHub() {
  const { hero, documents, guide, agreements, laws, contact } = data;
  return (
    <>
      <Hero data={hero} />

      <Card data={documents}>
        <div className="mt-52 grid gap-4 md:grid-cols-2 lg:gap-6">
          {documents.items.map((d) => (
            <article key={d.title} className="flex flex-col rounded-2xl bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff] p-5 lg:p-8">
              <h3 className="text-32 text-primary">{d.title}</h3>
              <p className="mt-3 mb-6 max-w-[60ch] text-18 text-paragraph lg:mt-4 lg:mb-8">{d.text}</p>
              <div className="mt-auto">
                <CustomButton text={d.button.text} href={d.button.href} dark icon="arrow" />
              </div>
            </article>
          ))}
        </div>
      </Card>

      <Card data={guide}>
        <div className="pt-1 lg:pt-4">
          <Blocks blocks={guide.blocks} />
        </div>
      </Card>

      <Card data={agreements}>
        <dl className="mt-52 -mb-5 grid gap-x-12 md:grid-cols-2 lg:-mb-7 xl:gap-x-20">
          {agreements.points.map((p) => (
            <div key={p.title} className="border-t border-[#d3d3d3] py-5 lg:py-7">
              <dt className="text-24-medium text-primary">{p.title}</dt>
              <dd className="mt-2 text-18 text-paragraph">{p.text}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card data={laws}>
        <div className="pt-1 lg:pt-4">
          <Blocks blocks={laws.blocks} />
        </div>
      </Card>

      <Contact data={contact} />
    </>
  );
}
