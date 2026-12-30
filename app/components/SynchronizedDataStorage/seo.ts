import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { offersFrom, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, deliverData, faqData } from "./data";

// Head tags and JSON-LD for /synchronized-data-storage (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/synchronized-data-storage";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Synchronized Data & File Storage Solutions in Dubai | GS IT";
const DESCRIPTION =
  "Synchronized data storage for UAE businesses: one current version of every file across offices, devices and Microsoft 365, delivered by GS IT in Dubai.";
// Open Graph and Twitter keep their own shorter texts
const OG_TITLE = "Synchronized Data Storage in Dubai | GS IT";
const OG_DESCRIPTION =
  "One current version of every file across your offices, devices and cloud. Designed, deployed and supported by GS IT in Dubai.";

// Share image: the mobile banner (synchronized-data-storage/banner-mob2.jpg), with its real size and type and the banner alt.
export async function synchronizedDataStorageMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// Service schema with an OfferCatalog. The text fields are from the SEO sheet (row 126). The offers are read from the
// six visible "What We Deliver" cards, so the schema follows the cards. provider, url and areaServed come from the helper.
export const synchronizedDataStorageService = serviceSchema({
  path: PATH,
  name: "Synchronized Data Storage in Dubai",
  serviceType: "File synchronization and storage",
  category: "IT Infrastructure Services",
  description:
    "Synchronized data storage for UAE businesses: one current version of every file across offices, devices and Microsoft 365, delivered by GS IT in Dubai.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Synchronized Data Storage in Dubai",
    offers: offersFrom(deliverData.data, (c) => c.title, (c) => c.description),
  },
});

// Breadcrumb (hidden site-wide by schemaFilter), the FAQPage from the visible FAQ, and the Service.
// The ProfessionalService block is printed on every page by the shared layout; the Service provider points at it.
export function synchronizedDataStorageJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "IT Infrastructure", item: canonicalUrl("/network-solutions") },
        { "@type": "ListItem", position: 3, name: "Synchronized Data Storage", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqData.faqData),
    },
    synchronizedDataStorageService,
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
