import type { Metadata, Viewport } from "next";
import { canonicalUrl, siteRobots } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { section } from "@/app/components/CyberServices/section";
import data from "./data";

// SEO for /privileged-access-management-dubai: head tags and JSON-LD, from the SEO handoff. Page content is in ./data.ts.
// Page URLs and @ids stay on the live domain (canonicalUrl).

const URL = canonicalUrl("/privileged-access-management-dubai");
const TITLE = "Privileged Access Management (PAM) Solutions Dubai | GS IT";
const DESCRIPTION =
  "GS IT keeps your admin passwords in a secure vault, gives admin rights only when needed and records every privileged session. Book a privileged access review.";
const OG_IMAGE = "/assets/images/privileged-access-management-dubai/privileged-access-management-dubai-og.jpg";
const OG_TITLE = "PAM in Dubai: Admin Password Vault, Just-in-Time Rights & Session Recording";
const OG_DESCRIPTION =
  "Stop shared admin passwords and standing admin rights. GS IT vaults privileged accounts, grants access only when needed and records every admin session for UAE businesses.";

// Share image: the page's own -og.jpg from the handoff (the banner photo at 1200 × 630), with its real size and type and the
// banner alt.
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
export async function privilegedAccessManagementMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage({ backgroundImage: OG_IMAGE, backgroundImageAlt: data.hero.backgroundImageAlt });
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
    openGraph: {
      type: "website",
      siteName: "GS IT",
      locale: "en_US", // as given in the handoff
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

export const privilegedAccessManagementViewport: Viewport = { themeColor: "#114a9f" };

// Breadcrumb (hidden site-wide) and FAQPage. The business is the shared ProfessionalService block, printed by the layout.
const blocks: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
      { "@type": "ListItem", position: 2, name: "Cybersecurity", item: canonicalUrl("/cyber-security-solutions-dubai") },
      { "@type": "ListItem", position: 3, name: "Privileged Access Management", item: URL },
    ],
  },
  {
    // mainEntity is filled from the visible FAQ by withVisibleFaq, so the two always match
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
  },
];

export const privilegedAccessManagementJsonLd = () =>
  JSON.stringify(withVisibleFaq(blocks, section(data, "ia-faq", "faq").items), schemaFilter).replace(/</g, "\\u003c");
