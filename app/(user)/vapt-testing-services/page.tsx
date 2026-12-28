import Index from "@/app/components/VaptTestingServices/Index";
import { vaptTestingServicesMetadata, vaptTestingServicesJsonLd } from "@/app/components/VaptTestingServices/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = vaptTestingServicesMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: vaptTestingServicesJsonLd() }} />
    <Index />
  </>
);

export default page;
