import Index from "@/app/components/CyberSolutions/Virtualization/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { virtualization } from "@/app/components/CyberSolutions/Virtualization/data";
import { virtualizationServiceJsonLd } from "@/app/components/CyberSolutions/Virtualization/service";

export const metadata = solutionMetadata(virtualization);

const page = () => (
  <>
    {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: virtualizationServiceJsonLd() }} />
    <Index />
  </>
);

export default page;
