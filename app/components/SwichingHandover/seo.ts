import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { offersFrom, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData, handoverData } from "./data";

// Head tags and JSON-LD for /switching-it-amc-provider-dubai (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/switching-it-amc-provider-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "How to Switch IT AMC Providers in Dubai | GS IT";
const OG_TITLE = "Switch IT AMC Providers in Dubai | Seamless Handover | GS IT";
const DESCRIPTION =
  "Unhappy with your current IT support? Switch your IT AMC provider in Dubai with a planned handover, verified records and one onboarding engineer from GS IT.";
// Open Graph and Twitter description: its own text (SEO sheet, "Updates" tab, row 4872); the meta description stays
const OG_DESCRIPTION =
  "Move your IT AMC to GS IT in Dubai with a free environment assessment, verified records, a transition planned around your notice period and one engineer.";

// Share image: the mobile banner (structured-handover/mobile-banner.jpg), with its real size and type and the banner alt.
export async function switchingAmcMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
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

// Service schema with an OfferCatalog. The text fields are from the SEO sheet ("product and partner seo", row 112);
// category is the same as on /it-amc-dubai. The offers are read from the four visible handover steps
// ("A Planned IT AMC Handover, Start to Finish"), so the schema follows the steps.
// provider, url and areaServed come from the helper.
export const switchingAmcService = serviceSchema({
  path: PATH,
  name: "IT AMC Provider Switching in Dubai",
  serviceType: "IT AMC handover",
  category: "IT Annual Maintenance Services",
  description: DESCRIPTION,
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "IT AMC Provider Switching in Dubai",
    offers: offersFrom(handoverData.steps, (s) => s.title, (s) => s.description),
  },
});

// FAQPage, its questions and answers from the visible FAQ, and the Service. The ProfessionalService block is
// printed on every page by the shared layout (common/BusinessJsonLd.tsx); the Service provider points at it.
export function switchingAmcJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqHeaderData.faqData),
    },
    switchingAmcService,
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
