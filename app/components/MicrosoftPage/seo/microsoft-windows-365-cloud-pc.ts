import type { MicrosoftPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page as content } from "../data/microsoft-windows-365-cloud-pc";

// SEO for /microsoft-windows-365-cloud-pc: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/microsoft-windows-365-cloud-pc.ts.

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/microsoft-windows-365-cloud-pc`;
const TITLE = "Windows 365 Cloud PC in Dubai | Setup and Support | GS IT";
const DESCRIPTION =
  "Windows 365 Cloud PC in Dubai: a full Windows desktop streamed to any device. GS IT sizes, sets up, secures and supports Cloud PCs for UAE businesses.";

export const pageSeo: MicrosoftPageSeo = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    ogTitle: "Windows 365 Cloud PC Setup and Support in Dubai | GS IT",
    ogDescription:
      "Compare Windows 365 Business, Enterprise, Flex and Reserve. GS IT sizes, pilots and supports Cloud PCs for UAE businesses, with UAE North hosting on Enterprise.",
    // Share image: app/(user)/microsoft-windows-365-cloud-pc/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/microsoft-windows-365-cloud-pc-mob-banner.jpeg",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/microsoft-windows-365-cloud-pc/page.tsx.
  // primaryImageOfPage is set from the banner in page.tsx, and the FAQPage questions from the visible FAQ.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Microsoft", item: `${CANONICAL_SITE}/microsoft-partner-dubai` },
        { "@type": "ListItem", position: 2, name: "Microsoft 365", item: `${CANONICAL_SITE}/microsoft-365` },
        { "@type": "ListItem", position: 3, name: "Windows 365", item: URL },
      ],
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/microsoft-windows-365-cloud-pc",
      name: "Windows 365 Cloud PC Setup and Support in Dubai",
      alternateName: "Windows 365 Cloud PC in Dubai",
      serviceType: "Windows 365 Cloud PC",
      category: "Cloud Services",
      description:
        "GS IT helps UAE businesses choose the right Windows 365 edition, size, set up and secure Cloud PCs, and support the people using them on any device.",
      audience: { audienceType: "Businesses in Dubai and the UAE" },
      catalog: {
        name: "Windows 365 Cloud PC Editions",
        offers: offersFrom(sectionOfType(content.sections, "editions", "products", "/microsoft-windows-365-cloud-pc").data.data, (c) => c.title, (c) => c.lead),
      },
    }),
  ],
};
