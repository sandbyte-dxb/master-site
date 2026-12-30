import Index from "@/app/components/AcronisDlp/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { acronisDlpMetadata, acronisDlpJsonLd } from "@/app/components/AcronisDlp/seo";

// Head tags and JSON-LD live in the page's SEO file (AcronisDlp/seo.ts).
export const generateMetadata = acronisDlpMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: acronisDlpJsonLd() }} />
        <PageSchema path="/acronis-dlp" />
        <Index />
    </>
);

export default page;
