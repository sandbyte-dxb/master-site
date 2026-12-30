import Index from "@/app/components/YealinkRoomScheduling/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yealinkRoomSchedulingMetadata, yealinkRoomSchedulingJsonLd } from "@/app/components/YealinkRoomScheduling/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkRoomScheduling/seo.ts).
export const metadata = yealinkRoomSchedulingMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkRoomSchedulingJsonLd() }} />
        <PageSchema path="/yealink-room-scheduling" />
        <Index />
    </>
);

export default page;
