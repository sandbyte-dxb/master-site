import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { backupAsAService as content } from "./data";

// SEO for /backup-as-a-service: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/backup-as-a-service/page.tsx joins the two.
// Share image: the page's own -og.jpg (an exception, like /dlp-solutions), not the mobile banner.
// The FAQPage questions follow the visible FAQ (solutionJsonLd).
const PATH = "/backup-as-a-service";
const URL = `${CANONICAL_SITE}${PATH}`;
const TITLE = "Backup as a Service in Dubai | Managed BaaS Provider | GS IT";
const DESCRIPTION =
  "GS IT manages your business backups in Dubai, with immutable storage, regular restore tests and recovery targets agreed in writing. Get a quote today.";
const OG_TITLE = "Managed Backup as a Service in Dubai | GS IT";
const OG_DESCRIPTION =
  "GS IT manages your backups with immutable storage, regular restore tests and agreed recovery targets for UAE businesses.";
// Share image: 1200 × 630 JPEG, size read from the file; same alt as the banner
const OG_IMAGE = "/assets/images/backup-as-a-service/backup-as-a-service-og.jpg";
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogUrl: URL,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    image: OG_IMAGE,
    imageWidth: OG_WIDTH,
    imageHeight: OG_HEIGHT,
    imageType: "image/jpeg",
    imageAlt: content.hero.image.alt,
    twitterSite: "@gsituae",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx);
  // the Service provider points at it with businessRef (serviceSchema).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cybersecurity", item: `${CANONICAL_SITE}/cyber-security-solutions-dubai` },
        { "@type": "ListItem", position: 3, name: "Backup as a Service", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc.
    // The offers are read from the visible cards of the section with id "offer", so editing those cards updates the schema too.
    serviceSchema({
      path: PATH,
      name: "Managed Backup as a Service (BaaS) in Dubai",
      alternateName: "BaaS in Dubai",
      serviceType: "Backup as a Service (BaaS)",
      category: "Data Protection and Recovery",
      description:
        "GS IT delivers fully managed Backup as a Service in Dubai, covering scheduled protection, monitored backups, verified restores and agreed recovery targets.",
      audience: { audienceType: "Businesses in Dubai and the UAE" },
      catalog: {
        name: "Backup as a Service Offerings",
        offers: offersFrom(sectionOfType(content.sections, "offer", "choices", PATH).groups.flatMap((g) => g.items), (c) => c.title, (c) => c.text?.text ?? ""),
      },
    }),
  ],
};
