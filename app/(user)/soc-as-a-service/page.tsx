import Index from "@/app/components/SocAsAService/Index";
import { socAsAServiceMetadata, socAsAServiceJsonLd } from "@/app/components/SocAsAService/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts); the share image follows the banner
export const generateMetadata = socAsAServiceMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: socAsAServiceJsonLd() }} />
    <Index />
  </>
);

export default page;
