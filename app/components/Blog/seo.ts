import type { Metadata } from "next";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { articles, featuredArticle } from "./articles";

// SEO for /blogs: head tags and JSON-LD. app/(user)/blogs/page.tsx only imports it.

const URL = canonicalUrl("/blogs");
const TITLE = "Technology Insights for UAE Businesses | GS IT Blog";
const DESCRIPTION =
  "Clear analysis of IT infrastructure, cybersecurity, cloud, audio-visual and ELV decisions for Dubai and UAE businesses, written by the GS IT team.";
const OG_TITLE = "GS IT Blog: IT, Cybersecurity, Cloud and AV Guides for the UAE";
const OG_DESCRIPTION =
  "Checklists and buyer guides on IT, cybersecurity, Microsoft 365, audio-visual and CCTV, written by the GS IT team in Dubai.";

// Share image: the featured article's photo, with its real size and type and its alt text
export async function blogsMetadata(): Promise<Metadata> {
  const image = await bannerShareImage({
    backgroundImage: featuredArticle.featuredImage ?? featuredArticle.image,
    backgroundImageAlt: featuredArticle.featuredImageAlt ?? featuredArticle.imageAlt,
  });
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_AE",
      url: URL,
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

// Blogs are left out of the shared ProfessionalService schema, so author and publisher are a plain Organization
const ORG = { "@type": "Organization", name: "GS IT", url: canonicalUrl("/") };

// Blog schema, built from the same article list the page renders
export const blogsJsonLd = () =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "GS IT Insights",
    description: DESCRIPTION,
    url: URL,
    inLanguage: "en-US",
    publisher: ORG,
    blogPost: articles
      .filter((a) => a.href !== "#")
      .map((a) => ({
        "@type": "BlogPosting",
        headline: a.title,
        url: canonicalUrl(a.href),
        datePublished: a.date,
        // the photo shown for it on the page: the large one for the featured article
        image: `${SITE}${a === featuredArticle && a.featuredImage ? a.featuredImage : a.image}`,
        author: ORG,
      })),
  }).replace(/</g, "\\u003c");
