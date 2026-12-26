import type { Metadata } from "next";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import data from "./data.json";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

// Head tags and JSON-LD for /av-programming, from the SEO handoff
const PATH = "/av-programming";
const URL = `${SITE}${PATH}`;
const TITLE = "AV Programming Services in Dubai | GS IT";
const DESCRIPTION =
  "GS IT provides AV programming services in Dubai, including control systems, DSP configuration, touch panel customization and AV reprogramming. Get a quote.";
const OG_TITLE = "Intelligent AV System Programming & Control | GS IT";
const OG_DESCRIPTION =
  "Simplify meeting room operations with custom AV control programming, DSP configuration, video routing and one-touch automation from GS IT.";
const IMAGE = {
  url: `${SITE}/assets/images/av-programming/mobbanner.jpeg`,
  secureUrl: `${SITE}/assets/images/av-programming/mobbanner.jpeg`,
  type: "image/jpeg",
  width: 716,
  height: 752,
  alt: "GS IT AV programming engineer configuring an audiovisual control system",
};

export const avProgrammingMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonicalUrl(PATH) },
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_AE",
    url: URL,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [{ url: IMAGE.url, alt: IMAGE.alt }],
  },
};

const blocks = [
  // Questions come from the visible FAQ so the two always match
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    mainEntity: data.faqHeaderData.faqData.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: f.answer.trim() },
    })),
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AV Programming Services in Dubai",
    alternateName: "AV Control System Programming",
    serviceType: "AV Programming",
    category: "Audio Visual Services",
    url: canonicalUrl("/av-programming"),
    description:
      "GS IT delivers AV programming in Dubai and across the UAE, writing the control, audio and video logic behind touch panels and room systems so teams can start meetings and share content without waiting for technical support.",
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Businesses in Dubai and the UAE",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AV Programming Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Control system programming",
            description:
              "Touch panel interfaces, automated room sequences and room combining.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Audio & DSP programming",
            description:
              "DSP configuration, microphone coverage and audio presets.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Video & signal routing",
            description:
              "Matrix and AV-over-IP, video walls and layouts, and wireless presentation.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Platform & building integration",
            description:
              "Meeting platforms, room scheduling, lighting, blinds and more.",
          },
        },
      ],
    },
  },
];

export const avProgrammingJsonLd = () =>
  JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
