import type { MicrosoftPageSeo } from "../types";
import { CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";
import { BANNER_ALT } from "../data/cloud-migration";

// SEO for /cloud-migration: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/cloud-migration.ts.

const URL = `${CANONICAL_SITE}/cloud-migration`; // schema addresses on the live domain, as in the SEO handoff
const SEO_TITLE = "Cloud Migration Services in Dubai & the UAE | GS IT";
const OG_TITLE = "Cloud Migration in Dubai: Tested Waves, Agreed Rollback | GS IT";
const OG_DESC =
  "Move servers and applications to Microsoft Azure in tested waves, with UAE-region hosting options and a rollback path agreed before every cutover.";
const SEO_DESC =
  "Cloud migration services in Dubai and the UAE. GS IT moves servers and apps in tested waves, with in-country hosting and a rollback plan for every cutover.";

export const pageSeo: MicrosoftPageSeo = {
  seo: {
    title: SEO_TITLE,
    description: SEO_DESC,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESC,
    // Share image: the mobile banner (user's choice 2026-12-22); page.tsx reads it from the banner via bannerShareImage
    image: "/assets/images/cloud-migration/cloud-migration-mbl.webp", // was cloud-migration-og.jpg (920 x 765)
    imageWidth: 1086,
    imageHeight: 1448,
    imageType: "image/webp",
    imageAlt: BANNER_ALT,
  },
  // Schema from the SEO handoff, printed by app/(user)/cloud-migration/page.tsx (IDs on the live domain).
  jsonLd: [ 
    {
      // Questions and answers are filled from the visible FAQ (withVisibleFaq), so the two always match
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Cloud Migration Services in Dubai",
      alternateName: "Cloud Migration Solutions",
      serviceType: "Cloud Migration",
      category: "Cloud Services",
      url: canonicalUrl("/cloud-migration"),
      description:
        "GS IT moves servers, applications and data to the cloud for businesses in Dubai and the UAE, in tested waves with UAE region options for data residency and a rollback path agreed before each cutover.",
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
        name: "Cloud Migration Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Rehosting (Lift-and-Shift)",
              description:
                "Workloads move to cloud servers as-is without code modifications.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Re-platforming",
              description:
                "Minor updates offload infrastructure control to managed cloud services.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Refactoring & Rearchitecting",
              description:
                "Apps are rebuilt with cloud-native services and APIs to scale on need.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Data Center Migration",
              description:
                "Servers and storage from your server room or data center move to Microsoft Azure.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Hybrid Cloud Migration",
              description:
                "Critical data stays on site while general workloads expand online.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Cloud-to-Cloud Migration",
              description:
                "Workloads and data move into Microsoft Azure from another public cloud provider.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Database Migration",
              description:
                "Databases move to managed cloud services with replication for uptime.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Microsoft 365 & SaaS Migration",
              description:
                "Email and collaboration moves are handled by our dedicated M365 team.",
            },
          },
        ],
      },
    },
  ],
};
