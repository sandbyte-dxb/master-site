import VillaCabling from "@/app/components/Cabling/VillaCabling";
import { villaCablingJsonLd, villaCablingMetadata } from "@/app/components/Cabling/VillaCabling/seo";

export const generateMetadata = villaCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: villaCablingJsonLd() }} />
      <VillaCabling />
    </>
  );
}
