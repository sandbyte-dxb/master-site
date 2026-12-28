import Index from "@/app/components/VideoWallSolutions/Index";
import { videoWallJsonLd, videoWallMetadata } from "@/app/components/VideoWallSolutions/seo";

// Head tags and JSON-LD come from the page's SEO file (app/components/VideoWallSolutions/seo.ts).
export const generateMetadata = videoWallMetadata;

const page = () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: videoWallJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
