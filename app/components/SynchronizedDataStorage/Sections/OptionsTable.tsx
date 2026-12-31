import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { Linked } from "@/app/components/common/TextLinks";
import SwipeTable from "./SwipeTable";

export interface OptionsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  caption: string; // screen-reader caption for the table
  columns: { label: string; sub?: string }[];
  rows: { label: string; values: string[] }[];
  footer?: string;
  links?: { text: string; href: string }[]; // phrases in the footer that link to another page
}

const linkCls = "text-primary underline underline-offset-[3px] hover:no-underline";

// Platform comparison: one column per option, one row per consideration. On phones it scrolls sideways (see
// SwipeTable): the first column stays in place and the edge of the next option shows.
export default function OptionsTable({ data, id, subtitleClass }: { data: OptionsData; id?: string; subtitleClass?: string }) {
  return (
    <section id={id} className="scroll-mt-4 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass={subtitleClass} />
        <SwipeTable className="mt-6 md:mt-52">
          <table className="w-full border-separate border-spacing-0 text-left text-18 leading-[1.5] max-md:min-w-[652px] max-md:table-fixed">
            <caption className="sr-only">{data.caption}</caption>
            <thead>
              <tr className="bg-white">
                <th scope="col" className="border-b border-[#e8e8e8] px-5 py-[18px] text-18 max-md:sticky max-md:left-0 max-md:z-10 max-md:w-[118px] max-md:border-r max-md:bg-white max-md:px-3 max-md:text-[15px] font-medium tracking-[-0.03em] text-[#242e37]">
                  Consideration
                </th>
                {data.columns.map((c) => (
                  <th key={c.label} scope="col" className="border-b border-[#e8e8e8] px-5 py-[18px] align-top text-18 max-md:border-r max-md:px-3 max-md:last:border-r-0 font-medium tracking-[-0.03em] text-[#242e37]">
                    {c.label}
                    {c.sub && <span className="mt-1 block text-[14px] font-normal tracking-normal text-paragraph">{c.sub}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row) => (
                <tr key={row.label} className="[&:last-child>*]:border-b-0">
                  <th scope="row" className="w-[22%] border-b border-[#e8e8e8] px-5 py-[18px] align-top font-medium text-[#242e37] max-md:sticky max-md:left-0 max-md:z-10 max-md:w-[118px] max-md:border-r max-md:bg-[#f8f9fd] max-md:px-3">
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={i} className="border-b border-[#e8e8e8] px-5 py-[18px] align-top text-paragraph max-md:border-r max-md:px-3 max-md:last:border-r-0">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </SwipeTable>
        {data.footer && (
          <p className="mt-4 text-18 text-paragraph">
            <Linked value={{ text: data.footer, links: data.links }} className={linkCls} />
          </p>
        )}
      </div>
    </section>
  );
}
