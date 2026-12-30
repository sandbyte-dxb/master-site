import Index from "@/app/components/AbsenPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { absenPartnerMetadata, absenPartnerJsonLd } from "@/app/components/AbsenPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (AbsenPartnerDubai/seo.ts).
export const generateMetadata = absenPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: absenPartnerJsonLd() }} />
        <PageSchema path="/absen-partner-dubai" />
        <Index />
    </>
);

export default page;
