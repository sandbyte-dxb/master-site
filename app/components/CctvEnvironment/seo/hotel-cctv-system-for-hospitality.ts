import type { EnvPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/hotel-cctv-system-for-hospitality`;
const TITLE = "Hotel CCTV System in Dubai | Hospitality Security Cameras | GS IT";
const DESCRIPTION =
  "Hotel CCTV installation in Dubai for lobbies, entrances, parking and shared areas, with SIRA-compliant design, AI analytics and 24/7 support.";

// SEO for /hotel-cctv-system-for-hospitality: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/hotel-cctv-system-for-hospitality.ts. The FAQPage questions come from the visible FAQ there.
export const pageSeo: EnvPageSeo = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    ogTitle: "Hotel & Hospitality CCTV in Dubai | SIRA-Ready Surveillance | GS IT",
    ogDescription:
      "Protect guests and property with discreet, SIRA-ready CCTV for hotels and resorts in Dubai, planned zone by zone around guest privacy.",
    // Share image: app/(user)/hotel-cctv-system-for-hospitality/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/cctv-hotel/hotel-cctv-system-dubai-hero.jpg",
    imageWidth: 920,
    imageHeight: 765,
    imageAlt:
      "Hotel reception desk in a bright lobby with a dome security camera on the wall",
    crumb: "Hotel CCTV",
  },
  // Schema from the SEO handoff, each block printed as its own script by the page.
  // The FAQPage questions follow the visible FAQ (envPageJsonLd in ../seo.ts).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/hotel-cctv-system-for-hospitality",
      name: "Hotel and Hospitality CCTV Solutions in Dubai",
      alternateName: "Hotel CCTV Systems",
      serviceType: "Hotel CCTV Installation",
      category: "ELV and Physical Security",
      description:
        "GS IT designs and installs SIRA-compliant hotel CCTV in Dubai for lobbies, entrances, parking, restaurants and back-of-house areas.",
      audience: { audienceType: "Hotels and hospitality properties" },
    }),
  ],
};
