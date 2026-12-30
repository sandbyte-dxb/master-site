import Index from "@/app/components/LogitechMeetingRoomDevices/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { logitechPartnerMetadata, logitechPartnerJsonLd } from "@/app/components/LogitechMeetingRoomDevices/seo";

// Head tags and JSON-LD live in the page's SEO file (LogitechMeetingRoomDevices/seo.ts).
export const generateMetadata = logitechPartnerMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: logitechPartnerJsonLd() }} />
        <PageSchema path="/logitech-partner-dubai" />
        <Index />
    </>
);

export default page;
