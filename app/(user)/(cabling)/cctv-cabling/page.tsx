import CCTVCabling from "@/app/components/Cabling/CCTVCabling";
import {
  cctvCablingFaqJsonLd,
  cctvCablingMetadata,
  cctvCablingServiceJsonLd,
} from "@/app/components/Cabling/CCTVCabling/seo";

export const generateMetadata = cctvCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: cctvCablingFaqJsonLd() }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: cctvCablingServiceJsonLd() }} />
      <CCTVCabling />
    </>
  );
}
