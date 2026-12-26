import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerData, faqHeaderData, servicesData } from "./data";

// Head tags and JSON-LD for /nas-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/nas-solutions";
const URL = canonicalUrl(PATH);
const TITLE = "NAS Storage Solutions in Dubai | Supply, Setup & AMC | GS IT";
const DESCRIPTION =
  "Business NAS solutions in Dubai: Synology, QNAP and more supplied, sized and installed with RAID, backup and AMC support by GS IT. Book a free assessment.";
const OG_TITLE = "NAS Storage Solutions in Dubai for SMEs & Enterprises | GS IT";
const OG_DESCRIPTION =
  "Centralize files, backups and VM storage on a NAS built for your team. GS IT sizes, installs and supports NAS systems across Dubai and the UAE.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function nasStorageMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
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

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "Storage Systems We Supply & Deploy" cards.
const nasService = serviceSchema({
  path: PATH,
  name: "NAS Solutions in Dubai",
  alternateName: "Network-Attached Storage (NAS)",
  serviceType: "NAS Supply and Installation",
  category: "IT Infrastructure Services",
  description:
    "GS IT supplies and deploys NAS storage in Dubai, scoped on site and configured to each workload, from a single-site shared drive to a multi-site replicated storage environment.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "NAS Solutions",
    offers: offersFrom(servicesData.servicesData, (c) => c.title, (c) => c.description),
  },
});

// FAQPage built from the visible FAQ, then the Service. The ProfessionalService block is printed by the shared layout.
export const nasStorageJsonLd = () =>
  JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqHeaderData.faqData),
    },
    nasService,
  ]).replace(/</g, "\\u003c");
