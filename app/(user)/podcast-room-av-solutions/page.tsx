import Index from "@/app/components/PodcastRoomSolutions/Index";
import { podcastRoomJsonLd, podcastRoomMetadata } from "@/app/components/PodcastRoomSolutions/seo";

// Head tags and JSON-LD come from the page's SEO file (app/components/PodcastRoomSolutions/seo.ts).
export const generateMetadata = podcastRoomMetadata;

const page = () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: podcastRoomJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
