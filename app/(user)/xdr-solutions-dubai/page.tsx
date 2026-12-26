import Index from "@/app/components/XdrSolutions/Index";
import { xdrSolutionsMetadata, xdrSolutionsJsonLd } from "@/app/components/XdrSolutions/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts); the share image follows the banner
export const generateMetadata = xdrSolutionsMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: xdrSolutionsJsonLd() }} />
    <Index />
  </>
);

export default page;
