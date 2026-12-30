import Index from "@/app/components/BarcoClickShareConference/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { barcoClickShareConferenceMetadata, barcoClickShareConferenceJsonLd } from "@/app/components/BarcoClickShareConference/seo";

// Head tags and JSON-LD live in the page's SEO file (BarcoClickShareConference/seo.ts).
export const generateMetadata = barcoClickShareConferenceMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: barcoClickShareConferenceJsonLd() }} />
        <PageSchema path="/barco-clickshare-wireless-conferencing-systems" />
        <Index />
    </>
);

export default page;
