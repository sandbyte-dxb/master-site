import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { sectionOfType, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { ROBOTS } from "../shared/it-infrastructure-shared";
import { cloudPbxDubai } from "./data";

// Head tags and JSON-LD for /cloud-pbx-dubai, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/cloud-pbx-dubai";
const URL = canonicalUrl(PATH);
const TITLE = "Cloud PBX Dubai | Hosted Business Phone Systems | GS IT";
const DESCRIPTION =
  "Cloud PBX in Dubai for offices, branches and remote teams. GS IT sets up and supports 3CX, Yeastar and Teams Phone with UAE numbers, IVR and mobile apps.";
const OG_TITLE = "Cloud PBX & Cloud Phone Systems in Dubai | GS IT";
const OG_DESCRIPTION =
  "Replace your office PBX with a cloud phone system. GS IT plans the move, keeps your UAE numbers and supports your team on desk phones, laptops and mobiles.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function cloudPbxMetadata(): Promise<Metadata> {
  const { image, mobbanner } = cloudPbxDubai.hero;
  const shareImage = await bannerShareImage({
    mobbanner,
    backgroundImage: image?.src,
    backgroundImageAlt: image?.alt,
  });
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
      images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt }] : undefined,
    },
  };
}

// The ProfessionalService block is printed by the shared layout.
export const cloudPbxJsonLd = () =>
  JSON.stringify(
    [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: "Cloud PBX", item: URL },
        ],
      },
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(sectionOfType(cloudPbxDubai.sections, "cloud-pbx-faq", "faq", PATH).items),
      },
      // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc
      serviceSchema({
        path: PATH,
        name: "Cloud PBX Solutions in Dubai",
        alternateName: "Cloud Phone System",
        serviceType: "Cloud PBX",
        category: "Business Communication Services",
        description:
          "GS IT sets up, migrates and supports cloud PBX for businesses in Dubai and across the UAE, so teams answer calls on desk phones, laptops or mobiles from one system.",
        audience: { audienceType: "Businesses in Dubai and the UAE" },
      }),
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
