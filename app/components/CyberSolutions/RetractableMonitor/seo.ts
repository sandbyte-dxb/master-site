import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { offersFrom, sectionOfType, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { ROBOTS, SITE_NAME } from "../shared/network-security-shared";
import { retractableMonitor as page } from "./data";

// Head tags and JSON-LD for /retractable-monitor (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner image and its alt text and the FAQs, stays in ./data.ts.

const PATH = "/retractable-monitor";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Retractable Monitor Dubai | Pop-Up Monitor Systems | GS IT";
const DESCRIPTION =
  "Retractable monitor systems in Dubai for boardrooms and council chambers. GS IT designs, installs and integrates motorized pop-up monitors. Get a quote.";
const OG_TITLE = "Retractable Monitor Systems in Dubai | GS IT";
const OG_DESCRIPTION =
  "Motorized pop-up and flip-up monitors for boardrooms and council chambers, designed, installed and integrated by GS IT in Dubai.";
// Service schema description (SEO sheet, "Updates" tab, row 4775): its own text, separate from the meta description
const SERVICE_DESCRIPTION =
  "GS IT designs, installs and integrates motorized retractable monitor systems for boardrooms and council chambers in Dubai and across the UAE.";

// Share image: the banner (the page has no mobile banner), with its real size and type and the banner alt.
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function retractableMonitorMetadata(): Promise<Metadata> {
  const { image } = page.hero;
  const shareImage = await bannerShareImage({ backgroundImage: image?.src, backgroundImageAlt: image?.alt });
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots(ROBOTS),
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_AE",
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

// Service schema with an OfferCatalog. The text fields are from the SEO sheet ("product and partner seo", row 93);
// category is the same as on the other AV pages. The offers are read from the four visible cards in the
// "monitor-types" section, so the schema follows the cards. provider, url and areaServed come from the helper.
export const retractableMonitorService = serviceSchema({
  path: PATH,
  name: "Retractable Monitor Systems in Dubai",
  serviceType: "Retractable monitor supply and installation",
  category: "Audio Visual Services",
  description: SERVICE_DESCRIPTION,
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Retractable Monitor Systems in Dubai",
    offers: offersFrom(
      sectionOfType(page.sections, "monitor-types", "choices", PATH).groups.flatMap((g) => g.items),
      (c) => c.title,
      (c) => c.text?.text ?? "",
    ),
  },
});

// Breadcrumb (hidden site-wide by schemaFilter), the FAQPage from the visible FAQ, and the Service.
// The ProfessionalService block is printed on every page by the shared layout; the Service provider points at it.
export function retractableMonitorJsonLd() {
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Audio Visual Solutions", item: canonicalUrl("/audio-video-solutions") },
        { "@type": "ListItem", position: 3, name: "Retractable Monitor Systems", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(sectionOfType(page.sections, "faq", "faq", PATH).items),
    },
    retractableMonitorService,
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
