import Index from "@/app/components/YealinkVideoConferencing/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yealinkVideoConferencingMetadata, yealinkVideoConferencingJsonLd } from "@/app/components/YealinkVideoConferencing/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkVideoConferencing/seo.ts).
export const metadata = yealinkVideoConferencingMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkVideoConferencingJsonLd() }} />
        <PageSchema path="/yealink-video-conferencing-systems" />
        <Index />
    </>
);

export default page;
