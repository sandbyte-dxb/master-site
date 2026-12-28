import VillaCabling from "@/app/components/Cabling/VillaCabling";
import { villaCablingJsonLd, villaCablingMetadata, villaCablingServiceJsonLd } from "@/app/components/Cabling/VillaCabling/seo";

export const generateMetadata = villaCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: villaCablingJsonLd() }} />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: villaCablingServiceJsonLd() }} />
      <VillaCabling />
    </>
  );
}
