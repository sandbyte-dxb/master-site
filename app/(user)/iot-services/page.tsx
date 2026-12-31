import Index from "@/app/components/CyberSolutions/IotSolutionsDubai/Index";
import { iotServicesJsonLd, iotServicesMetadata } from "@/app/components/CyberSolutions/IotSolutionsDubai/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts).
// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = iotServicesMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: iotServicesJsonLd() }} />
    <Index />
  </>
);

export default page;
