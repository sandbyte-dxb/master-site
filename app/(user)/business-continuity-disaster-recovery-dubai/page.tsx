import Index from "@/app/components/CyberSolutions/BusinessContinuityDisasterRecoveryDubai/Index";
import { bcdrJsonLd, bcdrMetadata, bcdrViewport } from "@/app/components/CyberSolutions/BusinessContinuityDisasterRecoveryDubai/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = bcdrMetadata;
export const viewport = bcdrViewport;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: bcdrJsonLd() }} />
      <Index />
    </>
  );
}
