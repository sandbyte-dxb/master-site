// SEO for /ai-agents-automation, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by data.ts.
import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";
import { ROBOTS } from "../shared/it-infrastructure-shared";

const IMG = "/assets/images/ai-agents-automation";
const PAGE = `${CANONICAL_SITE}/ai-agents-automation`;
const TITLE = "AI Agent Development & Automation Services Dubai | GS IT";
const OG_TITLE = "AI Agents & Automation Services in Dubai | GS IT";
const DESCRIPTION =
  "AI agent development and workflow automation services in Dubai and the UAE. GS IT builds and supports AI agents that connect to the systems you already use.";
const OG_DESCRIPTION =
  "Workflow automation, document processing and AI agents that connect to your existing systems, delivered and supported by GS IT across the UAE.";
export const HERO_ALT =
  "AI chip hub linked to business icons, over a person working on a laptop";

export const seo: CyberSolutionPage["seo"] = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogSiteName: "GS IT",
  ogLocale: "en_US",
  ogTitle: OG_TITLE,
  ogDescription: OG_DESCRIPTION,
  // Share image: the page's mobile banner (its real size and type)
  image: `${IMG}/ai-agents-automation-mob-banners.jpg`,
  imageWidth: 900,
  imageHeight: 810,
  imageAlt: HERO_ALT,
  imageType: "image/jpeg",
  secureUrl: true,
  ogUrl: PAGE,
  twitterSite: "@gsituae",
  twitterTitle: OG_TITLE,
  twitterDescription: OG_DESCRIPTION,
};

// Schema from the SEO handoff: IDs and URLs on the live domain, images on SITE where the files are served.
// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
export const jsonLd: CyberSolutionPage["jsonLd"] = [
  {
    // Questions and answers are filled from the visible FAQ (CyberSolutions/seo.ts), so the two always match
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE}#faq`,
    mainEntity: [],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${PAGE}#breadcrumb`,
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
        name: "AI Agents & Automation Services in Dubai",
        item: PAGE,
      },
    ],
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Agents and Automation Services in Dubai",
    alternateName: "AI Agent Development Services",
    serviceType: "AI Agent Development and Workflow Automation",
    category: "Cloud Services",
    url: canonicalUrl("/ai-agents-automation"),
    description:
      "GS IT delivers AI agent development and workflow automation services in Dubai and across the UAE, customized to business processes and connected to existing applications.",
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
      name: "AI Agent and Automation Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Workflow Automation",
            description:
              "Manage recurring business tasks more efficiently through workflow automation.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Chatbots & Customer Support",
            description:
              "AI agents answer routine inquiries and extend your service team's reach.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Document & Email Automation",
            description:
              "Spend less time sorting and processing incoming business information.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Knowledge Assistants",
            description:
              "Company knowledge becomes more accessible through AI-powered assistance.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Automated Reporting",
            description:
              "Routine reports reach the relevant teams with minimal manual preparation.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI & Business Application Integration",
            description:
              "AI capabilities are added to the supported applications your teams use.",
          },
        },
      ],
    },
  },
];
