import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { ROBOTS, SITE_NAME } from "../shared/it-infrastructure-shared";

// SEO for /ip-phone-solutions: meta, OG/Twitter and schema, moved as-is from ./data.ts.
// The page content stays in ./data.ts; app/(user)/ip-phone-solutions/page.tsx joins the two.
// The FAQPage questions follow the visible FAQ (solutionJsonLd).
export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: "IP Phone Solutions Dubai | IP PBX & Office Phones | GS IT",
    description: "IP phone solutions in Dubai from GS IT. On-premises IP PBX, IP desk, cordless and conference phones, PoE cabling, number porting and support.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "IP Phone Solutions in Dubai | IP PBX & Office Phones | GS IT",
    ogDescription: "On-premises IP PBX systems, IP desk, cordless and conference phones, PoE cabling and number porting for Dubai and UAE businesses, installed and supported by GS IT.",
    image: "/assets/images/unified-communications/ip-phone-solutions-og.jpg",
    imageWidth: 920,
    imageHeight: 765,
    imageAlt: "Cisco IP desk phone on an office desk",
    twitterTitle: "IP Phone Solutions in Dubai | IP PBX & Office Phones | GS IT",
    twitterDescription: "On-premises IP PBX systems, IP desk, cordless and conference phones, PoE cabling and number porting for Dubai and UAE businesses, installed and supported by GS IT.",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/ip-phone-solutions#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "IP Phone Solutions", item: `${SITE}/ip-phone-solutions` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/ip-phone-solutions#faq`,
      mainEntity: [],
    },
  ],
};
