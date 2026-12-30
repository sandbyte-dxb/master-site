import Index from "@/app/components/SecurityPartners/Index";
import { crowdstrikePartnerDubai as data } from "@/app/components/SecurityPartners/data/crowdstrike-partner-dubai";
import {
    crowdstrikePartnerMetadata,
    crowdstrikePartnerJsonLd,
} from "@/app/components/SecurityPartners/seo/crowdstrike-partner-dubai.seo";

// Head tags and JSON-LD live in the page's SEO file (SecurityPartners/seo/crowdstrike-partner-dubai.seo.ts).
export const generateMetadata = crowdstrikePartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crowdstrikePartnerJsonLd() }} />
        <Index data={data} />
    </>
);

export default page;
