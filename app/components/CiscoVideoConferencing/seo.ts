import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /cisco-video-conferencing (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/cisco-video-conferencing";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Cisco Video Conferencing in Dubai | Rooms, Boards, Desk | GS IT";
const DESCRIPTION =
  "Buy Cisco video conferencing in Dubai: Room Bar, Room Bar Pro, Room Kit EQ, EQX, Room Kit Pro G2, Board Pro G3 and Desk Pro G2.";
// Open Graph and Twitter keep their own title and description
const OG_TITLE = "Cisco Video Conferencing in Dubai | GS IT";
const OG_DESCRIPTION =
  "Cisco room systems, boards and desk devices for Webex, Teams and Zoom, designed, installed and supported by GS IT in the UAE.";

// Share image: the banner (one picture for every screen size), with its real size and type and the banner alt.
export async function ciscoVideoConferencingMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  const images = image ? [image] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images,
    },
  };
}

// FAQPage from the visible FAQ, and the breadcrumb (hidden site-wide by schemaFilter).
// The ProfessionalService block is printed on every page by the shared layout.
export function ciscoVideoConferencingJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "GS IT Store", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Cisco Video Conferencing", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqHeaderData.faqData),
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
