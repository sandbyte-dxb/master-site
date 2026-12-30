import type { Metadata } from "next";
import {
  CANONICAL_SITE,
  canonicalUrl,
  siteRobots,
} from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { ROBOTS, ROUTES } from "../shared/it-infrastructure-shared";
import { largeHomeWifiSolutions as page } from "./data";

// Head tags and JSON-LD for /villa-wifi-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the hero image and its alt text and the FAQs, stays in ./data.ts.
// The shared CyberSolutions/seo.ts (solutionMetadata, solutionJsonLd) is left for the other solution pages.

const PATH = `/${page.slug}`;
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Large Home & Villa Wi-Fi Solutions in Dubai | GS IT";
const DESCRIPTION =
  "GS IT designs and installs Wi-Fi for large homes in Dubai: survey-led access point layouts, Cat6A cabling and weather-rated outdoor units under one contract.";
const OG_TITLE =
  "Large Home Wi-Fi Solutions for Multi-Floor Houses and Estates | GS IT";
const OG_DESCRIPTION =
  "Survey-led Wi-Fi design, cabling and access point setup for large homes across the UAE.";
// The share image is the mobile banner (hero.mobileImage), a crop of the desktop banner (hero.image). One alt for every
// screen: the hero's own alt, which describes the photo (same as the handoff's schema caption).
const BANNER = {
  mobbanner: page.hero.mobileImage,
  backgroundImage: page.hero.image.src,
  backgroundImageAlt: page.hero.image.alt,
};

// Share image: follows the banner by itself (its real size and type, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function largeHomeWifiSolutionsMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(BANNER);
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots(ROBOTS),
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

const faq = page.sections.find((s) => s.type === "faq");

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it
// with businessRef. The handoff's WebPage names its WebSite inline (no #website @id), so this page has no WebSite block.
// BreadcrumbList is the page's earlier block on the live domain; schemaFilter hides it and the WebPage "breadcrumb" field for now.
// The FAQPage questions follow the visible FAQ.
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${CANONICAL_SITE}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Wi-Fi Solutions",
          item: `${CANONICAL_SITE}${ROUTES.wifi}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Large Home Wi-Fi Solutions",
          item: URL,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      url: URL,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/villa-wifi-solutions",
      name: "Large Home and Villa Wi-Fi Solutions in Dubai",
      alternateName: "Villa Wi-Fi",
      serviceType: "Villa and Home Wi-Fi Installation",
      category: "Wi-Fi and Wireless Services",
      description:
        "GS IT designs and installs Wi-Fi for villas and large homes across Dubai and the UAE, covering the signal survey, cabling and access point setup under one in-house team.",
      audience: { type: "Audience", audienceType: "Owners and residents of villas and large homes" },
    }),
  ],
  faq?.type === "faq" ? faq.items : [],
);

export const largeHomeWifiSolutionsJsonLd = () =>
  JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
