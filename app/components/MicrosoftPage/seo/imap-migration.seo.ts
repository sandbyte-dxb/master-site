import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { page as data } from "../data/imap-migration";

// Head tags and JSON-LD for /imap-migration (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner alt text and the FAQs, stays in ../data/imap-migration.ts.

// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(`/${data.slug}`);
const TITLE = "IMAP Email Migration to Microsoft 365 in Dubai | GS IT";
const DESCRIPTION =
  "IMAP email migration in Dubai from cPanel, Zoho, Zimbra or hosted mail to Exchange Online. GS IT moves mail, calendars and contacts, then switches.";
const OG_TITLE = "IMAP Email Migration to Exchange Online in Dubai";
const OG_DESCRIPTION =
  "Moving from cPanel, Zoho, Zimbra or other hosted mail? GS IT copies your mailboxes in the background, moves calendars and contacts, and switches your domain outside working hours.";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt)
export async function imapMigrationMetadata(): Promise<Metadata> {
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
        name: "IMAP",
        item: "https://www.gs-it.ae/imap-migration",
      },
    ],
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
  serviceSchema({
    path: "/imap-migration",
    name: "IMAP Email Migration to Microsoft 365 in Dubai",
    alternateName: "IMAP Migration",
    serviceType: "IMAP Email Migration",
    category: "Microsoft Services",
    description:
      "GS IT moves email from cPanel, Zoho, Zimbra and other hosted mail servers to Exchange Online in Microsoft 365, moves calendars and contacts, and switches the domain's mail outside working hours.",
    audience: { audienceType: "Businesses using cPanel, Zoho or other hosted mail" },
  }),
];

/** One entry per JSON-LD script on the page. */
export const imapMigrationJsonLd = (): Record<string, unknown>[] =>
  JSON.parse(JSON.stringify(withVisibleFaq(blocks, data.faq.faqData), schemaFilter));
