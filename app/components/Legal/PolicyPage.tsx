import { toTitleCase } from "@/app/components/common/titleCase";
import type { PolicyPageData } from "./types";
import Hero from "./Sections/Hero";
import SideMenu from "./Sections/SideMenu";
import Blocks from "./Sections/Blocks";
import Contact from "./Sections/Contact";

// Layout of /privacy-policy and /terms-of-use: the text in sections, with a section menu beside it
export default function PolicyPage({ data }: { data: PolicyPageData }) {
  return (
    <>
      <Hero data={data.hero} />
      <section className="rounded-2xl bg-white py-82">
        <div className="container grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-20">
          <SideMenu items={data.sections.map((s) => ({ id: s.id, label: s.menuLabel ?? s.heading }))} />
          <div className="max-w-[960px]">
            {data.sections.map((s) => (
              <div key={s.id} id={s.id} className="border-[#d3d3d3] py-7 not-last:border-b first:pt-0 last:pb-0 lg:py-10">
                <h2 className="text-32 text-primary">{toTitleCase(s.heading)}</h2>
                <Blocks blocks={s.blocks} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Contact data={data.contact} />
    </>
  );
}
