import Index from "@/app/components/SecureRemoteAccess/Index";
import { secureRemoteAccessMetadata, secureRemoteAccessJsonLd, secureRemoteAccessViewport } from "@/app/components/SecureRemoteAccess/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = secureRemoteAccessMetadata;
export const viewport = secureRemoteAccessViewport;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: secureRemoteAccessJsonLd() }} />
    <Index />
  </>
);

export default page;
