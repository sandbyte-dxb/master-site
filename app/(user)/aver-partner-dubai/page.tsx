import Index from "@/app/components/AvPartner/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { averPartner as data } from "@/app/components/AvPartner/data/aver-partner-dubai";
import { averPartnerMetadata, averPartnerJsonLd } from "@/app/components/AvPartner/seo/aver-partner-dubai.seo";

// Head tags and JSON-LD live in the page's SEO file (AvPartner/seo/aver-partner-dubai.seo.ts).
export const generateMetadata = averPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: averPartnerJsonLd() }} />
        <PageSchema path="/aver-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
