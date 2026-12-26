import Image from "next/image";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import { Linked, type TextWithLinks } from "@/app/components/common/TextLinks";

// One tile of the grid: a photo, or a short title with a line of text
export type InfoTile =
  | { type: "image"; image: string; alt: string }
  | { type: "text"; title: string; text: string; links?: TextWithLinks["links"] };

export interface InfoTileGridData extends SectionHeaderData {
  tiles: InfoTile[];
}

// Bordered grid of photo and text tiles, three to a row from 1024px, two from 640px, one below
// (on one column, text tiles take their own height so no empty space sits above the title)
// (the IT AMC overview stats grid, with a title and text in place of each figure; e.g. remote IT support "What it is")
export default function InfoTileGrid({
  data,
  variant = "subtitle",
  id,
}: {
  data: InfoTileGridData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  id?: string;
}) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} />

        <div className="mt-52 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E1E5EE] sm:grid-cols-2 lg:grid-cols-3">
          {data.tiles.map((tile, i) => (
            <div
              key={i}
              className={`relative flex ${tile.type === "image" ? "min-h-[190px]" : "sm:min-h-[190px]"} flex-col justify-end border-b border-[#E1E5EE] bg-[#F6F8FC] p-4 md:min-h-[220px] md:p-6
                sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:min-h-[260px] lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0
                last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+3)]:border-b-0`}
            >
              {tile.type === "image" ? (
                <Image src={tile.image} alt={tile.alt} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover" />
              ) : (
                <>
                  <h3 className="text-24-medium tracking-[-0.03em] text-primary">{tile.title}</h3>
                  <p className="mt-2 text-18 leading-[1.444] text-paragraph">
                    <Linked value={{ text: tile.text, links: tile.links }} />
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
