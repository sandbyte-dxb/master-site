import RequestPage from "@/app/components/YealinkRequest/RequestPage";
import { demoPage } from "@/app/components/YealinkRequest/data";
import { yealinkDemoMetadata } from "@/app/components/YealinkRequest/seo/yealink-product-demo.seo";

// Head tags live in the page's SEO file (YealinkRequest/seo/yealink-product-demo.seo.ts).
export const generateMetadata = yealinkDemoMetadata;

const page = () => {
    return <RequestPage data={demoPage} />;
};

export default page;
