import FiberOpticSplicing from "@/app/components/Cabling/FiberOpticSplicing";
import { fiberSplicingJsonLd, fiberSplicingMetadata, fiberSplicingServiceJsonLd } from "@/app/components/Cabling/FiberOpticSplicing/seo";

export const generateMetadata = fiberSplicingMetadata;

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fiberSplicingJsonLd() }} />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fiberSplicingServiceJsonLd() }} />
      <FiberOpticSplicing />
    </>
  );
}
