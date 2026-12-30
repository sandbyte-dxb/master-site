import Index from "@/app/components/AvPartner/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { extronPartner as data } from "@/app/components/AvPartner/data/extron-partner-dubai";
import { extronPartnerMetadata, extronPartnerJsonLd } from "@/app/components/AvPartner/seo/extron-partner-dubai.seo";

// Head tags and JSON-LD live in the page's SEO file (AvPartner/seo/extron-partner-dubai.seo.ts).
export const generateMetadata = extronPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: extronPartnerJsonLd() }} />
        <PageSchema path="/extron-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
