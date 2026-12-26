import WarehouseCabling from "@/app/components/Cabling/WarehouseCabling/Index";
import { warehouseCablingJsonLd, warehouseCablingMetadata } from "@/app/components/Cabling/WarehouseCabling/seo";

export const generateMetadata = warehouseCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: warehouseCablingJsonLd() }} />
      <WarehouseCabling />
    </>
  );
}
