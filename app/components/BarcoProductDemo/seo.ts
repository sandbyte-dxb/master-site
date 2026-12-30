import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData as barcoPartnerBanner } from "@/app/components/BarcoPartnerDubai/data";

// Head tags for /barco-product-demo (AGENTS.md "SEO files: one per page"). Visible page content,
// including the page text, is in ./data.ts.

const PATH = "/barco-product-demo";
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Book a Barco ClickShare Demo in Dubai | GS IT";
const DESCRIPTION =
  "Request a Barco ClickShare demo in Dubai. Tell GS IT which products interest you and a time that suits you, and we will confirm the demo by email.";

// Share image: the Barco partner page's mobile banner (barco-mob-banner-v2.jpg), with its real size and type and that banner's alt.
// This page has no banner of its own.
export async function barcoProductDemoMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(barcoPartnerBanner);
  const images = image ? [image] : undefined;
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
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images,
    },
  };
}

