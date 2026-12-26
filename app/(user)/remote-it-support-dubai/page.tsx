import Index from "../../components/RemoteITSupportAmc/Index";
import { remoteItSupportMetadata, remoteItSupportJsonLd } from "../../components/RemoteITSupportAmc/seo";

// Meta, OG/Twitter and schema from the page's own SEO file. Async: the share image is read from the banner file.
export const generateMetadata = remoteItSupportMetadata;

const page = async () => {
  return (
    <>
      {remoteItSupportJsonLd().map((json, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ))}
      <Index />
    </>
  );
};

export default page;
