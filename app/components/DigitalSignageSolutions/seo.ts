import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /digital-signage-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner and its alt text and the FAQs, stays in ./data.ts.

const PATH = "/digital-signage-solutions";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Digital Signage Solutions in Dubai | Screens & CMS | GS IT";
const DESCRIPTION =
  "GS IT designs, installs, and supports digital signage solutions in Dubai, from commercial screens and media players to a central CMS. Get a free consultation.";
const OG_TITLE = "Digital Signage Systems for Dubai Businesses | GS IT";
const OG_DESCRIPTION =
  "Commercial screens, media players and a central CMS to manage content across one site or many, installed and supported by GS IT. Get a free consultation.";
// Share image alt: the handoff's tag alt, which describes the mobile banner photo; it is also the banner's alt (backgroundImageAlt)
const SHARE_ALT = bannerData.backgroundImageAlt;

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots is not set here: the handoff has no robots tag, so the page keeps the layout's value.
export async function digitalSignageSolutionsMetadata(): Promise<Metadata> {
  const banner = await bannerShareImage(bannerData);
  const shareImage = banner && { ...banner, alt: SHARE_ALT };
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
      images: shareImage
        ? [{ url: shareImage.url, alt: shareImage.alt }]
        : undefined,
    },
  };
}

// Page schema: FAQPage only, its questions follow the visible FAQ. The ProfessionalService block is printed
// site-wide by the shared layout (common/BusinessJsonLd.tsx).
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
      inLanguage: "en-AE",
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/digital-signage-solutions",
      name: "Digital Signage Solutions in Dubai",
      alternateName: "Digital Signage Company in Dubai",
      serviceType: "Digital Signage Installation",
      category: "Audio Visual Services",
      description:
        "GS IT designs, supplies, installs and supports digital signage in Dubai, including commercial display screens, media players, kiosks and centralized content management.",
      audience: { audienceType: "Businesses in Dubai and the UAE" },
    }),
  ],
  faqHeaderData.faqData,
);

export const digitalSignageSolutionsJsonLd = () =>
  JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
