import OfficeCabling from "@/app/components/Cabling/OfficeCabling";
import { officeCablingJsonLd, officeCablingMetadata } from "@/app/components/Cabling/OfficeCabling/seo";

export const generateMetadata = officeCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: officeCablingJsonLd() }} />
      <OfficeCabling /> 
    </>
  );
}
