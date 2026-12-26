import TelephoneCabling from "@/app/components/Cabling/TelephoneCabling";
import { telephoneCablingJsonLd, telephoneCablingMetadata, telephoneCablingServiceJsonLd } from "@/app/components/Cabling/TelephoneCabling/seo";

export const generateMetadata = telephoneCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: telephoneCablingJsonLd() }} />
      {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: telephoneCablingServiceJsonLd() }} />
      <TelephoneCabling />
    </>
  );
}
