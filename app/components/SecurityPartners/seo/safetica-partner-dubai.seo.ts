import type { Metadata } from "next";
import { portfolioFormatted } from "@/app/components/common/data";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { safeticaPartnerDubai as data } from "../data/safetica-partner-dubai";

// Head tags and JSON-LD for /safetica-partner-dubai (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ../data/safetica-partner-dubai.ts.

const PATH = "/safetica-partner-dubai";
// Page URL and @ids on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Safetica Partner in Dubai | DLP and Insider Risk | GS IT";
const DESCRIPTION =
  `GS IT is a Safetica partner in Dubai, supplying and managing Safetica DLP and insider risk protection for ${portfolioFormatted.clients}+ UAE clients. Talk to a security engineer.`;

// Share image: the mobile banner (security-partners/safetica/safetica-hero-v2-mobile.jpg), with its real size and type and the banner alt.
export async function safeticaPartnerMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(data.bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots({ index: true, follow: true }),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
      title: TITLE,
      description: DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: image ? [image] : undefined,
    },
  };
}

// FAQPage from the visible FAQ, and the breadcrumb from the banner crumbs (hidden site-wide by schemaFilter).
// The ProfessionalService block is printed on every page by the shared layout.
export function safeticaPartnerJsonLd() {
  const crumbs = data.bannerData.crumbs ?? [];
  const blocks = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(data.faqHeaderData.faqData),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        ...crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 2,
          name: c.label,
          item: c.href ? canonicalUrl(c.href) : URL,
        })),
      ],
    },
  ];
  return JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
}
