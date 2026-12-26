import DataCenterCabling from "@/app/components/Cabling/DataCenterCabling";
import { dataCenterCablingJsonLd, dataCenterCablingMetadata } from "@/app/components/Cabling/DataCenterCabling/seo";

export const generateMetadata = dataCenterCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: dataCenterCablingJsonLd() }} />
      <DataCenterCabling />
    </>
  );
}
