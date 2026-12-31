export interface ResponsibilityData {
  title: string;
  text: string;
  caption: string; // screen-reader caption for the table
  columns: [string, string, string]; // activity, GS IT, your business
  rows: [string, string, string][];
}

// "Who does what" panel shown under the delivery steps.
// Phones (below 768px): each activity is its own block, with both sides labeled under it, so nothing scrolls sideways.
// The roles keep it a table for screen readers while CSS stacks it.
export default function ResponsibilityTable({ data }: { data: ResponsibilityData }) {
  const [, oursLabel, yoursLabel] = data.columns;
  return (
    <div className="mt-52 grid gap-4 md:gap-8 rounded-2xl border border-[#e9e9e9] bg-linear-to-r from-[#f4f4f4]/20 to-[#f0f0f0]/20 p-4 md:p-6 xl:grid-cols-[minmax(0,360px)_1fr]">
      <div>
        <h3 className="text-24-medium text-primary">{data.title}</h3>
        <p className="mt-3 text-18 text-paragraph">{data.text}</p>
      </div>
      <table role="table" className="w-full border-collapse text-18 leading-[1.5] max-md:block">
        <caption className="sr-only">{data.caption}</caption>
        <thead role="rowgroup" className="max-md:sr-only">
          <tr role="row">
            {data.columns.map((c, i) => (
              <th
                key={c}
                role="columnheader"
                scope="col"
                className={`border-b border-[#e3e8f0] px-4 py-3.5 text-[15px] font-medium uppercase tracking-[0.03em] text-[#242e37] ${i ? "text-center" : "text-left"}`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-md:grid max-md:gap-3">
          {data.rows.map(([activity, ours, yours]) => (
            <tr
              key={activity}
              role="row"
              className="max-md:grid max-md:grid-cols-2 max-md:overflow-hidden max-md:rounded-xl max-md:border max-md:border-[#e3e8f0] max-md:bg-white"
            >
              <th
                role="rowheader"
                scope="row"
                className="border-b border-[#e3e8f0] px-4 py-3.5 text-left font-normal text-paragraph max-md:col-span-2 max-md:bg-[#f5f9fc] max-md:py-3 max-md:font-medium max-md:text-[#242e37]"
              >
                {activity}
              </th>
              {[
                { label: oursLabel, value: ours },
                { label: yoursLabel, value: yours },
              ].map((side) => (
                <td
                  key={side.label}
                  role="cell"
                  className="px-4 py-3.5 font-medium text-primary max-md:py-3 max-md:last:border-l max-md:last:border-[#e3e8f0] md:border-b md:border-[#e3e8f0] md:text-center"
                >
                  <span aria-hidden="true" className="mb-0.5 block text-[14px] font-normal text-paragraph md:hidden">
                    {side.label}
                  </span>
                  {side.value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
