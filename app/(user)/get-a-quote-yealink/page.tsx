import RequestPage from "@/app/components/YealinkRequest/RequestPage";
import { quotePage } from "@/app/components/YealinkRequest/data";
import { yealinkQuoteMetadata } from "@/app/components/YealinkRequest/seo/get-a-quote-yealink.seo";

// Head tags live in the page's SEO file (YealinkRequest/seo/get-a-quote-yealink.seo.ts).
export const generateMetadata = yealinkQuoteMetadata;

const page = () => {
    return <RequestPage data={quotePage} />;
};

export default page;
