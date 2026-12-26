import TelephoneCabling from "@/app/components/Cabling/TelephoneCabling";
import { telephoneCablingJsonLd, telephoneCablingMetadata } from "@/app/components/Cabling/TelephoneCabling/seo";

export const generateMetadata = telephoneCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: telephoneCablingJsonLd() }} />
      <TelephoneCabling />
    </>
  );
}
