import Index from "@/app/components/AvPartner/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { jabraPartner as data } from "@/app/components/AvPartner/data/jabra-partner-dubai";
import { jabraPartnerMetadata, jabraPartnerJsonLd } from "@/app/components/AvPartner/seo/jabra-partner-dubai.seo";

// Head tags and JSON-LD live in the page's SEO file (AvPartner/seo/jabra-partner-dubai.seo.ts).
export const generateMetadata = jabraPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jabraPartnerJsonLd() }} />
        <PageSchema path="/jabra-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
