import Index from "../../components/IptvForCruiseship/Index";
import {
  marineIptvMetadata,
  marineIptvJsonLd,
} from "../../components/IptvForCruiseship/seo";
import { marineIptvServiceJsonLd } from "../../components/IptvForCruiseship/service";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = marineIptvMetadata;

const page = () => (
  <>
    {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: marineIptvJsonLd() }}
    />
    {/* Service schema from the "Service and OfferCatalog schema code - 8 pages - 27 Dec" doc, offers read from the visible cards */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: marineIptvServiceJsonLd() }} />
    <Index />
  </>
);

export default page;
