import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
<<<<<<< HEAD
import { shareTags } from "@/app/components/common/shareTags";
import { catalogueData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /yealink-room-scheduling (AGENTS.md "SEO files: one per page"). Visible page content is in ./data.ts.

const PATH = "/yealink-room-scheduling";
const TITLE = "Yealink Room Scheduling Dubai | RoomPanel E2, RoomSensor | GS IT";
const DESCRIPTION =
  "Yealink room booking panels and sensors in Dubai: RoomPanel E2, RoomPanel Plus E2, RoomSensor and RoomSensor Pro for Teams, Zoom and other booking platforms. Supplied and installed by GS IT.";

// Share image: the photo of the first product card on the page, with the product's name as alt text.
export async function yealinkRoomSchedulingMetadata(): Promise<Metadata> {
  const [first] = catalogueData.data;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: canonicalUrl(PATH) },
    ...(await shareTags(PATH, TITLE, DESCRIPTION, { src: first.image, alt: first.title })),
  };
}
=======
import { faqHeaderData } from "./data";

// Head tags and JSON-LD for /yealink-room-scheduling (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/yealink-room-scheduling";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Yealink Room Scheduling Dubai | RoomPanel E2, RoomSensor | GS IT";
const DESCRIPTION =
  "Yealink room booking panels and sensors in Dubai: RoomPanel E2, RoomPanel Plus E2, RoomSensor and RoomSensor Pro, supplied and installed by GS IT.";

// No Open Graph or Twitter tags yet: they are a separate task ("shared fixes product & partner" tab).
export const yealinkRoomSchedulingMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
};
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4

// FAQPage built from the visible FAQ, so editing the FAQ updates the schema too.
// The ProfessionalService block is printed on every page by the shared layout.
export function yealinkRoomSchedulingJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
