import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { section } from "@/app/components/CyberServices/section";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import data from "./data";

// SEO for /vapt-testing-services: head tags and JSON-LD. Page content is in ./data.ts.
// Page URL on the live domain (this page no longer uses cyberMetadata, which points og:url at the staging site).

const URL = canonicalUrl(`/${data.slug}`);
const TITLE = "VAPT Testing Services in Dubai | GS IT";
const DESCRIPTION =
  "GS IT helps Dubai businesses scope authorized VAPT and connect with specialist providers for network, application, API and cloud testing. Discuss your needs.";
const OG_TITLE = "VAPT Services in Dubai | Authorized Security Testing | GS IT";
const OG_DESCRIPTION =
  "Define your VAPT scope with GS IT and explore specialist providers for authorized network, application, API and cloud security testing in Dubai and the UAE.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function vaptTestingServicesMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(data.hero);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [shareImage] : undefined,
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

// The page's JSON-LD: breadcrumb (hidden site-wide), FAQPage (questions from the visible FAQ) and Service.
// Page URLs and @ids stay on the live domain (this page no longer uses cyberJsonLd, which points them at the staging site).
// The business is the shared ProfessionalService block (layout); the Service provider points at it.
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/vapt-testing-services#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.gs-it.ae/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Cybersecurity",
        item: "https://www.gs-it.ae/cyber-security-solutions-dubai",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "VAPT Services",
        item: "https://www.gs-it.ae/vapt-testing-services",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/vapt-testing-services#faq",
  },
  // Service schema from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc. The page says the testing is
  // delivered by specialist providers, so the description and catalog name say so. Offers: the visible "VAPT Testing
  // Across Your IT Environment" cards.
  serviceSchema({
    path: "/vapt-testing-services",
    name: "VAPT Services in Dubai",
    alternateName: "Vulnerability Assessment and Penetration Testing",
    serviceType: "Vulnerability Assessment and Penetration Testing (VAPT)",
    category: "Cybersecurity Services",
    description:
      "GS IT helps businesses in Dubai and the UAE define their VAPT requirements, agree the testing scope and find suitable specialist providers. The testing itself is delivered by a selected third-party provider under a separately agreed engagement.",
    audience: { audienceType: "Businesses in Dubai and the UAE" },
    catalog: {
      name: "VAPT Testing Services Delivered by Specialist Providers",
      offers: offersFrom(section(data, "vp-services", "cards").items, (c) => c.title, (c) => c.text),
    },
  }),
];

export const vaptTestingServicesJsonLd = () =>
  JSON.stringify(withVisibleFaq(jsonLd, section(data, "vp-faq", "faq").items), schemaFilter).replace(/</g, "\\u003c");
