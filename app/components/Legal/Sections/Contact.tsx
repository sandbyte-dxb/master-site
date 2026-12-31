import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import CustomButton from "@/app/components/common/CustomButton";
import type { LegalContactData } from "../types";
import RichText from "./RichText";

// Last section of a legal page: what to write to us about, with the company's contact details beside it
export default function Contact({ data }: { data: LegalContactData }) {
  return (
    <section id="contact" className="rounded-2xl bg-white py-82">
      <div className="container grid gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-20">
        <div>
          <SectionTag text={data.tag} />
          <div className="pt-4 xl:pt-6.5">
            <HeadingTag text={data.heading} highlightLast={data.highlightLast} />
          </div>
          <p className="mt-4 max-w-[60ch] text-18 text-paragraph lg:mt-6.5">{data.text}</p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8 lg:gap-4 print:hidden">
            {data.buttons.map((b, i) => (
              <CustomButton key={b.href} text={b.text} href={b.href} dark={i === 0} bgButton={i === 0 ? "bg-primary" : "bg-white"} />
            ))}
          </div>
        </div>
        <dl className="grid content-start gap-5 rounded-2xl bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff] p-5 lg:p-8">
          {data.details.map((d) => (
            <div key={d.title}>
              <dt className="text-18-medium text-primary">{d.title}</dt>
              <dd className="mt-1 text-18 text-paragraph">
                <RichText text={d.text} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
