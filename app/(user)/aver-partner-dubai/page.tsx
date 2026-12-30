import type { Metadata } from "next";
import Index from "@/app/components/AvPartner/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { averPartner as data } from "@/app/components/AvPartner/data/aver-partner-dubai";
import { avPartnerMetadata, avPartnerJsonLd } from "@/app/components/AvPartner/metadata";
import { schemaFilter } from "@/app/components/common/schemaFilter";

export const metadata: Metadata = avPartnerMetadata(data);

const jsonLd = avPartnerJsonLd(data, "AVer", "AVer Partner Dubai");

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <PageSchema path="/aver-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
