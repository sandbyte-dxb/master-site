import PolicyPage from "@/app/components/Legal/PolicyPage";
import { data } from "@/app/components/Legal/data/terms-of-use";
import { termsOfUseJsonLd, termsOfUseMetadata } from "@/app/components/Legal/seo/terms-of-use.seo";

export const generateMetadata = termsOfUseMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: termsOfUseJsonLd() }} />
    <PolicyPage data={data} />
  </>
);

export default page;
