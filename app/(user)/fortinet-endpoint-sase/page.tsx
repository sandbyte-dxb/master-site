import Index from "@/app/components/FortinetEndpointSase/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { fortinetEndpointSaseMetadata, fortinetEndpointSaseJsonLd } from "@/app/components/FortinetEndpointSase/seo";

// Head tags and JSON-LD live in the page's SEO file (FortinetEndpointSase/seo.ts).
export const generateMetadata = fortinetEndpointSaseMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fortinetEndpointSaseJsonLd() }} />
        <PageSchema path="/fortinet-endpoint-sase" />
        <Index />
    </>
);

export default page;
