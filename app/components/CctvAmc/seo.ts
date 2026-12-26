import { CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

// SEO for /cctv-amc-services-dubai: meta, OG/Twitter and schema. The page content stays in ./data.ts.
// The share image comes from the banner (bannerShareImage in the page), and the FAQPage questions from the visible FAQ (withVisibleFaq in the page).
const URL = `${CANONICAL_SITE}/cctv-amc-services-dubai`;

export const seo = {
  url: "/cctv-amc-services-dubai",
  title: "CCTV AMC Dubai | CCTV Annual Maintenance Contract | GS IT",
  description:
    "CCTV AMC in Dubai from GS IT: preventive maintenance visits, repairs, DVR/NVR and recording checks, with comprehensive or non-comprehensive contracts.",
  ogTitle: "CCTV AMC in Dubai: Maintenance Contracts and Repairs | GS IT",
  ogDescription:
    "Annual CCTV maintenance contracts in Dubai with scheduled preventive visits, repairs and a written report after every visit. Choose comprehensive or non-comprehensive cover.",
};

// Schema: FAQPage. The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx).
export const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${CANONICAL_SITE}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "CCTV Solutions",
        item: `${CANONICAL_SITE}/cctv-solutions`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "CCTV AMC and Maintenance",
        item: URL,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "CCTV AMC and Maintenance Contracts in Dubai",
    alternateName: "CCTV Annual Maintenance Contract",
    serviceType: "CCTV Annual Maintenance Contract (AMC)",
    category: "ELV and Physical Security",
    url: canonicalUrl("/cctv-amc-services-dubai"),
    description:
      "GS IT provides CCTV annual maintenance contracts in Dubai with scheduled preventive visits, repairs, DVR/NVR and recording checks and a written report after every visit.",
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Businesses in Dubai and the UAE",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "CCTV AMC Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "CCTV preventive maintenance",
            description:
              "Scheduled camera servicing that keeps every camera clear and recording.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Recording & storage checks",
            description:
              "Makes sure footage is recorded, saved and easy to find.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "DVR/NVR maintenance, network & power",
            description:
              "Keeps recorders, network links and power supplies reliable.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "CCTV repair & troubleshooting",
            description:
              "We find and fix the problem when part of the system stops working.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Comprehensive AMC",
            description:
              "For businesses that want predictable annual costs for maintenance and covered repairs.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Non-Comprehensive AMC",
            description:
              "For businesses that prefer a lower annual fee and want to approve each replacement purchase.",
          },
        },
      ],
    },
  },
];
