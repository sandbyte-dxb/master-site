import type { Metadata } from "next";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { partners, technologyPartnersPage as page } from "./data";

// SEO for /technology-partners: head tags and JSON-LD. app/(user)/technology-partners/page.tsx only imports it.
// The shared layout prints the GS IT ProfessionalService block.

const PATH = `/${page.slug}`;
const TITLE = "Technology Partners in Dubai: IT, Security and AV | GS IT";
const DESCRIPTION =
  "Explore GS IT’s technology partners in Dubai. Find brands for cybersecurity, cloud, infrastructure and AV, and discuss your project with our engineers.";
const OG_TITLE = "GS IT Technology Partners: Brands We Work With in Dubai";
const OG_DESCRIPTION =
  "Browse IT, cybersecurity, cloud and AV brands in the GS IT partner directory, and ask our Dubai engineers which ones fit your setup.";
// The page's own share image (the banner picture in the 1200x630 share size); it shares the banner's alt text
const OG_IMAGE = "/assets/images/technology-partners/og-technology-partners.jpg";

export async function technologyPartnersMetadata(): Promise<Metadata> {
  const image = await bannerShareImage({ backgroundImage: OG_IMAGE, backgroundImageAlt: page.hero.imageAlt });
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots({ index: true, follow: true, "max-image-preview": "large" }),
    alternates: { canonical: canonicalUrl(PATH) },
    openGraph: {
      type: "website",
      locale: "en_AE",
      siteName: "GS IT",
      url: canonicalUrl(PATH),
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image && [image],
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image && [{ url: image.url, alt: image.alt }],
    },
  };
}

// FAQPage from the FAQ shown on the page and ItemList from the partner cards, so both follow the page by themselves;
// breadcrumb kept (hidden site-wide by schemaFilter)
export const technologyPartnersJsonLd = () => {
  const graph = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Technology Partners", item: `${SITE}${PATH}` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqQuestions(page.faq.items),
    },
    {
      "@type": "ItemList",
      name: "Technology brands in the GS IT partner directory",
      numberOfItems: partners.length,
      itemListElement: partners.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        ...(p.href ? { url: canonicalUrl(p.href) } : {}),
      })),
    },
  ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, schemaFilter).replace(/</g, "\\u003c");
};
