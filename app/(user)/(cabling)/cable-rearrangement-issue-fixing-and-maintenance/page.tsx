import CableRearrangement from "@/app/components/Cabling/CableRearrangement";
import {
  cableRearrangementJsonLd,
  cableRearrangementMetadata,
} from "@/app/components/Cabling/CableRearrangement/seo";

export const generateMetadata = cableRearrangementMetadata;

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: cableRearrangementJsonLd() }}
      />
      <CableRearrangement />
    </>
  );
}
