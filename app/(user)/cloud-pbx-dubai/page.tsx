import Index from "@/app/components/CyberSolutions/CloudPbxDubai/Index";
import { cloudPbxJsonLd, cloudPbxMetadata } from "@/app/components/CyberSolutions/CloudPbxDubai/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = cloudPbxMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: cloudPbxJsonLd() }} />
      <Index />
    </>
  );
}
