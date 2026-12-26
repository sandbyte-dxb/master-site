import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import data from "./data.json";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";

// Head tags and JSON-LD for /av-annual-maintenance-contract, from the SEO handoff
const PATH = "/av-annual-maintenance-contract";
const URL = `${SITE}${PATH}`;
const TITLE = "AV AMC in Dubai | AV Annual Maintenance Contract | GS IT";
const DESCRIPTION =
  "GS IT offers AV AMC services in Dubai with preventive maintenance, helpdesk support, onsite troubleshooting and three annual maintenance plans. Get a quote.";
const OG_TITLE = "Reliable AV Maintenance & Support Plans in Dubai | GS IT";
const OG_DESCRIPTION =
  "Keep your audiovisual systems running reliably with scheduled maintenance, remote health checks, onsite support and flexible annual maintenance contracts from GS IT.";
// Mobile banner, as asked for the share image
const IMAGE = {
  url: `${SITE}/assets/images/av-annual-maintenance/mob-banner.jpeg`,
  secureUrl: `${SITE}/assets/images/av-annual-maintenance/mob-banner.jpeg`,
  type: "image/jpeg",
  width: 716,
  height: 734,
  alt: "Maintenance technician reviewing technical documentation beside equipment",
};

export const avAmcMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_AE",
    url: URL,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [{ url: IMAGE.url, alt: IMAGE.alt }],
  },
};

const blocks = [
  // Questions come from the visible FAQ so the two always match
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    mainEntity: data.faqHeaderData.faqData.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: f.answer.trim() },
    })),
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
  serviceSchema({
    path: "/av-annual-maintenance-contract",
    name: "AV Annual Maintenance Contract (AV AMC) in Dubai",
    alternateName: "AV AMC in Dubai",
    serviceType: "AV Annual Maintenance Contract (AMC)",
    category: "Audio Visual Services",
    description:
      "GS IT provides AV annual maintenance contracts in Dubai that bring together a dedicated AV engineer, scheduled preventive maintenance, helpdesk support and on-site fixes for meeting rooms, boardrooms and event spaces.",
    audience: { audienceType: "Businesses running meeting rooms, boardrooms and event spaces" },
    catalog: {
      name: "AV AMC Plans",
      offers: offersFrom(data.plansData.plans, (c) => c.title, (c) => c.text),
    },
  }),
];

export const avAmcJsonLd = () =>
  JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
