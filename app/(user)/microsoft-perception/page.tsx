import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { page as data } from "@/app/components/MicrosoftPage/data/microsoft-perception";
import {
  microsoftPerceptionMetadata,
  microsoftPerceptionJsonLd,
} from "@/app/components/MicrosoftPage/seo/microsoft-perception.seo";

// Async: the share image is read from the banner file (bannerShareImage)
export const generateMetadata = microsoftPerceptionMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: microsoftPerceptionJsonLd() }} />
      <MicrosoftPage data={data} />
    </>
  );
}
