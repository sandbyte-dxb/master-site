import Index from "@/app/components/BarcoPartnerDubai/Index";
import { barcoPartnerMetadata, barcoPartnerJsonLd } from "@/app/components/BarcoPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoPartnerDubai/seo.ts).
export const generateMetadata = barcoPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: barcoPartnerJsonLd() }} />
        <Index />
    </>
);

export default page;
