import Index from "@/app/components/YealinkVideoConferencing/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yealinkVideoConferencingMetadata, yealinkVideoConferencingJsonLd } from "@/app/components/YealinkVideoConferencing/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkVideoConferencing/seo.ts).
<<<<<<< HEAD
export const generateMetadata = yealinkVideoConferencingMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkVideoConferencingJsonLd() }} />
    <PageSchema path="/yealink-video-conferencing-systems" />
    <Index />
  </>
=======
export const metadata = yealinkVideoConferencingMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkVideoConferencingJsonLd() }} />
        <PageSchema path="/yealink-video-conferencing-systems" />
        <Index />
    </>
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4
);

export default page;
