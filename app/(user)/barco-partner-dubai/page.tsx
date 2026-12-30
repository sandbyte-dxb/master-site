import Index from "@/app/components/BarcoPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { barcoPartnerMetadata, barcoPartnerJsonLd } from "@/app/components/BarcoPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoPartnerDubai/seo.ts).
export const generateMetadata = barcoPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: barcoPartnerJsonLd() }} />
        <PageSchema path="/barco-partner-dubai" />
        <Index />
    </>
);

export default page;
