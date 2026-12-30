import Index from "@/app/components/HpPolyVideoConferencing/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { hpPolyVideoConferencingMetadata, hpPolyVideoConferencingJsonLd } from "@/app/components/HpPolyVideoConferencing/seo";

// Head tags and JSON-LD live in the page's SEO file (HpPolyVideoConferencing/seo.ts).
export const generateMetadata = hpPolyVideoConferencingMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: hpPolyVideoConferencingJsonLd() }} />
        <PageSchema path="/hp-poly-video-conferencing" />
        <Index />
    </>
);

export default page;
