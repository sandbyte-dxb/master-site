// SEO for /visitor-management-system, from the SEO handoff: head tags (seo) and JSON-LD (jsonLd), used by ../visitor-management-system.ts.
import type { ElvPage } from "../../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { ROBOTS } from "../shared";

export const IMG = "/assets/images/visitor-management-system";
// Schema IDs and URLs on the live domain
const LIVE = `${CANONICAL_SITE}/visitor-management-system`;
const TITLE = "Visitor Management System Dubai | Check-In Kiosks | GS IT";
const DESCRIPTION =
  "Visitor management systems in Dubai with Emirates ID reading, QR pre-registration, visitor badges & access control links. Book a site survey with GS IT.";
const OG_TITLE = "Smarter Visitor Check-In and Reception Management | GS IT";
const OG_DESCRIPTION =
  "Simplify visitor registration, Emirates ID verification, digital badges and secure building access with GS IT's visitor management solutions in Dubai.";
export const HERO_ALT = "Receptionist helping a visitor check in on a tablet at an office reception desk";

export const seo: ElvPage["seo"] = {
  title: TITLE,
  description: DESCRIPTION,
  robots: ROBOTS,
  ogTitle: OG_TITLE,
  ogDescription: OG_DESCRIPTION,
  ogUrl: LIVE,
  // Share image: page.tsx reads it from the mobile banner (bannerShareImage); this is only the fallback
  image: `${IMG}/visitor-mobile-hero.jpg`,
  imageWidth: 525,
  imageHeight: 585,
  imageType: "image/jpeg",
  imageAlt: HERO_ALT,
  twitterTitle: OG_TITLE,
  twitterDescription: OG_DESCRIPTION,
};

export const jsonLd: ElvPage["jsonLd"] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${LIVE}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
      { "@type": "ListItem", position: 2, name: "ELV Solutions", item: `${CANONICAL_SITE}/elv-company-in-dubai` },
      { "@type": "ListItem", position: 3, name: "Visitor Management Systems", item: LIVE },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${LIVE}#faq`,
    // mainEntity: built from the visible FAQ (elvJsonLd), all 10 questions
  },
];

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc. The offers are read from the visible
// cards of the section with id "solutions" (all groups, in page order), so editing those cards updates the schema too.
export const service: ElvPage["service"] = {
  name: "Visitor Management Systems in Dubai",
  alternateName: "Visitor Check-In Kiosks",
  serviceType: "Visitor Management System Installation",
  category: "ELV and Physical Security",
  description:
    "GS IT deploys visitor management systems for businesses across the UAE that register, verify and badge guests, with Emirates ID reading, QR pre-registration and access control links.",
  audience: { audienceType: "Offices, multi-tenant towers, healthcare, schools, industrial sites and government offices" },
  catalog: { name: "Visitor Management Solutions", fromSection: "solutions" },
};
