import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { bannerData, faqHeaderData } from "./data";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { usecaseData } from "./data";

// Head tags and JSON-LD for /wifi-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const URL = canonicalUrl("/wifi-solutions"); // page URL and @ids on the live domain, same as the canonical
const TITLE = "Wi-Fi Solutions Dubai | Business Wi-Fi Installation | GS IT";
const DESCRIPTION =
  "Business Wi-Fi solutions in Dubai and across the UAE. Site survey, design, installation and managed support for offices, campuses, villas and hotels.";
const OG_TITLE =
  "Scalable Business Wi-Fi in Dubai, Planned from a Site Survey | GS IT";
const OG_DESCRIPTION =
  "GS IT surveys, designs, installs and supports secure Wi-Fi for offices, campuses, villas and hotels across the UAE.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt, via bannerShareImage).
// The handoff named overview1.jpeg; the site rule uses the mobile banner instead.
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function wifiSolutionsMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots("index, follow, max-image-preview:large"),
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
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/wifi-solutions",
      name: "Business Wi-Fi Solutions in Dubai",
      alternateName: "Wi-Fi Installation in Dubai",
      serviceType: "Business Wi-Fi Design and Installation",
      category: "Wi-Fi and Wireless Services",
      description:
        "GS IT designs, installs and supports secure, scalable Wi-Fi networks in Dubai and across the UAE for offices, campuses, villas and hotels, starting from an on-site survey.",
      audience: { audienceType: "Offices, campuses, villas and hotels" },
      catalog: {
        name: "Wi-Fi Solutions",
        offers: offersFrom(usecaseData.cardsitem, (c) => `${c.titleLine1} ${c.titleLine2}`, (c) => c.description),
      },
    }),
  ],
  faqHeaderData.faqData,
);

export const wifiSolutionsJsonLd = () =>
  JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
