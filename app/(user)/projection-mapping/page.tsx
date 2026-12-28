import Index from "@/app/components/ProjectionMapping/Index";
import { projectionMappingJsonLd, projectionMappingMetadata } from "@/app/components/ProjectionMapping/seo";

// Head tags and JSON-LD come from the page's SEO file (app/components/ProjectionMapping/seo.ts).
export const generateMetadata = projectionMappingMetadata;

const page = () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: projectionMappingJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
