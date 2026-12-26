import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqQuestions } from "@/app/components/common/seo-schema/faqSchema";
import { sectionOfType, serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
import { callCenterBanner, callCenterSolutions } from "./data";

// Head tags and JSON-LD for /call-center-solutions, from the SEO handoff (AGENTS.md "SEO files: one per page").
// Visible page content, including the banner images and their alt text and the FAQs, stays in ./data.ts.

const PATH = "/call-center-solutions";
const URL = canonicalUrl(PATH);
const TITLE = "Call Center Solutions Dubai | IVR & Omnichannel | GS IT";
const DESCRIPTION =
  "Call center and contact centre solutions in Dubai: IVR menus, call routing, CRM integration, recording and AI agents. Designed, installed and supported by GS IT.";
const OG_TITLE = "Call Center & Contact Centre Solutions in Dubai | GS IT";
const OG_DESCRIPTION =
  "Set up queues, IVR menus, WhatsApp and chat, CRM screen pop and AI agent tools for your customer service team. GS IT designs, installs and supports it across the UAE.";
// Share image: the page's own -og.jpg from the handoff (the banner photo in a wider crop), size read from the file; same alt as the banner
const OG_IMAGE = {
  url: `${SITE}/assets/images/unified-communications/call-center-solutions-og.jpg`,
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: callCenterBanner.backgroundImageAlt ?? "",
};

export const callCenterMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // Kept from the earlier route: this page stays out of search results, also after go-live
  robots: { index: false },
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_AE",
    url: URL,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    site: "@gsituae",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
  },
};

// The ProfessionalService block is printed by the shared layout.
export const callCenterJsonLd = () =>
  JSON.stringify(
    [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
          { "@type": "ListItem", position: 2, name: "Call Center Solutions", item: URL },
        ],
      },
      // FAQPage built from the visible FAQ
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${URL}#faq`,
        mainEntity: faqQuestions(sectionOfType(callCenterSolutions.sections, "call-center-faq", "faq", PATH).items),
      },
      // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, word for word
      serviceSchema({
        path: PATH,
        name: "Call Center Solutions in Dubai",
        alternateName: "Contact Centre Systems",
        serviceType: "Call Center Systems",
        category: "Business Communication Services",
        description:
          "GS IT sets up and supports call center solutions in Dubai, covering agent queues, omnichannel messaging, CRM integration, call recording and AI features.",
        audience: { audienceType: "Businesses in Dubai and the UAE" },
      }),
    ],
    schemaFilter,
  ).replace(/</g, "\\u003c");
