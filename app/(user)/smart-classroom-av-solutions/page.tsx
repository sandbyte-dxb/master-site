import Index from "@/app/components/SmartClassroomSolutions/Index";
import { smartClassroomJsonLd, smartClassroomMetadata } from "@/app/components/SmartClassroomSolutions/seo";

// Head tags and JSON-LD come from the page's SEO file (app/components/SmartClassroomSolutions/seo.ts).
export const generateMetadata = smartClassroomMetadata;

const page = () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: smartClassroomJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
