import Index from "@/app/components/CiscoWirelessAccessPoints/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { ciscoWirelessAccessPointsMetadata, ciscoWirelessAccessPointsJsonLd } from "@/app/components/CiscoWirelessAccessPoints/seo";

// Head tags and JSON-LD live in the page's SEO file (CiscoWirelessAccessPoints/seo.ts).
export const generateMetadata = ciscoWirelessAccessPointsMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ciscoWirelessAccessPointsJsonLd() }} />
        <PageSchema path="/cisco-wireless-access-points" />
        <Index />
    </>
);

export default page;
