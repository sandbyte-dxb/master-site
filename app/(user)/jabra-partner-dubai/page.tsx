import type { Metadata } from "next";
import Index from "@/app/components/AvPartner/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { jabraPartner as data } from "@/app/components/AvPartner/data/jabra-partner-dubai";
import { avPartnerMetadata, avPartnerJsonLd } from "@/app/components/AvPartner/metadata";
import { schemaFilter } from "@/app/components/common/schemaFilter";

export const metadata: Metadata = avPartnerMetadata(data);

const jsonLd = avPartnerJsonLd(data, "Jabra", "Jabra Partner Dubai");

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <PageSchema path="/jabra-partner-dubai" />
        <Index data={data} />
    </>
);

export default page;
