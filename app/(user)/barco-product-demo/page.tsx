import Index from "@/app/components/BarcoProductDemo/Index";
import { barcoProductDemoMetadata } from "@/app/components/BarcoProductDemo/seo";

// Head tags live in the page's SEO file (BarcoProductDemo/seo.ts).
export const generateMetadata = barcoProductDemoMetadata;

const page = () => <Index />;

export default page;
