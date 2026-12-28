import Index from "@/app/components/RoomAcousticsSoundMasking/Index";
import { roomAcousticsMetadata, roomAcousticsJsonLd } from "@/app/components/RoomAcousticsSoundMasking/seo";

// Meta, OG/Twitter and schema from the page's own SEO file. Async: the share image is read from the banner file.
export const generateMetadata = roomAcousticsMetadata;

const page = () => {
  return (
    <>
      {/* FAQPage (built from the visible FAQ) and Service (offers read from the visible cards) */}
      {roomAcousticsJsonLd().map((json, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ))}
      <Index />
    </>
  );
};

export default page;
