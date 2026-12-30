import RequestPage from "@/app/components/YealinkRequest/RequestPage";
import { quotePage } from "@/app/components/YealinkRequest/data";
import { yealinkQuoteMetadata } from "@/app/components/YealinkRequest/seo/get-a-quote-yealink.seo";

// Head tags live in the page's SEO file (YealinkRequest/seo/get-a-quote-yealink.seo.ts).
<<<<<<< HEAD
export const generateMetadata = yealinkQuoteMetadata;
=======
export const metadata = yealinkQuoteMetadata;
>>>>>>> 229a55cfd7a9a695a13200f29a0cbab364d64fb4

const page = () => <RequestPage data={quotePage} />;

export default page;
