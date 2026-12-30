import type { Metadata } from "next";
import Index from "@/app/components/AvPartner/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { extronPartner as data } from "@/app/components/AvPartner/data/extron-partner-dubai";
import { avPartnerMetadata, avPartnerJsonLd } from "@/app/components/AvPartner/metadata";
import { schemaFilter } from "@/app/components/common/schemaFilter";

export const metadata: Metadata = avPartnerMetadata(data);

const jsonLd = avPartnerJsonLd(data, "Extron", "Extron Partner Dubai");

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <PageSchema path="/extron-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
