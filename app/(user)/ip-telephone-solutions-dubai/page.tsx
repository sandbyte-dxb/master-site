import Index from "@/app/components/IpPhone/Index";
import { ipTelephoneJsonLd, ipTelephoneMetadata, ipTelephoneServiceJsonLd } from "@/app/components/IpPhone/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = ipTelephoneMetadata;

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ipTelephoneJsonLd() }} />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ipTelephoneServiceJsonLd() }} />
      <Index />
    </>
  );
}
