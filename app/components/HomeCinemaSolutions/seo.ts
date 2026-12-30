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
const TITLE = "Home Cinema & Home Theater Solutions in Dubai | GS IT";
const DESCRIPTION =
  "Home cinema and home theater installation in Dubai: 4K/8K projectors and TVs, Dolby Atmos audio, smart control and acoustics. Book a GS IT consultation.";
// Open Graph and Twitter keep their own texts (SEO sheet, "Updates" tab, row 4819)
const OG_TITLE = "Private Home Cinema & Home Theater Design in Dubai | GS IT";
const OG_DESCRIPTION =
  "From projector or TV selection to Dolby Atmos speakers, smart scenes and acoustic treatment, GS IT designs and installs home cinemas across Dubai.";
// Service schema description (row 4845): its own text, separate from the meta description
const SERVICE_DESCRIPTION =
  "Home cinema and home theater installation in Dubai: 4K/8K projectors and TVs, Dolby Atmos audio, smart control and acoustics.";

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

// Service schema with an OfferCatalog. The text fields are from the SEO sheet ("product and partner seo", row 62);
// category is the same as on the other AV pages. The audience is homeowners, so a plain Audience.
// The offers are read from the six visible solution cards ("Complete Home Cinema Solutions"), so the schema follows
// the cards. provider, url and areaServed come from the helper.
export const homeCinemaService = serviceSchema({
  path: PATH,
  name: "Home Cinema Solutions in Dubai",
  alternateName: "Home Theater Solutions in Dubai",
  serviceType: "Home cinema design and installation",
  category: "Audio Visual Services",
  description: SERVICE_DESCRIPTION,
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
