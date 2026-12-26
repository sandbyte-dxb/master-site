import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { portfolioData } from "@/app/components/common/data";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerData, faqHeaderData, SectionHeaderData } from "./data";

// Head tags and JSON-LD for /it-services-dubai (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner alt text and the FAQs, stays in ./data.ts.

const PATH = "/it-services-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "IT Services in Dubai | Business IT Support | GS IT";
const DESCRIPTION =
  "GS IT provides professional IT support & services in Dubai to help businesses reduce downtime, improve efficiency and maintain reliable IT infrastructure.";
const OG_TITLE = "Business IT Support & Services in Dubai | GS IT";
// Years come from the shared counter (14+ in 2026), so the text stays current
const OG_DESCRIPTION = `Get reliable IT support & services in Dubai, including proactive monitoring, maintenance and office IT projects, backed by written SLAs and ${portfolioData.years}+ years of experience.`;

// Share image: the mobile banner, with its real size and type and the banner alt (common/bannerShareImage)
export async function itServicesMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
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
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// FAQPage, its questions from the visible FAQ. The GS IT business block (ProfessionalService) is printed site-wide
// by the shared layout (common/BusinessJsonLd.tsx).
const blocks = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    mainEntity: faqQuestions(faqHeaderData.faqData),
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
  serviceSchema({
    path: PATH,
    name: "IT Services in Dubai",
    alternateName: "Business IT Services",
    serviceType: "IT Services",
    category: "Managed IT Services",
    description:
      "GS IT delivers end-to-end IT services in Dubai and across the UAE, covering daily support, ongoing maintenance, monitoring, outsourcing and IT projects for growing businesses.",
    audience: { audienceType: "Businesses in Dubai and the UAE" },
    catalog: {
      name: "IT Services",
      offers: offersFrom(SectionHeaderData.servicesData, (c) => c.title, (c) => c.description),
    },
  }),
];

export const itServicesJsonLd = () =>
  JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
