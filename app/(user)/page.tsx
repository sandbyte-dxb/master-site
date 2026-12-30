import Index from "../components/home/Index";
import { homeJsonLd, homeMetadata } from "../components/home/seo";

export const generateMetadata = homeMetadata;

const page = async () => {
    return (
        <>
            {homeJsonLd().map((json, i) => (
                <script
                    key={i}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: json }}
                />
            ))}
            <Index />
        </>
    );
};

export default page;
