import type { EnvPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/commercial-building-cctv-surveillance-system`;
const TITLE = "Commercial Building CCTV Installation in Dubai | GS IT";
const DESCRIPTION =
  "Commercial building CCTV installation in Dubai for office towers, malls and mixed-use properties, with central monitoring, 4K cameras and support.";

// SEO for /commercial-building-cctv-surveillance-system: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/commercial-building-cctv-surveillance-system.ts. The FAQPage questions come from the visible FAQ there.
export const pageSeo: EnvPageSeo = {
  "seo": {
    "title": TITLE,
    "description": DESCRIPTION,
    "ogTitle": "CCTV for Commercial Buildings in Dubai: Towers, Malls & Mixed-Use | GS IT",
    "ogDescription": "Survey, install and monitor CCTV across lobbies, lifts, car parks and loading docks, with SIRA-approved engineers and 24/7 support for your building.",
    // Share image: app/(user)/commercial-building-cctv-surveillance-system/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    "image": "/assets/images/cctv-commercial-building/commercial-building-cctv-dubai-mob-banner-new.jpg",
    "imageWidth": 598,
    "imageHeight": 564,
    "imageAlt": "Shopping mall corridor with a ceiling dome CCTV camera above the storefronts",
    "crumb": "Commercial Building CCTV"
  },
  // Schema from the SEO handoff, each block printed as its own script by the page.
  // The FAQPage questions follow the visible FAQ (envPageJsonLd in ../seo.ts).
  "jsonLd": [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/commercial-building-cctv-surveillance-system",
      name: "Commercial Building CCTV Installation in Dubai",
      alternateName: "Commercial Building CCTV Systems",
      serviceType: "Commercial Building CCTV Installation",
      category: "ELV and Physical Security",
      description:
        "GS IT installs commercial building CCTV in Dubai for office towers, malls and mixed-use buildings, with wide coverage, clear visibility and central monitoring.",
      audience: { audienceType: "Office towers, malls and mixed-use buildings" },
    }),
  ]
};
