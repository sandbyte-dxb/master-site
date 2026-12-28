import { CANONICAL_SITE } from "../common/site";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { methodsData } from "./data";

// Page address on the live domain (og:url, schema IDs)
const URL = `${CANONICAL_SITE}/biometric-attendance-solutions-dubai`;

const title = "Biometric Attendance Solutions in Dubai | GS IT";
const description =
  "GS IT designs and installs biometric time attendance systems in Dubai with fingerprint and facial recognition, multi-site tracking and payroll integration.";

export const seo = {
  title,
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    locale: "en_AE",
    twitterSite: "@gsituae",
    title: "Smarter Biometric Time and Attendance Management | GS IT",
    description:
      "Connect employee clock-ins, branch attendance and payroll with biometric attendance solutions designed and installed by GS IT in Dubai.",
  },
  // The page's own schema: FAQPage, filled by the page from the visible FAQ. The business (ProfessionalService) is
  // printed site-wide by the shared layout (BusinessJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/biometric-attendance-solutions-dubai",
      name: "Biometric Attendance Solutions in Dubai",
      alternateName: "Biometric Time Attendance Systems",
      serviceType: "Biometric Time Attendance",
      category: "ELV and Physical Security",
      description:
        "GS IT designs and installs biometric time attendance systems in Dubai, with fingerprint, facial, iris and voice verification options, multi-site tracking and payroll integration.",
      audience: { audienceType: "Businesses with single or multiple locations in the UAE" },
      catalog: {
        name: "Biometric Attendance Solutions",
        offers: offersFrom(methodsData.items, (c) => c.title, (c) => c.description),
      },
    }),
  ] as Record<string, unknown>[],
};
