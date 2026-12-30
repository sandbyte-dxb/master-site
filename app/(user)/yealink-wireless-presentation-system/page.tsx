import Index from "@/app/components/YealinkWirelessPresentation/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yealinkWirelessPresentationMetadata, yealinkWirelessPresentationJsonLd } from "@/app/components/YealinkWirelessPresentation/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkWirelessPresentation/seo.ts).
export const metadata = yealinkWirelessPresentationMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkWirelessPresentationJsonLd() }} />
        <PageSchema path="/yealink-wireless-presentation-system" />
        <Index />
    </>
);

export default page;
