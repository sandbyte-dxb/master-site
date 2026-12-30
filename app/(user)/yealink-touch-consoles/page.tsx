import Index from "@/app/components/YealinkTouchConsoles/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { yealinkTouchConsolesMetadata, yealinkTouchConsolesJsonLd } from "@/app/components/YealinkTouchConsoles/seo";

// Head tags and JSON-LD live in the page's SEO file (YealinkTouchConsoles/seo.ts).
export const metadata = yealinkTouchConsolesMetadata;

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: yealinkTouchConsolesJsonLd() }} />
        <PageSchema path="/yealink-touch-consoles" />
        <Index />
    </>
);

export default page;
