import Index from "@/app/components/YamahaAudioPartnerDubai/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yamahaAudioPartnerMetadata, yamahaAudioPartnerJsonLd } from "@/app/components/YamahaAudioPartnerDubai/seo";

// Head tags and JSON-LD live in the page's SEO file (YamahaAudioPartnerDubai/seo.ts).
export const generateMetadata = yamahaAudioPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yamahaAudioPartnerJsonLd() }} />
        <PageSchema path="/yamaha-audio-partner-dubai" />
        <Index />
    </>
);

export default page;
