import Index from "@/app/components/CyberSolutions/InteractiveDisplayForEducation/Index";
import {
  interactiveDisplayForEducationJsonLd,
  interactiveDisplayForEducationMetadata,
} from "@/app/components/CyberSolutions/InteractiveDisplayForEducation/seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = interactiveDisplayForEducationMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: interactiveDisplayForEducationJsonLd() }} />
    <Index />
  </>
);

export default page;
