import Index from "@/app/components/CyberSolutions/RetractableMonitor/Index";
import {
  retractableMonitorJsonLd,
  retractableMonitorMetadata,
} from "@/app/components/CyberSolutions/RetractableMonitor/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = retractableMonitorMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: retractableMonitorJsonLd() }} />
    <Index />
  </>
);

export default page;
