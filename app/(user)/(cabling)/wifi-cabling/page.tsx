import WifiCabling from "@/app/components/Cabling/WifiCabling";
import { wifiCablingJsonLd, wifiCablingMetadata, wifiCablingServiceJsonLd } from "@/app/components/Cabling/WifiCabling/seo";

export const generateMetadata = wifiCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: wifiCablingJsonLd() }} />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: wifiCablingServiceJsonLd() }} />
      <WifiCabling />
    </>
  );
}
