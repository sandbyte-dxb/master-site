import Index from "@/app/components/RoomBookingScheduling/Index";
import { roomBookingJsonLd, roomBookingMetadata } from "@/app/components/RoomBookingScheduling/seo";

// Head tags and JSON-LD come from the page's SEO file (app/components/RoomBookingScheduling/seo.ts).
export const generateMetadata = roomBookingMetadata;

const page = () => {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: roomBookingJsonLd() }} />
      <Index />
    </>
  );
};

export default page;
