import type { Metadata } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// SEO for /remote-it-support-dubai, from the handoff's <head> and schema: meta, OG/Twitter and JSON-LD.
// Page URLs and @ids on the live domain (canonicalUrl). No BreadcrumbList: the handoff leaves it out.
// The ProfessionalService block is printed site-wide by the shared layout; the Service points at it (businessRef).
const PATH = "/remote-it-support-dubai";
const URL = canonicalUrl(PATH);
const TITLE = "Remote IT Support Dubai | Remote-Only IT AMC | GS IT";
const DESCRIPTION =
  "Remote IT support in Dubai on an annual contract. 0–10 minute remote response, L1–L3 escalation and cover from 8×5 to 24×7. Get a quote from GS IT.";

// Share image: the mobile banner, its real size and type, and the banner alt (bannerShareImage).
// Async because bannerShareImage reads the file; the route uses this as its generateMetadata.
export async function remoteItSupportMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: siteRobots("index, follow"),
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US",
      url: URL,
      title: TITLE,
      description: DESCRIPTION,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: image ? [{ url: image.url, alt: image.alt }] : undefined,
    },
  };
}

// Service, then the FAQPage with its questions from the visible FAQ
const blocks: Record<string, unknown>[] = [
  {
    "@type": "Service",
    "@id": `${URL}#service`,
    name: "Remote IT Support AMC",
    serviceType: "Remote IT support",
    description: DESCRIPTION,
    url: URL,
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  },
  {
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    mainEntity: faqQuestions(faqHeaderData.faqData),
  },
];

/** One JSON string per block, each with its own @context; the route prints each in its own script tag. */
export const remoteItSupportJsonLd = () =>
  blocks.map((b) => JSON.stringify({ "@context": "https://schema.org", ...b }).replace(/</g, "\\u003c"));
