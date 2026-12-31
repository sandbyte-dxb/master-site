import type { MicrosoftPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { page as content } from "../data/microsoft-partner-dubai";
import { portfolioFormatted } from "@/app/components/common/data";

// SEO for /microsoft-partner-dubai: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/microsoft-partner-dubai.ts.

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/microsoft-partner-dubai`;
const TITLE = "Microsoft Partner in Dubai | Microsoft 365 and Azure | GS IT";
const DESCRIPTION = `GS IT is a Microsoft Solutions Partner in Dubai for Microsoft 365, security and Azure. Licensing, migration and support, trusted by ${portfolioFormatted.clients}+ UAE clients.`;

export const pageSeo: MicrosoftPageSeo = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    ogTitle: "GS IT: Your Microsoft Partner in Dubai",
    ogDescription: "Microsoft 365, security and Azure licensing, migration and support for UAE businesses, from one accountable GS IT team.",
    // Share image: app/(user)/microsoft-partner-dubai/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/microsoft-partner-dubai-mob-banner-v2.jpg",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/microsoft-partner-dubai/page.tsx.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Microsoft", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    // Offers: the product family cards that link to their own page; the "older software" card (it opens the enquiry form) is left out
    serviceSchema({
      path: "/microsoft-partner-dubai",
      name: "Microsoft Licensing, Migration and Support in Dubai",
      alternateName: "Microsoft Partner in Dubai",
      serviceType: "Microsoft Licensing and Support",
      category: "Microsoft Services",
      description:
        "GS IT supplies Microsoft 365, Microsoft security and Azure to businesses in Dubai and across the UAE, covering licensing, migration, security setup and support after go-live.",
      audience: { audienceType: "Businesses in Dubai and the UAE" },
      catalog: {
        name: "Microsoft Products and Services",
        offers: offersFrom(sectionOfType(content.sections, "range", "families", "/microsoft-partner-dubai").data.data.filter((f) => f.link && !f.link.href.startsWith("#")), (c) => c.title, (c) => c.lead),
      },
    }),
  ],
};
