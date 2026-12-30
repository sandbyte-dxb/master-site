import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { offersFrom, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData, servicesData } from "./data";

// Head tags and JSON-LD for /gaming-zone-solutions (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/gaming-zone-solutions";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Gaming Zone Solutions in Dubai | AV, Audio & Network | GS IT";
const DESCRIPTION =
  "Gaming zone solutions in Dubai for esports arenas, lounges and entertainment venues. GS IT designs and installs displays, audio, lighting and networks.";

// Share image: the mobile banner (gaming-zone/mob-banner.jpeg), with its real size and type and the banner alt.
export async function gamingZoneMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      url: URL,
      title: TITLE,
      description: DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// Service schema with an OfferCatalog. The text fields are from the SEO sheet ("product and partner seo", row 46);
// category is the same as on the other AV pages. The offers are read from the six visible solution cards
// ("Everything You Need for a Complete Gaming Experience"), so the schema follows the cards.
// provider, url and areaServed come from the helper.
export const gamingZoneService = serviceSchema({
  path: PATH,
  name: "Gaming Zone Solutions in Dubai",
  serviceType: "Gaming zone AV and network installation",
  category: "Audio Visual Services",
  description: DESCRIPTION,
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Gaming Zone Solutions in Dubai",
    offers: offersFrom(servicesData.servicesData, (c) => c.title, (c) => c.description),
  },
});

// FAQPage, its questions and answers from the visible FAQ, and the Service. The ProfessionalService block is
// printed on every page by the shared layout (common/BusinessJsonLd.tsx); the Service provider points at it.
export function gamingZoneJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqHeaderData.faqData),
    },
    gamingZoneService,
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
