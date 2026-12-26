import type { Metadata, Viewport } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { section } from "@/app/components/CyberServices/section";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /secure-remote-access-dubai: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "Secure Remote Access (VPN & ZTNA) Dubai | GS IT",
  description: "GS IT sets up business VPN and zero trust network access (ZTNA) across the UAE, so staff reach only the apps they need, from checked devices.",
  ogTitle: "Secure Remote Access (VPN & ZTNA) Dubai | GS IT",
  ogDescription: "GS IT sets up business VPN and zero trust network access (ZTNA) across the UAE, so staff reach only the apps they need, from checked devices.",
  image: "/assets/images/secure-remote-access-dubai/secure-remote-access-dubai-og.jpg",
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: "Employee working on a laptop over a secure business VPN connection",
  twitterTitle: "Secure Remote Access (VPN & ZTNA) Dubai | GS IT",
  twitterDescription: "GS IT sets up business VPN and zero trust network access (ZTNA) across the UAE, so staff reach only the apps they need, from checked devices.",
};

const base = cyberMetadata(data.slug, seo);

// The shared head tags, with the handoff's robots, og:locale, og:image:type, twitter:site and theme-color
export const secureRemoteAccessMetadata: Metadata = {
  alternates: { canonical: canonicalUrl("/secure-remote-access-dubai") },
  ...base,
  robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
  openGraph: {
    ...base.openGraph,
    locale: "en_US",
    images: [{ url: `${SITE}${seo.image}`, type: "image/jpeg", width: seo.imageWidth, height: seo.imageHeight, alt: seo.imageAlt }],
  },
  twitter: { ...base.twitter, site: "@gsituae", images: [{ url: `${SITE}${seo.image}`, alt: seo.imageAlt }] },
};

export const secureRemoteAccessViewport: Viewport = { themeColor: "#114a9f" };

// The page's JSON-LD (breadcrumb, hidden site-wide, and FAQPage). cyberJsonLd fills the FAQPage questions from the
// visible FAQ and points the URLs at this site; the business is the shared ProfessionalService block (layout).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/secure-remote-access-dubai#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.gs-it.ae/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Cybersecurity",
        item: "https://www.gs-it.ae/cyber-security-solutions-dubai",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Secure Remote Access",
        item: "https://www.gs-it.ae/secure-remote-access-dubai",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/secure-remote-access-dubai#faq",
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

// The Service is added after cyberJsonLd, which points the page's other addresses at the staging site; its url stays the live address.
export const secureRemoteAccessJsonLd = () =>
  JSON.stringify([...JSON.parse(cyberJsonLd(jsonLd, section(data, "ia-faq", "faq").items)), secureRemoteAccessService]).replace(/</g, "\\u003c");
