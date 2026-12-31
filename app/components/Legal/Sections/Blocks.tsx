import type { LegalBlock, LegalTableData } from "../types";
import RichText from "./RichText";

// Phones: each row is a stacked block, its first cell as the title. From md: a normal table.
// The roles keep it a table for screen readers while it is stacked.
function LegalTable({ table }: { table: LegalTableData }) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-[#d3d3d3]">
      <table role="table" className="w-full border-collapse max-md:block">
        <thead role="rowgroup" className="max-md:sr-only">
          <tr role="row" className="bg-[#eef5ff]">
            {table.columns.map((c) => (
              <th key={c} role="columnheader" scope="col" className="px-4 py-4 text-left text-18 font-medium text-primary lg:px-6">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-md:block">
          {table.rows.map((row) => (
            <tr key={row[0]} role="row" className="border-[#d3d3d3] not-last:border-b max-md:block max-md:p-4 md:first:border-t">
              {row.map((cell, i) => (
                <td
                  key={i}
                  role="cell"
                  className={`align-top text-18 text-paragraph max-md:block md:px-4 md:py-4 lg:px-6 ${i === 0 ? "font-medium" : "max-md:mt-1.5"}`}
                >
                  {i > 0 && table.mobileLabels && <span className="font-medium text-primary md:hidden">{table.mobileLabels[i - 1]}: </span>}
                  <RichText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// The paragraphs, sub-headings, lists, notes and tables of a legal section
export default function Blocks({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if ("h3" in b)
          return (
            <h3 key={i} className="mt-6 text-24-medium text-paragraph lg:mt-8">
              {b.h3}
            </h3>
          );
        if ("p" in b)
          return (
            <p key={i} className="mt-4 text-18 text-paragraph">
              <RichText text={b.p} />
            </p>
          );
        if ("note" in b)
          return (
            <p key={i} className="mt-6 rounded-2xl bg-[#eef5ff] p-5 text-18 text-paragraph lg:p-6">
              <RichText text={b.note} />
            </p>
          );
        if ("list" in b)
          return (
            <ul key={i} className="mt-4 flex flex-col gap-3">
              {b.list.map((item) => (
                <li key={item} className="flex gap-3 text-18 text-paragraph lg:gap-4">
                  <span aria-hidden className="mt-[0.55em] size-2 shrink-0 bg-primary" />
                  <span className="min-w-0">
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          );
        return <LegalTable key={i} table={b.table} />;
      })}
    </>
  );
}
