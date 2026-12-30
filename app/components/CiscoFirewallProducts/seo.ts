import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData } from "./data";

// Head tags and JSON-LD for /cisco-firewall-products (AGENTS.md "SEO files: one per page"). Visible page content,
// including the banner alt text and the FAQs, is in ./data.ts.

const PATH = "/cisco-firewall-products";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Cisco Firewall Solutions in Dubai | GS IT";
const DESCRIPTION =
  "Cisco Secure Firewall appliances in Dubai with intrusion prevention, application control and VPN in one device. Sized, installed and supported by GS IT.";

// Share image: the mobile banner, with its real size and type and the banner alt.
export async function ciscoFirewallProductsMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
  const images = image ? [{ ...image, secureUrl: image.url }] : undefined;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      type: "website",
      url: URL,
      title: TITLE,
      description: DESCRIPTION,
      images,
    },
  };
}

// FAQPage built from the visible FAQ, so editing the FAQ updates the schema too.
// The ProfessionalService block is printed on every page by the shared layout.
export function ciscoFirewallProductsJsonLd() {
  return faqPageJsonLd(PATH, faqHeaderData.faqData);
}
