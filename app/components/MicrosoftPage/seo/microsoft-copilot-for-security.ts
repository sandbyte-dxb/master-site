import type { MicrosoftPageSeo } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";

// SEO for /microsoft-copilot-for-security: meta, OG/Twitter and schema.
// The page joins it with the content in ../data/microsoft-copilot-for-security.ts.

// Schema IDs and URLs on the live domain
const URL = `${CANONICAL_SITE}/microsoft-copilot-for-security`;
const TITLE = "Microsoft Security Copilot in Dubai | AI Security | GS IT";
const DESCRIPTION =
  "Microsoft Security Copilot in Dubai, formerly Copilot for Security: AI agents in Defender, Entra, Intune and Purview, set up and supported by GS IT.";
const OG_TITLE = "Microsoft Security Copilot Setup in Dubai | GS IT";
const OG_DESCRIPTION =
  "Security Copilot summarizes incidents, writes hunting queries and triages alerts in Defender, Entra, Intune and Purview. GS IT sets it up, keeps usage costs in check and trains your team.";

export const pageSeo: MicrosoftPageSeo = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: app/(user)/microsoft-copilot-for-security/page.tsx takes it from the banner (mobile banner, real size and type, banner alt)
    image: "/assets/images/microsoft/microsoft-copilot-for-security-mob-banner.jpeg",
  },
  // Schema from the SEO handoff, each block printed as its own script by app/(user)/microsoft-copilot-for-security/page.tsx.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Microsoft", item: `${CANONICAL_SITE}/microsoft-partner-dubai` },
        { "@type": "ListItem", position: 2, name: "Microsoft security", item: `${CANONICAL_SITE}/microsoft-365-security` },
        { "@type": "ListItem", position: 3, name: "Microsoft Security Copilot", item: URL },
      ],
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/microsoft-copilot-for-security",
      name: "Microsoft Security Copilot Setup and Support in Dubai",
      alternateName: "Copilot for Security",
      serviceType: "Microsoft Security Copilot Deployment",
      category: "Microsoft Security Services",
      description:
        "GS IT switches on Microsoft Security Copilot in Dubai, connects it to Defender, Entra, Intune and Purview and trains security and IT teams to use it.",
      audience: { audienceType: "Security and IT teams" },
    }),
  ],
};
