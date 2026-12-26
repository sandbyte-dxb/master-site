import DataCenterCabling from "@/app/components/Cabling/DataCenterCabling";
import { dataCenterCablingJsonLd, dataCenterCablingMetadata, dataCenterCablingServiceJsonLd } from "@/app/components/Cabling/DataCenterCabling/seo";

export const generateMetadata = dataCenterCablingMetadata;

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: dataCenterCablingJsonLd() }} />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: dataCenterCablingServiceJsonLd() }} />
      <DataCenterCabling />
    </>
  );
}
