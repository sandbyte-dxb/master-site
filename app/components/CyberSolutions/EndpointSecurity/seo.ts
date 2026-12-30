import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { data as content } from "./data";

// SEO for /endpoint-security: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/endpoint-security/page.tsx joins the two.
// Share image, WebPage primaryImageOfPage and Service image come from the banner (bannerShareImage),
// and the FAQPage questions from the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/endpoint-security`;
const TITLE = "Endpoint Security Solutions Dubai | EPP & EDR | GS IT";
const DESCRIPTION =
  "Protect laptops, desktops and servers with GS IT’s endpoint security services in Dubai, including EPP, EDR, patch management and device control.";
const OG_TITLE = "Protect Your Business Devices with EPP & EDR | GS IT";
const OG_DESCRIPTION =
  "Prevent, detect and respond to endpoint threats with centrally managed protection for business devices, configured by GS IT engineers in Dubai.";

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: page.tsx takes it from the banner (bannerShareImage: real size, type and the banner alt)
    image: "/assets/images/cybersecurity/endpoint-security/endpoint-mobile-banner.jpeg",
    imageWidth: 882,
    imageHeight: 816,
    imageAlt: "Laptop protected by endpoint security with connected desktop, tablet, phone and server icons",
    twitterSite: "@gsituae",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  // Schema from the SEO handoff. The ProfessionalService block is printed site-wide by the shared layout
  // (common/BusinessJsonLd.tsx); these point at it with businessRef.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cybersecurity", item: `${CANONICAL_SITE}/cyber-security-solutions-dubai` },
        { "@type": "ListItem", position: 3, name: "Endpoint Security", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/endpoint-security",
      name: "Endpoint Security Solutions in Dubai",
      alternateName: "Endpoint Protection and EDR",
      serviceType: "Endpoint Security",
      category: "Cybersecurity Services",
      description:
        "GS IT provides endpoint security in Dubai that protects laptops, desktops and servers through endpoint protection (EPP), endpoint detection and response (EDR), patch management and device control.",
      audience: { audienceType: "Businesses in Dubai and the UAE" },
      catalog: {
        name: "Endpoint Security Services",
        offers: offersFrom(sectionOfType(content.sections, "offer", "cards", "/endpoint-security").items, (c) => c.title, (c) => c.text),
      },
    }),
  ],
};
