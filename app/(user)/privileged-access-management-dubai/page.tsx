import Index from "@/app/components/PrivilegedAccessManagement/Index";
import { privilegedAccessManagementMetadata, privilegedAccessManagementJsonLd, privilegedAccessManagementViewport } from "@/app/components/PrivilegedAccessManagement/seo";

// Meta, OG/Twitter and schema are in this page's own SEO file (seo.ts)
export const generateMetadata = privilegedAccessManagementMetadata;
export const viewport = privilegedAccessManagementViewport;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: privilegedAccessManagementJsonLd() }} />
    <Index />
  </>
);

export default page;
