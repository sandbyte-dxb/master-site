import Index from "@/app/components/SecurityPartners/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { veeamPartnerDubai as data } from "@/app/components/SecurityPartners/data/veeam-partner-dubai";
import {
    veeamPartnerMetadata,
    veeamPartnerJsonLd,
} from "@/app/components/SecurityPartners/seo/veeam-partner-dubai.seo";

// Head tags and JSON-LD live in the page's SEO file (SecurityPartners/seo/veeam-partner-dubai.seo.ts).
export const generateMetadata = veeamPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: veeamPartnerJsonLd() }} />
        <PageSchema path="/veeam-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
