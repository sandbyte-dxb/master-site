import Index from "@/app/components/SecurityPartners/Index";
import { paloAltoNetworksPartnerDubai as data } from "@/app/components/SecurityPartners/data/palo-alto-networks-partner-dubai";
import {
    paloAltoNetworksPartnerMetadata,
    paloAltoNetworksPartnerJsonLd,
} from "@/app/components/SecurityPartners/seo/palo-alto-networks-partner-dubai.seo";

// Head tags and JSON-LD live in the page's SEO file (SecurityPartners/seo/palo-alto-networks-partner-dubai.seo.ts).
export const generateMetadata = paloAltoNetworksPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: paloAltoNetworksPartnerJsonLd() }} />
        <Index data={data} />
    </>
);

export default page;
