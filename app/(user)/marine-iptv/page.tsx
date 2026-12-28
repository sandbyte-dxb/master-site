import Index from "../../components/IptvForCruiseship/Index";
import {
  marineIptvMetadata,
  marineIptvJsonLd,
} from "../../components/IptvForCruiseship/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = marineIptvMetadata;

const page = () => (
  <>
    {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: marineIptvJsonLd() }}
    />
    <Index />
  </>
);

export default page;
