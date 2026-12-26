import type { Metadata, Viewport } from "next";
import { cyberMetadata, cyberJsonLd } from "@/app/components/CyberServices/metadata";
import { SITE, canonicalUrl, siteRobots } from "@/app/components/common/site";
import { section } from "@/app/components/CyberServices/section";
import { serviceSchema, offersFrom } from "@/app/components/common/seo-schema/serviceSchema";
import type { CyberSeo } from "@/app/components/CyberServices/types";
import data from "./data";

// SEO for /privileged-access-management-dubai: head tags and JSON-LD. Page content is in ./data.ts.

const seo: CyberSeo = {
  title: "Privileged Access Management (PAM) Solutions Dubai | GS IT",
  description: "GS IT deploys privileged access management across the UAE: admin password vaulting, just-in-time admin rights and recorded sessions.",
  ogTitle: "Privileged Access Management (PAM) Solutions Dubai | GS IT",
  ogDescription: "Admin password vaulting, just-in-time admin rights and recorded sessions for UAE businesses. Book a privileged access review.",
  image: "/assets/images/privileged-access-management-dubai/privileged-access-management-dubai-og.jpg",
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: "Two IT engineers reviewing privileged account activity on a monitor",
  twitterTitle: "Privileged Access Management (PAM) Solutions Dubai | GS IT",
  twitterDescription: "Admin password vaulting, just-in-time admin rights and recorded sessions for UAE businesses. Book a privileged access review.",
};

const base = cyberMetadata(data.slug, seo);

// The shared head tags, with the handoff's robots, og:locale, og:image:type, twitter:site and theme-color
export const privilegedAccessManagementMetadata: Metadata = {
  alternates: { canonical: canonicalUrl("/privileged-access-management-dubai") },
  ...base,
  robots: siteRobots("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
  openGraph: {
    ...base.openGraph,
    locale: "en_US",
    images: [{ url: `${SITE}${seo.image}`, type: "image/jpeg", width: seo.imageWidth, height: seo.imageHeight, alt: seo.imageAlt }],
  },
  twitter: { ...base.twitter, site: "@gsituae", images: [{ url: `${SITE}${seo.image}`, alt: seo.imageAlt }] },
};

export const privilegedAccessManagementViewport: Viewport = { themeColor: "#114a9f" };

// The page's JSON-LD (breadcrumb, hidden site-wide, and FAQPage). cyberJsonLd fills the FAQPage questions from the
// visible FAQ and points the URLs at this site; the business is the shared ProfessionalService block (layout).
const jsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": "https://www.gs-it.ae/privileged-access-management-dubai#breadcrumb",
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
        name: "Privileged Access Management",
        item: "https://www.gs-it.ae/privileged-access-management-dubai",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.gs-it.ae/privileged-access-management-dubai#faq",
  },
];

// Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
const pamService = serviceSchema({
  path: "/privileged-access-management-dubai",
  name: "Privileged Access Management (PAM) Solutions in Dubai",
  alternateName: "PAM Solutions Dubai",
  serviceType: "Privileged Access Management (PAM)",
  category: "Cybersecurity Services",
  description:
    "GS IT deploys privileged access management across the UAE, keeping admin passwords in a secure vault, giving admin rights only when needed and recording every privileged session.",
  audience: { audienceType: "Businesses in Dubai and the UAE" },
  catalog: {
    name: "Privileged Access Management Services",
    offers: offersFrom(section(data, "ia-solutions", "cards").items, (c) => c.title, (c) => c.text),
  },
});

// The Service is added after cyberJsonLd, which points the page's other addresses at the staging site; its url stays the live address.
export const privilegedAccessManagementJsonLd = () =>
  JSON.stringify([...JSON.parse(cyberJsonLd(jsonLd, section(data, "ia-faq", "faq").items)), pamService]).replace(/</g, "\\u003c");
