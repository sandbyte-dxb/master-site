import WifiCabling from "@/app/components/Cabling/WifiCabling";
import { wifiCablingJsonLd, wifiCablingMetadata } from "@/app/components/Cabling/WifiCabling/seo";

export const generateMetadata = wifiCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: wifiCablingJsonLd() }} />
      <WifiCabling />
    </>
  );
}
