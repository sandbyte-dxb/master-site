import Index from "@/app/components/CctvEnvironment/Index";
import { schoolsCctvMetadata, schoolsCctvJsonLd } from "@/app/components/CctvEnvironment/seo/cctv-for-schools-and-educational-institutions.seo";
import { data } from "@/app/components/CctvEnvironment/data/cctv-for-schools-and-educational-institutions";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = schoolsCctvMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schoolsCctvJsonLd() }} />
    <Index data={data}  sideFadeVariant="light"/>
  </>
);

export default page;
