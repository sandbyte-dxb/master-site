import Index from "../../components/DigitalKioskSolution/Index";
import {
  digitalKiosksMetadata,
  digitalKiosksJsonLd,
} from "../../components/DigitalKioskSolution/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = digitalKiosksMetadata;

const page = () => (
  <>
    {/* FAQPage schema built from the visible FAQ, so editing the FAQ updates the schema too */}
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: digitalKiosksJsonLd() }}
    />
    <Index />
  </>
);

export default page;
