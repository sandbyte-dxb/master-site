import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { ROBOTS } from "../shared/network-security-shared";

// SEO for /next-generation-firewall: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/next-generation-firewall/page.tsx joins the two.
// Share image and the WebPage primaryImageOfPage come from the banner (bannerShareImage: the mobile banner),
// the Service image points at it by @id, and the FAQPage questions follow the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/next-generation-firewall`;
const TITLE = "Next Generation Firewall Dubai | NGFW Solutions | GS IT";
const DESCRIPTION =
  "Next-generation firewall solutions in Dubai. GS IT assesses your network, sizes, supplies and configures the right NGFW and replaces end-of-life firewalls.";
const OG_TITLE = "Next-Generation Firewall Solutions in Dubai | GS IT";
const OG_DESCRIPTION = "NGFW sizing, supply, configuration and rule migration for businesses in Dubai, including replacement of end-of-life firewalls.";

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: page.tsx takes it from the banner (bannerShareImage: mobile banner, real size and type, banner alt)
    image: "/assets/images/cyber-security/next-generation-firewall-dubai-hero-mobile.jpeg",
    imageWidth: 990,
    imageHeight: 741,
    imageType: "image/jpeg",
    imageAlt: "Fortinet, Palo Alto Networks, Sophos and Cisco firewall appliances stacked in a server room",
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
        { "@type": "ListItem", position: 3, name: "Next-Generation Firewall", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/next-generation-firewall",
      name: "Next-Generation Firewall Solutions in Dubai",
      alternateName: "NGFW Solutions",
      serviceType: "Next-Generation Firewall (NGFW)",
      category: "Cybersecurity Services",
      description:
        "GS IT assesses business networks in Dubai, recommends the right next-generation firewall and handles supply, licensing, installation, configuration and migration.",
      audience: { audienceType: "Businesses in Dubai and the UAE" },
    }),
  ],
};
