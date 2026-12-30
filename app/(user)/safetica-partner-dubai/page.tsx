import Index from "@/app/components/SecurityPartners/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { safeticaPartnerDubai as data } from "@/app/components/SecurityPartners/data/safetica-partner-dubai";
import {
    safeticaPartnerMetadata,
    safeticaPartnerJsonLd,
} from "@/app/components/SecurityPartners/seo/safetica-partner-dubai.seo";

// Head tags and JSON-LD live in the page's SEO file (SecurityPartners/seo/safetica-partner-dubai.seo.ts).
export const generateMetadata = safeticaPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeticaPartnerJsonLd() }} />
        <PageSchema path="/safetica-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
