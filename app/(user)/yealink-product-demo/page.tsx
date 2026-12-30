import RequestPage from "@/app/components/YealinkRequest/RequestPage";
import { demoPage } from "@/app/components/YealinkRequest/data";
import { yealinkDemoMetadata } from "@/app/components/YealinkRequest/seo/yealink-product-demo.seo";

// Head tags live in the page's SEO file (YealinkRequest/seo/yealink-product-demo.seo.ts).
<<<<<<< HEAD
export const generateMetadata = yealinkDemoMetadata;
=======
export const metadata = yealinkDemoMetadata;
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4

const page = () => <RequestPage data={demoPage} />;

export default page;
