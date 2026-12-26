import Index from "@/app/components/CyberSolutions/AiAgentsAutomation/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { aiAgentsAutomation } from "@/app/components/CyberSolutions/AiAgentsAutomation/data";
import { aiAgentsServiceJsonLd } from "@/app/components/CyberSolutions/AiAgentsAutomation/service";

export const metadata = solutionMetadata(aiAgentsAutomation);

const page = () => (
  <>
    {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: aiAgentsServiceJsonLd() }} />
    <Index />
  </>
);

export default page;
