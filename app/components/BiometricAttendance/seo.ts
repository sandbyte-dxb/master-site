import { CANONICAL_SITE, canonicalUrl } from "../common/site";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

// Page address on the live domain (og:url, schema IDs)
const URL = `${CANONICAL_SITE}/biometric-attendance-solutions-dubai`;

const title = "Biometric Attendance Solutions in Dubai | GS IT";
const description =
  "GS IT designs and installs biometric time attendance systems in Dubai with fingerprint and facial recognition, multi-site tracking and payroll integration.";

export const seo = {
  title,
  description,
  url: URL,
  social: {
    siteName: "GS IT",
    locale: "en_AE",
    twitterSite: "@gsituae",
    title: "Smarter Biometric Time and Attendance Management | GS IT",
    description:
      "Connect employee clock-ins, branch attendance and payroll with biometric attendance solutions designed and installed by GS IT in Dubai.",
  },
  // The page's own schema: FAQPage, filled by the page from the visible FAQ. The business (ProfessionalService) is
  // printed site-wide by the shared layout (BusinessJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Biometric Attendance Solutions in Dubai",
      alternateName: "Biometric Time Attendance Systems",
      serviceType: "Biometric Time Attendance",
      category: "ELV and Physical Security",
      url: canonicalUrl("/biometric-attendance-solutions-dubai"),
      description:
        "GS IT designs and installs biometric time attendance systems in Dubai, with fingerprint, facial, iris and voice verification options, multi-site tracking and payroll integration.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Businesses with single or multiple locations in the UAE",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Biometric Attendance Solutions",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Facial Recognition",
              description:
                "Contactless capture at the door for shared, high traffic entrances. There is no surface to touch and no card to remember.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Fingerprint Recognition",
              description:
                "A popular choice because it is fast, affordable per user and difficult for someone else to use on your behalf.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Iris Recognition",
              description:
                "Each person has a unique iris pattern that can be read from a short distance. It is ideal for high security sites where accuracy matters.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Hand Geometry Recognition",
              description:
                "Measures palm size, finger length and hand shape. Suitable readers can be used in industrial environments, although conventional hand geometry recognition requires the hand to be uncovered.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Voice Recognition",
              description:
                "Verifies a person through their voice, including pitch, tone, and speaking pattern. It is useful for authenticating employees who clock in remotely.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Retina Recognition",
              description:
                "Reads the unique blood vessel pattern at the back of the eye. It is non invasive and offers a highly secure form of biometric authentication.",
            },
          },
        ],
      },
    },
  ] as Record<string, unknown>[],
};
