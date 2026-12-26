// SEO for /ai-video-analytics-anpr, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by ../ai-video-analytics-anpr.ts.
import type { ElvPage } from "../../types";
import {
  SITE,
  CANONICAL_SITE,
  canonicalUrl,
} from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";
import { ROBOTS } from "../shared";

export const IMG = "/assets/images/ai-video-analytics-anpr";
const TITLE = "AI Video Analytics & ANPR Cameras Dubai | GS IT";
const DESCRIPTION =
  "AI video analytics & ANPR cameras in Dubai: number plate recognition, intrusion alerts, people counting & forensic search on your CCTV. Book a site survey.";
export const HERO_ALT =
  "AI video analytics labelling each pedestrian, bag and cyclist in a city plaza";
// Share title & description from the SEO handoff (og: and twitter:)
const SHARE_TITLE =
  "Intelligent CCTV Analytics & Number Plate Recognition | GS IT";
const SHARE_DESCRIPTION =
  "Turn CCTV footage into actionable insights with GS IT's AI video analytics, ANPR, intrusion detection and intelligent vehicle monitoring solutions in Dubai.";

export const seo: ElvPage["seo"] = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogTitle: SHARE_TITLE,
  ogDescription: SHARE_DESCRIPTION,
  ogUrl: `${CANONICAL_SITE}/ai-video-analytics-anpr`,
  image: `${IMG}/ai-video-analytics-anpr-og.jpg`,
  imageWidth: 1200,
  imageHeight: 630,
  imageType: "image/jpeg",
  imageAlt: HERO_ALT,
  twitterTitle: SHARE_TITLE,
  twitterDescription: SHARE_DESCRIPTION,
};

// Schema from the SEO handoff: BreadcrumbList (hidden site-wide) and FAQPage. The FAQPage questions follow the visible FAQ.
export const jsonLd: ElvPage["jsonLd"] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE}/ai-video-analytics-anpr#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "CCTV Solutions",
        item: `${SITE}/cctv-solutions`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "AI Video Analytics & ANPR",
        item: `${SITE}/ai-video-analytics-anpr`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${CANONICAL_SITE}/ai-video-analytics-anpr#faq`,
    url: `${CANONICAL_SITE}/ai-video-analytics-anpr`,
    // mainEntity: built from the visible FAQ (elvJsonLd)
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Video Analytics and ANPR Cameras in Dubai",
    alternateName: "Automatic Number Plate Recognition (ANPR)",
    serviceType: "AI Video Analytics and ANPR",
    category: "ELV and Physical Security",
    url: canonicalUrl("/ai-video-analytics-anpr"),
    description:
      "GS IT deploys AI video analytics and number plate recognition for businesses across the UAE, giving security teams timely alerts and searchable records from their CCTV footage.",
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "Sites with vehicle gates, large perimeters or many cameras",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI Video Analytics and ANPR Solutions",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "ANPR for Gate Access",
            description:
              "Approved plates lift the barrier, unknown plates wait for a guard check, and tailgating vehicles raise an alert.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Parking Entry & Exit Tracking",
            description:
              "ANPR cameras log detected vehicle entry and exit times, feeding parking charges and overstay reports.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Perimeter Intrusion Detection",
            description:
              "Rules flag a person or vehicle crossing a fence line or entering a restricted zone after hours.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Forensic Video Search",
            description:
              "Operators search recordings by object type, color or plate instead of scrolling through hours of footage.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "People Counting & Occupancy",
            description:
              "Entrance cameras count people in and out, giving live occupancy for retail floors, malls or offices.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Crowd & Queue Alerts",
            description:
              "Alerts fire when people gather beyond a set number in a lobby, queue area or exit route.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Loitering & Left-Object Alerts",
            description:
              "The system flags someone lingering near an entrance, or a bag left behind in a public area.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "PPE Detection on Work Sites",
            description:
              "Cameras on industrial sites can flag missing helmets or vests inside defined work zones.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Face Matching for Restricted Rooms",
            description:
              "Matching against an enrolled staff list supports room entry, with consent and a data protection review.",
          },
        },
      ],
    },
  },
];
