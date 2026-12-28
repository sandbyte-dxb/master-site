import AudioVideoCabling from "@/app/components/Cabling/AudioVideoCabling";
import {
  audioVideoCablingFaqJsonLd,
  audioVideoCablingMetadata,
  audioVideoCablingServiceJsonLd,
} from "@/app/components/Cabling/AudioVideoCabling/seo";

export const generateMetadata = audioVideoCablingMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: audioVideoCablingFaqJsonLd() }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: audioVideoCablingServiceJsonLd() }} />
      <AudioVideoCabling />
    </>
  );
}
