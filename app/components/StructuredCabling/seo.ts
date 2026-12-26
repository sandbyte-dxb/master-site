import { CANONICAL_SITE } from "../common/site";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { servicesProvideData } from "./data";

// Page address on the live domain (og:url, canonical, schema IDs)
const URL = `${CANONICAL_SITE}/structured-cabling-company`;

const description =
  "Looking for a structured cabling company in Dubai? GS IT provides network cabling design, installation, testing and maintenance for businesses. Get a quote.";

export const seo = {
  title: "Structured Cabling Company in Dubai | Cabeling Solutions | GS IT",
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    title: "Structured Cabling in Dubai: Tested Cat6A & Fiber | GS IT",
    description:
      "Certification-tested Cat6, Cat6A and fiber optic cabling for UAE offices, warehouses and commercial spaces. Tested link by link. Documented port by port.",
  },
  // The page's own schema: FAQPage, its questions and answers filled by the page from the visible FAQ.
  // ProfessionalService is printed site-wide by the shared layout (BusinessJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    // Offers: the visible "Complete Structured Cabling Services" cards
    serviceSchema({
      path: "/structured-cabling-company",
      name: "Structured Cabling Services in Dubai",
      alternateName: "Network Cabling Services",
      serviceType: "Structured Cabling",
      category: "IT Infrastructure Services",
      description:
        "GS IT provides structured cabling in Dubai and across the UAE, covering the design, installation, testing and documentation of Cat6, Cat6A and fiber optic network infrastructure for offices, warehouses and commercial spaces.",
      audience: { audienceType: "Offices, warehouses and commercial facilities" },
      catalog: {
        name: "Structured Cabling Services",
        offers: offersFrom(servicesProvideData.items, (c) => c.title, (c) => c.text),
      },
    }),
  ] as Record<string, unknown>[],
};
