import Index from "@/app/components/CyberSolutions/MicrosoftTeamsDirectRoutingDubai/Index";
import {
  teamsDirectRoutingJsonLd,
  teamsDirectRoutingMetadata,
} from "@/app/components/CyberSolutions/MicrosoftTeamsDirectRoutingDubai/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = teamsDirectRoutingMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: teamsDirectRoutingJsonLd() }} />
    <Index />
  </>
);

export default page;
