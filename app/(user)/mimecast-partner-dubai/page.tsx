import Index from "@/app/components/SecurityPartners/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { mimecastPartnerDubai as data } from "@/app/components/SecurityPartners/data/mimecast-partner-dubai";
import {
    mimecastPartnerMetadata,
    mimecastPartnerJsonLd,
} from "@/app/components/SecurityPartners/seo/mimecast-partner-dubai.seo";

// Head tags and JSON-LD live in the page's SEO file (SecurityPartners/seo/mimecast-partner-dubai.seo.ts).
export const generateMetadata = mimecastPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: mimecastPartnerJsonLd() }} />
        <PageSchema path="/mimecast-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
