import WarehouseCabling from "@/app/components/Cabling/WarehouseCabling/Index";
import { warehouseCablingJsonLd, warehouseCablingMetadata, warehouseCablingServiceJsonLd } from "@/app/components/Cabling/WarehouseCabling/seo";

export const generateMetadata = warehouseCablingMetadata;

export default function Page() {
  return (
    <>
      {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: warehouseCablingJsonLd() }} />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: warehouseCablingServiceJsonLd() }} />
      <WarehouseCabling />
    </>
  );
}
