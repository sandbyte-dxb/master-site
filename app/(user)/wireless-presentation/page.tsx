import type { Metadata } from "next";
import Index from "../../components/WirelessPresentation/Index";
import { faqHeaderData } from "../../components/WirelessPresentation/data";
import { wirelessPresentationService } from "@/app/components/WirelessPresentation/seo";
import { SITE, canonicalUrl } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { withVisibleFaq } from "@/app/components/common/seo-schema/faqSchema";

const socialTitle = "Wireless Screen Sharing for Dubai Meeting Rooms | GS IT";
const socialDescription =
  "Share content from compatible laptops and mobile devices without a wired display connection. Explore wireless presentation solutions for your meeting rooms.";
// The mobile banner (716×724, its real size)
const ogImage = {
  url: `${SITE}/assets/images/wireless-presetation/wireless-presentationmob1.jpeg`,
  width: 716,
  height: 724,
  type: "image/jpeg",
  alt: "Laptop and wall-mounted display in a wireless presentation meeting room",
};

export const metadata: Metadata = {
  title: "Wireless Presentation Systems in Dubai | GS IT",
  description:
    "GS IT supplies, installs and supports wireless presentation systems in Dubai for meeting rooms, with secure screen sharing and BYOM integration. Get a quote.",
  alternates: { canonical: canonicalUrl("/wireless-presentation") },
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_AE",
    url: "https://www.gs-it.ae/wireless-presentation",
    title: socialTitle,
    description: socialDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [{ url: ogImage.url, alt: ogImage.alt }],
  },
};

// FAQPage (ProfessionalService comes from the shared layout); id and url on the live domain.
// Its questions and answers are filled from the visible FAQ by the shared helper, so editing the FAQ updates the schema too.
const PAGE_URL = canonicalUrl("/wireless-presentation");
const jsonLd = withVisibleFaq<Record<string, unknown>>(
  [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      url: PAGE_URL,
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards
    wirelessPresentationService,
  ],
  faqHeaderData.faqData,
);

const page = async () => {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <Index />
      </>
    );
};

export default page;
