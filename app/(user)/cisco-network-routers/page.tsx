import Index from "@/app/components/CiscoNetworkRouters/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { ciscoNetworkRoutersMetadata, ciscoNetworkRoutersJsonLd } from "@/app/components/CiscoNetworkRouters/seo";

// Head tags and JSON-LD live in the page's SEO file (CiscoNetworkRouters/seo.ts).
export const generateMetadata = ciscoNetworkRoutersMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ciscoNetworkRoutersJsonLd() }} />
        <PageSchema path="/cisco-network-routers" />
        <Index />
    </>
);

export default page;
