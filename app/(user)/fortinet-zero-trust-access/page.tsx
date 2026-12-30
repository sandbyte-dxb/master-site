import Index from "@/app/components/FortinetZeroTrustAccess/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { fortinetZeroTrustAccessMetadata, fortinetZeroTrustAccessJsonLd } from "@/app/components/FortinetZeroTrustAccess/seo";

// Head tags and JSON-LD live in the page's SEO file (FortinetZeroTrustAccess/seo.ts).
export const generateMetadata = fortinetZeroTrustAccessMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fortinetZeroTrustAccessJsonLd() }} />
        <PageSchema path="/fortinet-zero-trust-access" />
        <Index />
    </>
);

export default page;
