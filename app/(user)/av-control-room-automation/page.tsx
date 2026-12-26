import type { Metadata } from "next";
import Index from "@/app/components/AvControlRoomAutomation/Index";
import { faqData, seo } from "@/app/components/AvControlRoomAutomation/data";
import { canonicalUrl } from "@/app/components/common/site";
import { avControlRoomService } from "@/app/components/AvControlRoomAutomation/seo";

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: canonicalUrl(seo.url) },
  openGraph: { type: "website", siteName: "GS IT", url: seo.url, title: seo.title, description: seo.description, images: [seo.image] },
  twitter: { card: "summary_large_image" },
};

// FAQPage built from the visible FAQ so the two cannot drift
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.faqData.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  },
  // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc
  avControlRoomService,
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Index />
    </>
  );
}
