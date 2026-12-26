import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { ROBOTS, SITE_NAME } from "../shared/it-infrastructure-shared";

// SEO for /call-center-solutions: meta, OG/Twitter and schema, moved as-is from ./data.ts.
// The page content stays in ./data.ts; app/(user)/call-center-solutions/page.tsx joins the two.
// The FAQPage questions follow the visible FAQ (solutionJsonLd).
export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: "Call Center Solutions Dubai | Contact Centre Systems | GS IT",
    description: "Call center solutions in Dubai from GS IT. Agent queues, omnichannel messaging, CRM integration, call recording and AI features, set up and supported.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "Call Center Solutions in Dubai | Contact Centre Systems | GS IT",
    ogDescription:
      "Call and contact centre platforms for UAE businesses: agent queues, omnichannel messaging, CRM integration, recording and AI features, designed, installed and supported by GS IT.",
    image: "/assets/images/unified-communications/call-center-solutions-og.jpg",
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "Call centre agent with a headset working at his desk in Dubai",
    twitterTitle: "Call Center Solutions in Dubai | Contact Centre Systems | GS IT",
    twitterDescription:
      "Call and contact centre platforms for UAE businesses: agent queues, omnichannel messaging, CRM integration, recording and AI features, designed, installed and supported by GS IT.",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/integrated-call-center-solutions#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Call Center Solutions",
          item: `${SITE}/integrated-call-center-solutions`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/integrated-call-center-solutions#faq`,
      mainEntity: [],
    },
  ],
};
