import Index from "@/app/components/SecurityPartners/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { securityMetadata, securityJsonLd } from "@/app/components/SecurityPartners/metadata";
import { safeticaDlpSolutions as data } from "@/app/components/SecurityPartners/data/safetica-dlp-solutions";
import { schemaFilter } from "@/app/components/common/schemaFilter";

export const metadata = securityMetadata(data);

const jsonLd = securityJsonLd(data);

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, schemaFilter).replace(/</g, "\\u003c") }} />
        <PageSchema path="/safetica-dlp-solutions" />
        <Index data={data} />
    </>
);

export default page;
