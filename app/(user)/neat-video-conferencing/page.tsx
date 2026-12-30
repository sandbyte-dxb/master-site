import Index from "@/app/components/NeatVideoConferencing/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { neatVideoConferencingMetadata, neatVideoConferencingJsonLd } from "@/app/components/NeatVideoConferencing/seo";

// Head tags and JSON-LD live in the page's SEO file (NeatVideoConferencing/seo.ts).
export const generateMetadata = neatVideoConferencingMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: neatVideoConferencingJsonLd() }} />
        <PageSchema path="/neat-video-conferencing" />
        <Index />
    </>
);

export default page;
