import Index from "@/app/components/YealinkHeadsets/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yealinkHeadsetsMetadata, yealinkHeadsetsJsonLd } from "@/app/components/YealinkHeadsets/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkHeadsets/seo.ts).
<<<<<<< HEAD
export const generateMetadata = yealinkHeadsetsMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkHeadsetsJsonLd() }} />
    <PageSchema path="/yealink-headsets-and-speakerphones" />
    <Index />
  </>
=======
export const metadata = yealinkHeadsetsMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkHeadsetsJsonLd() }} />
        <PageSchema path="/yealink-headsets-and-speakerphones" />
        <Index />
    </>
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4
);

export default page;
