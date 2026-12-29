import Index from "../../components/DigitalKioskSolution/Index";
import {
  digitalKiosksMetadata,
  digitalKiosksJsonLd,
} from "../../components/DigitalKioskSolution/seo";
import { digitalKioskServiceJsonLd } from "../../components/DigitalKioskSolution/service";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = digitalKiosksMetadata;

const page = () => (
  <>
    {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: digitalKiosksJsonLd() }}
    />
    {/* Service schema from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc, offers read from the visible cards */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: digitalKioskServiceJsonLd() }} />
    <Index />
  </>
);

export default page;
