import PolicyPage from "@/app/components/Legal/PolicyPage";
import { data } from "@/app/components/Legal/data/privacy-policy";
import { privacyPolicyJsonLd, privacyPolicyMetadata } from "@/app/components/Legal/seo/privacy-policy.seo";

export const generateMetadata = privacyPolicyMetadata;

const page = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: privacyPolicyJsonLd() }} />
    <PolicyPage data={data} />
  </>
);

export default page;
