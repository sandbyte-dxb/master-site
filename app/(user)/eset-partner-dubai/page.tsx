import Index from "@/app/components/SecurityPartners/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { esetPartnerDubai as data } from "@/app/components/SecurityPartners/data/eset-partner-dubai";
import { esetPartnerMetadata, esetPartnerJsonLd } from "@/app/components/SecurityPartners/seo/eset-partner-dubai.seo";

// Head tags and JSON-LD live in the page's SEO file (SecurityPartners/seo/eset-partner-dubai.seo.ts).
export const generateMetadata = esetPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: esetPartnerJsonLd() }} />
        <PageSchema path="/eset-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
