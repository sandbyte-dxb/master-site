import type { Metadata, Viewport } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { section } from "@/app/components/CyberServices/section";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import data from "./data";

// SEO for /secure-remote-access-dubai: head tags and JSON-LD, from the SEO handoff. Page content is in ./data.ts.
// Page URLs and @ids stay on the live domain (canonicalUrl).

const URL = canonicalUrl("/secure-remote-access-dubai");
const TITLE = "VPN Solutions in Dubai: Secure Remote Access & ZTNA | GS IT";
const DESCRIPTION =
  "GS IT sets up business VPN and ZTNA solutions in Dubai, so your staff reach only the apps they need from checked devices. Get a quote today.";
const OG_IMAGE = "/assets/images/secure-remote-access-dubai/secure-remote-access-dubai-og.jpg";
const OG_TITLE = "Business VPN and ZTNA Setup in Dubai | GS IT";
const OG_DESCRIPTION =
  "Replace an open VPN with app-level access. GS IT sets up IPsec VPN and ZTNA on your FortiGate or Sophos firewall and tests it from real home connections. Learn more.";

// Share image: the page's own -og.jpg from the handoff (the banner photo at 1200 × 630), with its real size and type and the
// banner alt.
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function secureRemoteAccessMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage({ backgroundImage: OG_IMAGE, backgroundImageAlt: data.hero.backgroundImageAlt });
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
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

export const secureRemoteAccessViewport: Viewport = { themeColor: "#114a9f" };

// Breadcrumb (hidden site-wide) and FAQPage; the Service block is below. The business is the shared ProfessionalService block, printed by the layout.
const blocks: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
      { "@type": "ListItem", position: 2, name: "Cybersecurity", item: canonicalUrl("/cyber-security-solutions-dubai") },
      { "@type": "ListItem", position: 3, name: "Secure Remote Access", item: URL },
    ],
  },
  {
    // mainEntity is filled from the visible FAQ by withVisibleFaq, so the two always match
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
  },
];

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
// Offers: the visible cards of the section with id "ia-solutions", so editing those cards updates the schema too.
const secureRemoteAccessService = serviceSchema({
  path: "/secure-remote-access-dubai",
  name: "Secure Remote Access (VPN and ZTNA) Solutions in Dubai",
  alternateName: "Business VPN and Zero Trust Network Access",
  serviceType: "Secure Remote Access",
  category: "Cybersecurity Services",
  description:
    "GS IT sets up secure remote access for businesses across the UAE, using a business VPN, zero trust network access (ZTNA) or both, with every device checked first.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Secure Remote Access Solutions",
    offers: offersFrom(section(data, "ia-solutions", "cards").items, (c) => c.title, (c) => c.text),
  },
});

export const secureRemoteAccessJsonLd = () =>
  JSON.stringify([...withVisibleFaq(blocks, section(data, "ia-faq", "faq").items), secureRemoteAccessService], schemaFilter).replace(/</g, "\\u003c");
