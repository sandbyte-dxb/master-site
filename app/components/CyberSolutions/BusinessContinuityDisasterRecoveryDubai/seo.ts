import type { Metadata, Viewport } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom, sectionOfType } from "@/app/components/common/seo-schema/serviceSchema";
import { businessContinuityDisasterRecovery as page } from "./data";

// Head tags and JSON-LD for /business-continuity-disaster-recovery-dubai, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/business-continuity-disaster-recovery-dubai";
const URL = canonicalUrl(PATH);
const TITLE = "Business Continuity & Disaster Recovery Dubai | BCP, DRaaS";
const DESCRIPTION =
  "Keep your Dubai business running through outages and cyber attacks with tested business continuity and disaster recovery plans from GS IT. Book a BCDR assessment.";
const OG_TITLE = "Keep Your Dubai Business Running Through Any Disruption | GS IT";
const OG_DESCRIPTION =
  "Plan for downtime before it happens. GS IT combines business continuity planning, IT disaster recovery and DRaaS with agreed RTO and RPO targets.";
// Share image: the page's own -og.jpg from the handoff (the banner photo in a wider crop)
const OG_IMAGE = "/assets/images/business-continuity-disaster-recovery-dubai/business-continuity-disaster-recovery-dubai-og.jpg";

// Async because bannerShareImage reads the image's real size and type from the file; the alt is the banner's.
// The page uses this as its generateMetadata.
export async function bcdrMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage({ backgroundImage: OG_IMAGE, backgroundImageAlt: page.hero.image.alt });
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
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

export const bcdrViewport: Viewport = { themeColor: "#114a9f" };

// The ProfessionalService block is printed by the shared layout.
export const bcdrJsonLd = () =>
  JSON.stringify(
    [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: "Cybersecurity", item: canonicalUrl("/cyber-security-solutions-dubai") },
          { "@type": "ListItem", position: 3, name: "Business Continuity & Disaster Recovery", item: URL },
        ],
      },
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(sectionOfType(page.sections, "faq", "faq", PATH).items),
      },
      // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc.
      // The offers are read from the visible cards of the section with id "offer", so editing those cards updates the schema too.
      serviceSchema({
        path: PATH,
        name: "Business Continuity and Disaster Recovery Solutions in Dubai",
        alternateName: "BCDR Solutions",
        serviceType: "Business Continuity and Disaster Recovery",
        category: "Data Protection and Recovery",
        description:
          "GS IT provides business continuity and disaster recovery solutions in Dubai, covering continuity planning, IT disaster recovery and disaster recovery as a service (DRaaS).",
        audience: { audienceType: "Businesses in Dubai and the UAE" },
        catalog: {
          name: "Business Continuity and Disaster Recovery Services",
          offers: offersFrom(sectionOfType(page.sections, "offer", "services", PATH).items, (c) => c.title, (c) => c.paragraphs.join(" ")),
        },
      }),
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
