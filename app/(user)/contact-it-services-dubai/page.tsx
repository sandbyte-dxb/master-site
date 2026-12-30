import Index from "@/app/components/ContactUs/Index";
import { contactMetadata } from "@/app/components/ContactUs/seo";

// Head tags live in the page's SEO file (ContactUs/seo.ts).
export const metadata = contactMetadata;

const page = () => <Index />;

export default page;
