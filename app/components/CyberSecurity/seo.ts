import { SITE } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { faqHeaderData, servicesData } from "./data";

// JSON-LD for /cyber-security-solutions-dubai, from the SEO handoff.
// www.gs-it.ae and staging addresses in the handoff are written with SITE, like the other pages.
const PATH = "/cyber-security-solutions-dubai";
const URL = `${SITE}${PATH}`;

const blocks = [
  // Questions come from the visible FAQ so the two always match
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    inLanguage: "en",
    mainEntity: faqHeaderData.faqData.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: f.answer.trim() },
    })),
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
  // Offers: the visible service cards, grouped under their tab (category) names
  serviceSchema({
    path: PATH,
    name: "Cybersecurity Services in Dubai",
    alternateName: "Cybersecurity Solutions in Dubai",
    serviceType: "Cybersecurity",
    category: "Cybersecurity Services",
    description:
      "GS IT provides cybersecurity services in Dubai covering network and application security, endpoint and email security, identity and access, detection and response, and data protection and recovery.",
    audience: { audienceType: "Businesses in Dubai and the UAE" },
    catalog: {
      name: "Cybersecurity Services",
      groups: servicesData.categories.map((cat) => ({ name: cat.name, offers: offersFrom(cat.services, (c) => c.title, (c) => c.text) })),
    },
  }),
];

export const cyberSecurityJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
