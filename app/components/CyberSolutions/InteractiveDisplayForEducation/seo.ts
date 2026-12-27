import type { Metadata } from "next";
import { CANONICAL_SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { ROBOTS } from "../shared/it-infrastructure-shared";
import { interactiveDisplayForEducation as page, ROUTES } from "./data";

// Head tags and JSON-LD for /interactive-display-for-education, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the hero images and their alt text and the FAQs, stays in ./data.ts.
// The shared CyberSolutions/seo.ts (solutionMetadata, solutionJsonLd) is left for the other solution pages.

const PATH = `/${page.slug}`;
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Interactive Display for Education in Dubai | GS IT";
const DESCRIPTION =
  "Interactive display for education in Dubai: GS IT surveys, sizes, installs and supports classroom panels for schools and universities. Book a classroom survey.";
const OG_TITLE = "Classroom Interactive Displays for Dubai Schools | GS IT";
const OG_DESCRIPTION = "Classroom interactive displays for UAE schools and universities, surveyed, installed and supported by GS IT.";
// This page keeps its banner in hero.image (desktop) and hero.mobileImage (phones); one alt for every screen
const BANNER = {
  mobbanner: page.hero.mobileImage,
  backgroundImage: page.hero.image.src,
  backgroundImageAlt: page.hero.image.alt,
};

// Share image: follows the banner by itself (mobile banner, its real size and type, via bannerShareImage).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function interactiveDisplayForEducationMetadata(): Promise<Metadata> {
  const banner = await bannerShareImage(BANNER);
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

const faq = page.sections.find((s) => s.type === "faq");

// The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); the Service
// provider points at it with businessRef. BreadcrumbList: schemaFilter hides it for now. The FAQPage follows the visible FAQ.
const blocks = withVisibleFaq(
  [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Interactive Displays", item: canonicalUrl(ROUTES.displays) },
        { "@type": "ListItem", position: 3, name: "Interactive Display for Education", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
    // Service schema: name, serviceType, description and audience from the 2026-12-27 SEO handoff;
    // alternateName and category kept from the "Service and OfferCatalog schema code - 25 Dec" doc (the handoff has none).
    serviceSchema({
      path: PATH,
      name: "Interactive Display for Education",
      alternateName: "Classroom Interactive Displays",
      serviceType:
        "Interactive flat panel displays for schools, colleges and universities: survey, supply, installation, training and support",
      category: "Audio Visual Services",
      description:
        "Survey, supply, installation, teacher training and support of 55 to 105 inch interactive displays for classrooms, labs and lecture halls in Dubai and the UAE.",
      audience: { type: "Audience", audienceType: "Schools, colleges and universities" },
    }),
  ],
  faq?.type === "faq" ? faq.items : [],
);

export const interactiveDisplayForEducationJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
