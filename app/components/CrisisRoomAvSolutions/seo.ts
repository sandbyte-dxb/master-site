import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { offersFrom, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { data, faqItems } from "./data";

// Head tags and JSON-LD for /crisis-room-av-solutions, from the approved page design (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner alt text and the FAQs, stays in ./data.ts.

const PATH = "/crisis-room-av-solutions";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Crisis Room AV Solutions in Dubai & UAE | GS IT";
const DESCRIPTION =
  "Crisis room AV solutions in Dubai and the UAE. GS IT designs, installs and supports video walls, conferencing and control for faster incident response.";
// OG and Twitter have their own title and description (SEO sheet, Updates row 4896)
const OG_TITLE = "Crisis Room Video Walls and Control Systems for UAE Teams | GS IT";
const OG_DESCRIPTION =
  "One wall, one panel and every stakeholder on the same call. See how GS IT designs, drills and supports crisis rooms for UAE organizations.";

// Share image: the mobile banner (a crop of the hero photo), with its real size and type and the banner alt.
// The design's own og-crisis-room.jpeg is not used: the site's rule is the page's mobile banner.
export async function crisisRoomAvMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(data.bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// Service schema with an OfferCatalog. The text fields are from the SEO sheet ("product and partner seo", row 21);
// category is the same as on the other AV pages. The offers are read from the six visible room cards,
// so the schema follows the cards. provider, url and areaServed come from the helper.
export const crisisRoomAvService = serviceSchema({
  path: PATH,
  name: "Crisis Room AV Solutions in Dubai",
  serviceType: "Crisis room AV design and installation",
  category: "Audio Visual Services",
  description:
    "Crisis room AV solutions in Dubai and the UAE. GS IT designs, installs and supports video walls, conferencing and control for faster incident response.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Crisis Room AV Solutions in Dubai",
    offers: offersFrom(data.roomsData.rooms, (r) => r.title, (r) => r.lead),
  },
});

// FAQPage, its questions and answers from the visible FAQ, and the Service. The ProfessionalService block is
// printed site-wide by the shared layout (common/BusinessJsonLd.tsx); the Service provider points at it.
const blocks = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    mainEntity: faqQuestions(faqItems),
  },
  crisisRoomAvService,
];

export const crisisRoomAvJsonLd = () =>
  JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
