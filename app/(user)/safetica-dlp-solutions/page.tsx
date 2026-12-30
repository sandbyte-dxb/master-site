import Index from "@/app/components/SecurityPartners/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { safeticaDlpSolutions as data } from "@/app/components/SecurityPartners/data/safetica-dlp-solutions";
import { safeticaDlpMetadata, safeticaDlpJsonLd } from "@/app/components/SecurityPartners/seo/safetica-dlp-solutions.seo";

// Head tags and JSON-LD live in the page's SEO file (SecurityPartners/seo/safetica-dlp-solutions.seo.ts).
export const generateMetadata = safeticaDlpMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeticaDlpJsonLd() }} />
        <PageSchema path="/safetica-dlp-solutions" />
        <Index data={data} />
    </>
);

export default page;
