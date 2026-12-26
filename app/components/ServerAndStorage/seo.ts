import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { bannerShareImage } from "@/app/components/common/bannerShareImage";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import { bannerData, faqHeaderData, servicesData, serverChoicesData } from "./data";

// Head tags and JSON-LD for /server-and-storage, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/server-and-storage";
const URL = canonicalUrl(PATH);
const TITLE = "Server & Storage Solutions Dubai | Installation & AMC | GS IT";
const DESCRIPTION =
  "Server and storage solutions in Dubai: tower, rack and blade installation, NAS, SAN and hybrid storage, migration and AMC support. GS IT sizes it to your workload.";
const OG_TITLE = "Server and Storage Solutions in Dubai, Sized to Your Workload";
const OG_DESCRIPTION =
  "Get the right servers and storage for your applications and data. GS IT assesses your workload, installs on site and supports it across the UAE.";

// Share image: follows the banner by itself (mobile banner, its real size and type, and the banner alt).
// Async because bannerShareImage reads the file; the page uses this as its generateMetadata.
// Robots comes from the shared layout (noindex until go-live).
export async function serverStorageMetadata(): Promise<Metadata> {
  const shareImage = await bannerShareImage(bannerData);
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

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService).
// Offers: the visible "What we offer" cards with the AMC card under them, then the storage cards of "Data Management".
const serverStorageService = serviceSchema({
  path: PATH,
  name: "Server and Storage Solutions in Dubai",
  alternateName: "Server and Storage Infrastructure",
  serviceType: "Server and Storage Installation",
  category: "IT Infrastructure Services",
  description:
    "GS IT assesses, delivers and supports server and storage infrastructure across the UAE, handling hardware sizing, installation, network integration and ongoing support.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Server and Storage Solutions",
    offers: offersFrom(
      [...servicesData.servicesData, servicesData.cta, ...serverChoicesData.items.filter((c) => c.type === "card")],
      (c) => c.title,
      (c) => c.description ?? "",
    ),
  },
});

// FAQPage built from the visible FAQ, then the Service. The ProfessionalService block is printed by the shared layout.
export const serverStorageJsonLd = () =>
  JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: faqQuestions(faqHeaderData.faqData),
    },
    serverStorageService,
  ]).replace(/</g, "\\u003c");
