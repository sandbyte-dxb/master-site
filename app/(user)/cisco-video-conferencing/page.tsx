import Index from "@/app/components/CiscoVideoConferencing/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { ciscoVideoConferencingMetadata, ciscoVideoConferencingJsonLd } from "@/app/components/CiscoVideoConferencing/seo";

// Head tags and JSON-LD live in the page's SEO file (CiscoVideoConferencing/seo.ts).
export const generateMetadata = ciscoVideoConferencingMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ciscoVideoConferencingJsonLd() }} />
        <PageSchema path="/cisco-video-conferencing" />
        <Index />
    </>
);

export default page;
