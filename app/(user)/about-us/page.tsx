import Index from "../../components/AboutUs/Index";
import { aboutUsJsonLd, aboutUsMetadata } from "../../components/AboutUs/seo";

export const generateMetadata = aboutUsMetadata;

const page = async () => {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: aboutUsJsonLd() }} />
            <Index />
        </>
    );
};

export default page;
