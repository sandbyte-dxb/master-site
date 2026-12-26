import Index from "@/app/components/CyberSolutions/CallCenterSolutions/Index";
import { callCenterJsonLd, callCenterMetadata } from "@/app/components/CyberSolutions/CallCenterSolutions/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const metadata = callCenterMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: callCenterJsonLd() }} />
      <Index />
    </>
  );
}
