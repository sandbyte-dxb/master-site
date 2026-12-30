import Index from "@/app/components/CiscoNetworkSwitches/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { ciscoNetworkSwitchesMetadata, ciscoNetworkSwitchesJsonLd } from "@/app/components/CiscoNetworkSwitches/seo";

// Head tags and JSON-LD live in the page's SEO file (CiscoNetworkSwitches/seo.ts).
export const generateMetadata = ciscoNetworkSwitchesMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ciscoNetworkSwitchesJsonLd() }} />
        <PageSchema path="/cisco-network-switches" />
        <Index />
    </>
);

export default page;
