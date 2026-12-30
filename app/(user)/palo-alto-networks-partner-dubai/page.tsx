import Index from "@/app/components/SecurityPartners/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { securityMetadata, securityJsonLd } from "@/app/components/SecurityPartners/metadata";
import { paloAltoNetworksPartnerDubai as data } from "@/app/components/SecurityPartners/data/palo-alto-networks-partner-dubai";
import { schemaFilter } from "@/app/components/common/schemaFilter";

export const metadata = securityMetadata(data);

const jsonLd = securityJsonLd(data);

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <PageSchema path="/palo-alto-networks-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
