import { CANONICAL_SITE } from "../common/site";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

// Page address on the live domain (og:url, canonical, schema IDs)
const URL = `${CANONICAL_SITE}/interactive-display-solutions`;

const title = "Interactive Display Solutions in Dubai | Touch Panels | GS IT";
const description =
  'GS IT supplies, installs and supports interactive flat panels from 55" to 105" for meeting rooms, classrooms and boardrooms across Dubai and the UAE.';

export const seo = {
  title,
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    title: "Interactive Screens and Touch Displays for Dubai Workspaces | GS IT",
    description:
      'Interactive flat panels from 55" to 105" with 4K touch, wireless presentation and Teams or Zoom support. GS IT installs and supports them across Dubai and the UAE.',
  },
  // The page's own schema: FAQPage, filled by the page from the visible FAQ (plus any breadcrumb, hidden site-wide).
  // ProfessionalService is printed site-wide by the shared layout (BusinessJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Interactive Display Solutions", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/interactive-display-solutions",
      name: "Interactive Display Solutions in Dubai",
      alternateName: "Interactive Flat Panels",
      serviceType: "Interactive Display Installation",
      category: "Audio Visual Services",
      description:
        "GS IT supplies, installs and supports interactive flat panels for meeting rooms, classrooms and boardrooms across Dubai and the UAE.",
      audience: { audienceType: "Workplaces, schools and public venues" },
    }),
  ] as Record<string, unknown>[],
};
