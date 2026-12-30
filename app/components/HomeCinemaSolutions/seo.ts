import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { offersFrom, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import rawData from "./data.json";

// Head tags and JSON-LD for /home-cinema-solution (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.json, read through fillPortfolio like the page does.

const { bannerData, solutionsData, faqHeaderData } = fillPortfolio(rawData);

const PATH = "/home-cinema-solution";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Home Cinema Solutions in Dubai | GS IT";
const DESCRIPTION =
  "Home cinema solutions in Dubai. GS IT designs, installs and calibrates 4K/8K visuals, Dolby Atmos audio, smart control and acoustic treatment for private cinemas.";

// Share image: the mobile banner (home-cinema-solutions/mob-banner1.jpeg), with its real size and type and the banner alt.
export async function homeCinemaMetadata(): Promise<Metadata> {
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

// Service schema with an OfferCatalog. The text fields are from the SEO sheet ("product and partner seo", row 62);
// category is the same as on the other AV pages. The audience is homeowners, so a plain Audience.
// The offers are read from the six visible solution cards ("Complete Home Cinema Solutions"), so the schema follows
// the cards. provider, url and areaServed come from the helper.
export const homeCinemaService = serviceSchema({
  path: PATH,
  name: "Home Cinema Solutions in Dubai",
  serviceType: "Home cinema design and installation",
  category: "Audio Visual Services",
  description: DESCRIPTION,
  audience: { type: "Audience", audienceType: "Homeowners in Dubai and the UAE" },
  catalog: {
    name: "Home Cinema Solutions in Dubai",
    offers: offersFrom(solutionsData.items, (c) => c.title, (c) => c.description),
  },
});

// FAQPage, its questions and answers from the visible FAQ, and the Service. The ProfessionalService block is
// printed on every page by the shared layout (common/BusinessJsonLd.tsx); the Service provider points at it.
export function homeCinemaJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqHeaderData.faqData),
    },
    homeCinemaService,
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
