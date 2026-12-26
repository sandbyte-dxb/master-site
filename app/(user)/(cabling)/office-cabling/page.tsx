import OfficeCabling from "@/app/components/Cabling/OfficeCabling";
import { officeCablingJsonLd, officeCablingMetadata, officeCablingServiceJsonLd } from "@/app/components/Cabling/OfficeCabling/seo";

export const generateMetadata = officeCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: officeCablingJsonLd() }} />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: officeCablingServiceJsonLd() }} />
      <OfficeCabling />
    </>
  );
}
