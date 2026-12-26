import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { desktopAsAService as content } from "./data";
import { ROBOTS } from "../shared/it-infrastructure-shared";

// SEO for /desktop-as-a-service: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/desktop-as-a-service/page.tsx joins the two.
// Share image: the page's own -og.jpg (an exception, like the NOC, IT outsourcing and device encryption pages), not the mobile banner.
// The FAQPage questions follow the visible FAQ (solutionJsonLd).
const SLUG = "desktop-as-a-service";
const PAGE = `${CANONICAL_SITE}/${SLUG}`; // og:url and schema addresses on the live domain, as in the SEO handoff
const TITLE = "Desktop as a Service in Dubai | Virtual Desktop Services | GS IT";
const OG_TITLE = "Desktop as a Service in Dubai | GS IT";
const DESCRIPTION =
  "Desktop as a service in Dubai and across the UAE. GS IT plans, deploys and manages secure cloud desktops your staff can open from any device.";
const OG_DESCRIPTION = "Secure cloud desktops your staff can open from any device, planned and managed by GS IT across the UAE.";
const OG_IMAGE = "/assets/images/desktop-as-a-service/daas-og.jpg";

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogUrl: PAGE,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    image: OG_IMAGE,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: "image/jpeg",
    imageAlt: "GS IT Desktop as a Service: a laptop, monitor and tablet on an office desk, each showing the same cloud desktop",
    twitterSite: "@gsituae",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${PAGE}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cloud & AI Solutions", item: `${CANONICAL_SITE}/cloud-and-ai-solutions` },
        { "@type": "ListItem", position: 3, name: "Desktop as a Service", item: PAGE },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${PAGE}#faq`,
      url: PAGE,
      inLanguage: "en-US",
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/desktop-as-a-service",
      name: "Desktop as a Service (DaaS) in Dubai",
      alternateName: "Virtual Desktop Services",
      serviceType: "Desktop as a Service (DaaS)",
      category: "Cloud Services",
      description:
        "GS IT plans, deploys and manages desktop as a service for businesses in Dubai and across the UAE, giving staff secure cloud desktops they can open from any device.",
      audience: { audienceType: "Businesses with hybrid staff, growing teams or several locations" },
      catalog: {
        name: "Desktop as a Service Options",
        offers: offersFrom(sectionOfType(content.sections, "models", "choices", "/desktop-as-a-service").groups.flatMap((g) => g.items), (c) => c.title, (c) => c.text?.text ?? ""),
      },
    }),
  ],
};
