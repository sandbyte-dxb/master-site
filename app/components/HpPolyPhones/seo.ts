import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /hp-poly-phones (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/hp-poly-phones";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "HP Poly Phones Dubai | Edge V, CCX, Trio and Sync | GS IT";
const DESCRIPTION =
  "HP Poly phones in Dubai: Edge V and Edge E desk phones, CCX Teams phones, Trio C60 and Sync speakerphones. Supplied and configured by GS IT.";
// The page keeps its own OG file as the share image, instead of the mobile banner
const OG_FILE = "/assets/images/hp-poly/hp-poly-phones-og.jpg";

// Share image: the OG file (hp-poly/hp-poly-phones-og.jpg), with its real size and type and the banner alt.
export async function hpPolyPhonesMetadata(): Promise<Metadata> {
  const image = await bannerShareImage({ mobbanner: OG_FILE, backgroundImageAlt: bannerData.backgroundImageAlt });
  const images = image ? [image] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
      title: TITLE,
      description: DESCRIPTION,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images,
    },
  };
}

// FAQPage from the visible FAQ, and the breadcrumb (hidden site-wide by schemaFilter).
// The ProfessionalService block is printed on every page by the shared layout.
export function hpPolyPhonesJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqHeaderData.faqData),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "HP Poly Phones", item: URL },
      ],
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
