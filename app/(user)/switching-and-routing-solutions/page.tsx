import Index from "@/app/components/CyberSolutions/SwitchingAndRoutingSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { switchingAndRoutingSolutions } from "@/app/components/CyberSolutions/SwitchingAndRoutingSolutions/data";
import { switchingServiceJsonLd } from "@/app/components/CyberSolutions/SwitchingAndRoutingSolutions/service";

export const metadata = solutionMetadata(switchingAndRoutingSolutions);

const page = () => (
  <>
    {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: switchingServiceJsonLd() }} />
    <Index />
  </>
);

export default page;
