import Index from "@/app/components/SecurityPartners/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { sentinelonePartnerDubai as data } from "@/app/components/SecurityPartners/data/sentinelone-partner-dubai";
import {
    sentinelonePartnerMetadata,
    sentinelonePartnerJsonLd,
} from "@/app/components/SecurityPartners/seo/sentinelone-partner-dubai.seo";

// Head tags and JSON-LD live in the page's SEO file (SecurityPartners/seo/sentinelone-partner-dubai.seo.ts).
export const generateMetadata = sentinelonePartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sentinelonePartnerJsonLd() }} />
        <PageSchema path="/sentinelone-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
