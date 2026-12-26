import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { ROBOTS } from "../shared/it-infrastructure-shared";
import { virtualization } from "./data";
import { virtualizationService } from "./service";

// Head tags and JSON-LD for /virtualization, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/virtualization";
const URL = canonicalUrl(PATH);
const TITLE = "Virtualization Services Dubai | Server, VDI & Storage | GS IT";
const DESCRIPTION =
  "Server, VDI and storage virtualization services in Dubai and the UAE. GS IT plans, builds and manages your virtual environment. Book an assessment.";
const OG_TITLE = "Virtualization Services in Dubai: Fewer Servers, Faster Recovery";
const OG_DESCRIPTION =
  "Move underused servers onto shared hardware that scales faster and recovers sooner. GS IT plans, builds and supports virtualization across the UAE.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function virtualizationMetadata(): Promise<Metadata> {
  const { image, mobileImage } = virtualization.hero;
  const banner = await bannerShareImage({
    mobbanner: mobileImage,
    backgroundImage: image.src,
    backgroundImageAlt: image.alt,
  });
  const shareImage = banner && { ...banner, secureUrl: banner.url };
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots(ROBOTS),
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: URL,
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// The ProfessionalService block is printed by the shared layout.
export const virtualizationJsonLd = () =>
  JSON.stringify(
    [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: "IT Infrastructure", item: canonicalUrl("/ict-solutions-dubai") },
          { "@type": "ListItem", position: 3, name: "Virtualization", item: URL },
        ],
      },
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqQuestions(sectionOfType(virtualization.sections, "faq", "faq", PATH).items),
      },
      // Service schema, offers read from the visible cards (./service.ts)
      virtualizationService,
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
