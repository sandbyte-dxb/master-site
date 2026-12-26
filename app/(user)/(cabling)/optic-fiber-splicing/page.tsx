import FiberOpticSplicing from "@/app/components/Cabling/FiberOpticSplicing";
import { fiberSplicingJsonLd, fiberSplicingMetadata } from "@/app/components/Cabling/FiberOpticSplicing/seo";

export const generateMetadata = fiberSplicingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: fiberSplicingJsonLd() }} />
      <FiberOpticSplicing />
    </>
  );
}
