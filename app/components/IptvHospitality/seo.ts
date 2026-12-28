import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { faqPageJsonLd } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { bannerData, faqHeaderData, solutionData } from "./data";

// SEO for /hospitality-iptv: meta, OG/Twitter and JSON-LD. The page content is in ./data.ts.
// The ProfessionalService block is printed site-wide by the shared layout; the Service points at it (businessRef).
const PATH = "/hospitality-iptv";
const URL = canonicalUrl(PATH);

const TITLE = "Hospitality IPTV in Dubai for Hotels & Hospitals | GS IT";
const DESCRIPTION =
  "GS IT installs IPTV for hotels and hospitals across Dubai and the UAE, integrated with your PMS or HIS and rolled out in phases. Book a consultation.";
const OG_TITLE = "Hotel & Hospital IPTV Systems in Dubai | GS IT";
const OG_DESCRIPTION =
  "From headend to room screens, GS IT designs, installs and supports IPTV for UAE hotels and hospitals, with phased installation and optional AMC.";

// Share image: the mobile banner, its real size and type, and the banner alt (bannerShareImage).
// Async because bannerShareImage reads the file; the route uses this as its generateMetadata.
export async function hospitalityIptvMetadata(): Promise<Metadata> {
  const image = await bannerShareImage(bannerData);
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
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      site: "@gsituae",
      title: OG_TITLE,
      description: OG_DESCRIPTION,
      images: image ? [{ url: image.url, alt: image.alt }] : undefined,
    },
  };
}

// Service schema from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc.
// The offers are read from the visible "Our Solutions" cards, so editing those cards updates the schema too.
// The zone and integration cards are left out: they show where it is used and what it connects to.
export const hospitalityIptvService = serviceSchema({
  path: PATH,
  name: "IPTV Solutions for Hotels and Hospitals in the UAE",
  alternateName: "Hospitality and Healthcare IPTV",
  serviceType: "Hotel and Hospital IPTV Installation",
  category: "Audio Visual Services",
  description:
    "GS IT designs, installs and supports IPTV systems for hotels and hospitals in Dubai and across the UAE, connecting guest and patient screens with property management and clinical systems.",
  audience: { audienceType: "Hotels, serviced residences, hospitals and care homes" },
  catalog: {
    name: "Hotel and Hospital IPTV Solutions",
    offers: offersFrom(solutionData.items, (c) => c.title, (c) => c.description),
  },
});

/** One JSON string per block: the FAQPage (from the visible FAQ) and the Service. */
export const hospitalityIptvJsonLd = () => [
  faqPageJsonLd(PATH, faqHeaderData.faqData),
  JSON.stringify(hospitalityIptvService).replace(/</g, "\\u003c"),
];
