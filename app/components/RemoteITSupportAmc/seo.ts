import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData, scopeData } from "./data";

// SEO for /remote-it-support-dubai, from the handoff's <head> and schema: meta, OG/Twitter and JSON-LD.
// Page URLs and @ids on the live domain (canonicalUrl). No BreadcrumbList: the handoff leaves it out.
// The ProfessionalService block is printed site-wide by the shared layout; the Service points at it (businessRef).
const PATH = "/remote-it-support-dubai";
const URL = canonicalUrl(PATH);
const TITLE = "Remote IT Support Dubai | Remote-Only IT AMC | GS IT";
const DESCRIPTION =
  "Remote IT support in Dubai on an annual contract. 0–10 minute remote response, L1–L3 escalation and cover from 8×5 to 24×7. Get a quote from GS IT.";
// OG and Twitter wording from the handoff (the meta title and description above stay as they are)
const OG_TITLE = "Remote IT Support AMC in Dubai | GS IT";
const OG_DESCRIPTION =
  "Annual remote IT support for Dubai businesses: a help desk, L1–L3 escalation and a 0–10 minute remote response, with cover from 8×5 to 24×7.";

// Share image: the mobile banner, its real size and type, and the banner alt (bannerShareImage).
// Async because bannerShareImage reads the file; the route uses this as its generateMetadata.
export async function remoteItSupportMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots("index, follow"),
    alternates: { canonical: URL },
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
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      // Same image as OG, with its type, width and height (twitter:image:type/width/height)
      images: image ? [image] : undefined,
    },
  };
}

// Cards in the "Remote IT Services, Under One Contract" section that describe contract terms, not a service
// (the doc leaves them out of the catalog).
const NOT_A_SERVICE = ["SLA and Service Management"];

// Service, then the FAQPage with its questions from the visible FAQ
const blocks: Record<string, unknown>[] = [
  // Service schema from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc (replaces the page's earlier
  // Service block). Catalog read from the visible scope section: each group is a main service, its cards the sub-services.
  serviceSchema({
    path: PATH,
    name: "Remote IT Support AMC in Dubai",
    alternateName: "Remote-Only IT AMC",
    serviceType: "Remote IT Support",
    category: "IT Annual Maintenance Services",
    description:
      "GS IT provides remote IT support to businesses in Dubai and across the UAE on an annual contract, covering the help desk, preventive maintenance, servers, networks, Microsoft 365 and security, with a 0–10 minute remote response within agreed support hours and no site visits.",
    audience: {
      audienceType:
        "Companies with cloud-based systems, staff in several places or an on-site IT person who needs specialist support",
    },
    catalog: {
      name: "Remote IT Support Services",
      groups: scopeData.data.map((g) => ({
        name: g.title,
        offers: offersFrom(
          g.cards.filter((c) => !NOT_A_SERVICE.includes(c.title)),
          (c) => c.title,
          (c) => c.description,
        ),
      })),
    },
  }),
  {
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    mainEntity: faqQuestions(faqHeaderData.faqData),
  },
];

/** One JSON string per block, each with its own @context; the route prints each in its own script tag. */
export const remoteItSupportJsonLd = () =>
  blocks.map((b) => JSON.stringify({ "@context": "https://schema.org", ...b }).replace(/</g, "\\u003c"));
