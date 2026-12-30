import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { offersFrom, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { data, faqItems } from "./data";

// Head tags and JSON-LD for /command-and-control-center-solutions, from the approved page design
// (AGENTS.md "SEO files: one per page"). Visible page content, including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/command-and-control-center-solutions";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Command and Control Center Solutions Dubai | GS IT";
const DESCRIPTION =
  "Command and control center solutions in Dubai from GS IT: video walls, operator consoles and control systems, designed, installed and supported by one partner.";
const SHARE_TITLE = "Command and Control Center Solutions in Dubai | GS IT";
const SHARE_DESCRIPTION =
  "GS IT designs, builds and supports command and control centers in Dubai and the UAE: video walls, operator consoles, control systems and the network behind them.";

// Share image: the mobile banner (a crop of the hero photo), with its real size and type and the banner alt.
// The design points og:image at the desktop banner; the site's rule is the page's mobile banner.
export async function commandControlCenterMetadata(): Promise<Metadata> {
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
      title: SHARE_TITLE,
      description: SHARE_DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: SHARE_TITLE,
      description: SHARE_DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// Service schema with an OfferCatalog. The text fields are from the SEO sheet ("product and partner seo", row 10);
// category is the same as on the other AV pages. The offers are read from the six visible center type cards,
// so the schema follows the cards. provider, url and areaServed come from the helper.
export const commandControlCenterService = serviceSchema({
  path: PATH,
  name: "Command & Control Center Solutions in Dubai",
  serviceType: "Command and control center design and installation",
  category: "Audio Visual Services",
  description:
    "Command and control center solutions in Dubai from GS IT: video walls, operator consoles and control systems, designed, installed and supported by one partner.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Command & Control Center Solutions in Dubai",
    offers: offersFrom(data.typesData.types, (t) => t.title, (t) => t.lead),
  },
});

// FAQPage, its questions and answers from the visible FAQ, and the Service. The ProfessionalService block is
// printed on every page by the shared layout (common/BusinessJsonLd.tsx); the Service provider points at it.
export async function commandControlCenterJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqItems),
    },
    commandControlCenterService,
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
