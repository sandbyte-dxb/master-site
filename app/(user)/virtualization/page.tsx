import Index from "@/app/components/CyberSolutions/Virtualization/Index";
import { virtualizationJsonLd, virtualizationMetadata } from "@/app/components/CyberSolutions/Virtualization/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = virtualizationMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: virtualizationJsonLd() }} />
      <Index />
    </>
  );
}
