import Index from "@/app/components/HomeCinemaSolutions/Index";
import { homeCinemaMetadata, homeCinemaJsonLd } from "@/app/components/HomeCinemaSolutions/seo";

// Head tags and JSON-LD live in the page's SEO file (HomeCinemaSolutions/seo.ts).
export const generateMetadata = homeCinemaMetadata;

const page = () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeCinemaJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
