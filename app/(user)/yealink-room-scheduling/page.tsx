import Index from "@/app/components/YealinkRoomScheduling/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yealinkRoomSchedulingMetadata, yealinkRoomSchedulingJsonLd } from "@/app/components/YealinkRoomScheduling/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkRoomScheduling/seo.ts).
<<<<<<< HEAD
export const generateMetadata = yealinkRoomSchedulingMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkRoomSchedulingJsonLd() }} />
    <PageSchema path="/yealink-room-scheduling" />
    <Index />
  </>
=======
export const metadata = yealinkRoomSchedulingMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkRoomSchedulingJsonLd() }} />
        <PageSchema path="/yealink-room-scheduling" />
        <Index />
    </>
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4
);

export default page;
