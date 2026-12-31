import Index from "@/app/components/AcronisCyberProtectCloud/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { acronisCyberProtectCloudMetadata, acronisCyberProtectCloudJsonLd } from "@/app/components/AcronisCyberProtectCloud/seo";

// Head tags and JSON-LD live in the page's SEO file (AcronisCyberProtectCloud/seo.ts).
export const generateMetadata = acronisCyberProtectCloudMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: acronisCyberProtectCloudJsonLd() }} />
        <PageSchema path="/acronis-cyber-protect-cloud" />
        <Index />
    </>
);

export default page;
