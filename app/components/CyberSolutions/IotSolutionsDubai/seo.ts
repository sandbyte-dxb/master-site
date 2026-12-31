import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { offersFrom, sectionOfType, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { ROBOTS } from "../shared/it-infrastructure-shared";
import { iotSolutionsDubai as page } from "./data";

// Head tags and JSON-LD for /iot-services, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/iot-services";
const URL = canonicalUrl(PATH);
const TITLE = "IoT Solutions in Dubai | Smart Building IoT Company | GS IT";
const DESCRIPTION =
  "GS IT is an IoT company in Dubai that integrates HVAC, lighting, access control and environmental monitoring onto one connected smart building platform.";
const OG_TITLE = "IoT Smart Building Solutions in Dubai | GS IT";
const OG_DESCRIPTION = "One connected platform for HVAC, lighting, access control and building data, planned and integrated by GS IT across Dubai and the UAE.";

// Share image: follows the banner by itself (mobile banner, its real size and type, the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function iotServicesMetadata(): Promise<Metadata> {
  const { image, mobbanner } = page.hero;
  const shareImage = await bannerShareImage({ mobbanner, backgroundImage: image.src, backgroundImageAlt: image.alt });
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

// The ProfessionalService block is printed by the shared layout.
export const iotServicesJsonLd = () =>
  JSON.stringify(
    [
      // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc; the offers follow the visible #services cards
      serviceSchema({
        path: PATH,
        name: "IoT Smart Building Services in Dubai",
        alternateName: "Smart Building Automation",
        serviceType: "IoT System Integration",
        category: "IT Infrastructure Services",
        description:
          "GS IT designs and integrates IoT systems that bring HVAC, lighting, access control and environmental monitoring onto one connected smart building platform for facilities across Dubai and the UAE.",
        audience: { audienceType: "Offices, hotels, retail sites, hospitals, schools, government buildings and industrial sites" },
        catalog: {
          name: "IoT Smart Building Services",
          offers: offersFrom(sectionOfType(page.sections, "services", "roles", PATH).items, (c) => c.title, (c) => c.text),
        },
      }),
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: "IoT Smart Building Solutions", item: URL },
        ],
      },
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(sectionOfType(page.sections, "faqs", "faq", PATH).items),
      },
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
