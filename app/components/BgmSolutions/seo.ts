import { CANONICAL_SITE } from "../common/site";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { servicesData } from "./data";

// Page address on the live domain (og:url, schema IDs)
const URL = `${CANONICAL_SITE}/bgm-solutions`;

const bgmService = serviceSchema({
  path: "/bgm-solutions",
  name: "BGM Solutions in Dubai",
  alternateName: "Multi-Zone Background Music Systems",
  serviceType: "Background Music (BGM) System Installation",
  category: "Audio Visual Services",
  description:
    "GS IT designs and installs multi-zone background music systems for commercial sites in Dubai and the UAE, with speaker coverage planned area by area from a measured site survey.",
  audience: { audienceType: "Hotels, malls, supermarkets, offices, showrooms and healthcare facilities" },
  catalog: {
    name: "BGM Solutions",
    offers: offersFrom(servicesData.servicesData, (card) => card.title, (card) => card.description),
  },
});

const title = "BGM Solutions in Dubai | Multi-Zone Background Music | GS IT";
const description =
  "Multi-zone BGM systems for hotels, malls, offices and healthcare sites in Dubai and the UAE. Site survey, design, installation and AMC. Book a free walkthrough.";

export const seo = {
  title,
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    locale: "en_AE",
    twitterSite: "@gsituae",
    title: "BGM Solutions in Dubai: Multi-Zone Background Music | GS IT",
    description:
      "Plan, install and tune multi-zone background music for hotels, malls, offices and clinics. GS IT starts with a measured site survey and a coverage design.",
  },
  // The page's own schema: breadcrumb (hidden site-wide) and FAQPage, filled by the page from the visible FAQ.
  // ProfessionalService is printed site-wide by the shared layout (BusinessJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "BGM Solutions", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc; its offers are read from the
    // visible "Our Solutions" cards (servicesData in data.ts), so editing those cards updates the schema too
    bgmService,
  ] as Record<string, unknown>[],
};
