import type { Metadata } from "next";
import {
  CANONICAL_SITE,
  canonicalUrl,
  siteRobots,
} from "@/app/components/common/site";
import { bannerData, faqHeaderData } from "./data";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

// Head tags and JSON-LD for /cloud-and-ai-solutions, from the handoff's <head> (ai50 Cloud & AI handoff)
// Page IDs and URLs are on the live domain (CANONICAL_SITE); the share image stays on SITE, where the files are served.
// The ProfessionalService block is printed site-wide by the shared layout (BusinessJsonLd).
const PATH = "/cloud-and-ai-solutions";
const PAGE = `${CANONICAL_SITE}${PATH}`;
const TITLE = "Cloud Solutions in Dubai | Microsoft 365, Azure & AI | GS IT";
const DESCRIPTION =
  "Cloud solutions in Dubai from GS IT: Microsoft 365, Azure, Copilot, AI agents, cloud migration, desktop as a service and web hosting, managed by certified engineers.";
const OG_TITLE = "Cloud & AI Solutions in Dubai | GS IT";
const OG_DESCRIPTION =
  "Microsoft 365, Azure, Copilot, AI agents, cloud migration, backup and disaster recovery, planned, deployed and managed by GS IT across the UAE.";
// Share image (og:image / twitter:image): the page's mobile banner, with its real size and type read from the file
// and the banner alt, through bannerShareImage, so it follows the banner by itself.
export async function cloudSolutionsMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots(
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ),
    alternates: { canonical: canonicalUrl(PATH) },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: PAGE,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [{ url: image.url, alt: image.alt }] : undefined,
    },
  };
}

// The FAQPage questions are filled from the visible FAQ so the two always match
const blocks: Record<string, unknown>[] = [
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
        name: "Cloud & AI Solutions",
        item: PAGE,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE}#faq`,
    mainEntity: [],
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Cloud and AI Solutions in Dubai",
    alternateName: "Cloud Solutions in Dubai",
    serviceType: "Cloud and AI Services",
    category: "Cloud Services",
    url: canonicalUrl("/cloud-and-ai-solutions"),
    description:
      "GS IT delivers cloud and AI solutions in Dubai, covering Microsoft 365, Azure, Copilot, AI agents, cloud migration, desktop as a service and web hosting, with automated backup and secure workload management.",
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "Small and medium-sized businesses, enterprises and multi-branch businesses",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cloud and AI Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Microsoft 365",
            description:
              "We license, set up and migrate email, files and Teams with security policies configured for your organization.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Microsoft Security",
            description:
              "Identity protection, device compliance checks and threat detection guard your users and cloud apps.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Azure Cloud",
            description:
              "Your workloads run on Azure virtual machines and platform services that our engineers deploy and monitor.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Microsoft Copilot",
            description:
              "We handle Copilot licensing and readiness checks, then support the rollout as teams start drafting and summarizing in Microsoft 365.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Agents & Automation",
            description:
              "Routine work like approvals, requests and data entry moves to custom AI agents and automated workflows.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cloud Migration",
            description:
              "Servers, files and applications move to the cloud in phases after a readiness assessment, keeping disruption low.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Desktop as a Service (DaaS)",
            description:
              "Your staff opens secure cloud desktops from any device, hosted in UAE regions and managed by our team.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web Hosting",
            description:
              "Business website hosting across shared, VPS, dedicated or cloud servers with migration and support.",
          },
        },
      ],
    },
  },
];

export const cloudSolutionsJsonLd = () =>
  JSON.stringify(
    blocks.map((b) =>
      b["@type"] === "FAQPage"
        ? {
            ...b,
            mainEntity: faqHeaderData.faqData.map((f) => ({
              "@type": "Question",
              name: f.question.trim(),
              acceptedAnswer: { "@type": "Answer", text: f.answer.trim() },
            })),
          }
        : b,
    ),
    schemaFilter,
  ).replace(/</g, "\\u003c");
