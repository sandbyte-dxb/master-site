import Index from "@/app/components/BoseProfessionalPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import {
    boseProfessionalPartnerMetadata,
    boseProfessionalPartnerJsonLd,
} from "@/app/components/BoseProfessionalPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (BoseProfessionalPartnerDubai/seo.ts).
export const generateMetadata = boseProfessionalPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: boseProfessionalPartnerJsonLd() }} />
        <PageSchema path="/bose-professional-partner-dubai" />
        <Index />
    </>
);

export default page;
