import Index from "../../components/IptvHospitality/Index";
import { hospitalityIptvMetadata, hospitalityIptvJsonLd } from "@/app/components/IptvHospitality/seo";

// Meta, OG/Twitter and schema from the page's own SEO file. Async: the share image is read from the banner file.
export const generateMetadata = hospitalityIptvMetadata;

const page = async () => {
  return (
    <>
      {/* FAQPage (built from the visible FAQ) and Service (offers read from the visible cards) */}
      {hospitalityIptvJsonLd().map((json, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ))}
      <Index />
    </>
  );
};

export default page;
