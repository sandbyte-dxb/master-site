import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { page as data } from "../data/office-365-public-folder-migration";

// Head tags and JSON-LD for /office-365-public-folder-migration (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner alt text and the FAQs, stays in ../data/office-365-public-folder-migration.ts.

// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(`/${data.slug}`);
const TITLE = "Office 365 Public Folder Migration in Dubai | GS IT";
const DESCRIPTION =
  "Office 365 public folder migration in Dubai. GS IT moves Exchange public folders to Exchange Online or Microsoft 365 Groups and sets up user access.";
const OG_TITLE = "Move Your Public Folders to Microsoft 365 with GS IT";
const OG_DESCRIPTION =
  "Keep public folders in Exchange Online or move teams to Microsoft 365 Groups. GS IT cleans up first, keeps permissions and plans the final switch outside working hours.";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function publicFolderMigrationMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(data.hero);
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
      images: shareImage ? [{ ...shareImage, secureUrl: shareImage.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// FAQPage (questions from the visible FAQ), BreadcrumbList (hidden site-wide by schemaFilter) and Service.
const blocks: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Microsoft",
        item: "https://www.gs-it.ae/microsoft-partner-dubai",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Microsoft 365",
        item: "https://www.gs-it.ae/microsoft-365",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Migration",
        item: "https://www.gs-it.ae/microsoft-365-migration-service",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Public folders",
        item: "https://www.gs-it.ae/office-365-public-folder-migration",
      },
    ],
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
  serviceSchema({
    path: "/office-365-public-folder-migration",
    name: "Public Folder Migration to Exchange Online in Dubai",
    alternateName: "Office 365 Public Folder Migration",
    serviceType: "Public Folder Migration",
    category: "Microsoft Services",
    description:
      "GS IT moves Exchange public folders to Exchange Online or Microsoft 365 Groups in Dubai, keeps their permissions and plans the final switch outside working hours.",
    audience: { audienceType: "Businesses with Exchange public folders" },
  }),
];

/** One entry per JSON-LD script on the page. */
export const publicFolderMigrationJsonLd = (): Record<string, unknown>[] =>
  JSON.parse(JSON.stringify(withVisibleFaq(blocks, data.faq.faqData), schemaFilter));
