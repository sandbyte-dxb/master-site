import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { ROBOTS, SITE_NAME } from "../shared/network-security-shared";
import { webApplicationFirewall } from "./data";

// SEO for /web-application-firewall-dubai: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/web-application-firewall-dubai/page.tsx joins the two.
// Share image: the mobile banner and the banner alt from ./data.ts, read in page.tsx (bannerShareImage).
// The FAQPage questions follow the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/web-application-firewall-dubai`;
const banner = webApplicationFirewall.hero.image;
const TITLE = "Web Application Firewall Dubai | WAF Solutions UAE | GS IT";
const DESCRIPTION =
  "Web application firewall solutions in Dubai. GS IT assesses, deploys, tunes and supports cloud, virtual and physical WAFs for websites, portals and APIs.";
const OG_TITLE = "Web Application Firewall (WAF) Solutions in Dubai | GS IT";
const OG_DESCRIPTION =
  "Protect websites, portals and APIs with the right cloud, virtual or physical WAF. Multi-brand assessment, deployment, tuning and support from GS IT in Dubai.";

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogUrl: URL,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Only the fallback: page.tsx replaces it with the mobile banner, its real size and type
    image: banner.src,
    imageWidth: banner.width,
    imageHeight: banner.height,
    imageAlt: banner.alt,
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
        { "@type": "ListItem", position: 3, name: "Web Application Firewall", item: URL },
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
      path: "/web-application-firewall-dubai",
      name: "Web Application Firewall (WAF) Solutions in Dubai",
      alternateName: "WAF Solutions",
      serviceType: "Web Application Firewall (WAF)",
      category: "Cybersecurity Services",
      description:
        "GS IT assesses, deploys, tunes and supports web application firewalls in Dubai to protect websites, customer portals and APIs, matched to each business's hosting and traffic.",
      audience: { audienceType: "Businesses running websites, customer portals and APIs" },
    }),
  ],
};
