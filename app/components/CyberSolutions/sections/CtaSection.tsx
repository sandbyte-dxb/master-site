import FooterCta from "@/app/components/common/Banner/FooterCta";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

// lightOverlay: optional (default off), a shorter white fade on desktop that keeps the right side of the photo clear;
// tablets get a narrower text block, so it stays off the subject
// mobileImageHeight / mobileImagePosition: optional, phones only: a fixed photo height in px and which part of the photo the crop keeps
export default function CtaSection({ s, w = "max-w-[52ch]", lightOverlay = false, mobileImageHeight, mobileImagePosition }: { s: SectionOf<"cta">; w?: string; lightOverlay?: boolean; mobileImageHeight?: number; mobileImagePosition?: string }) {
  return (
    <Anchor id={s.id}>
      <FooterCta
        data={{
          backgroundImage: s.image || "/assets/images/cybersecurity/cta.jpeg",
          mobbanner: s.mobImage || s.image || "/assets/images/cybersecurity/mobcta.jpg",
          ...(s.imageAlt && { backgroundImageAlt: s.imageAlt }), // optional; pages without it keep the CSS background and alt=""
          tag: s.tag,
          heading: s.heading,
          highlightLast: s.highlightLast,
          description: s.text,
          points: s.checks,
          cta: s.button.text,
          ctaHref: s.button.href,
          ctaHideUrl: s.button.hideUrl,
        }}
        descclass={lightOverlay ? "max-w-[60ch] md:max-xl:max-w-[38ch]" : "max-w-[60ch]"}
        lightOverlay={lightOverlay}
        mobileImageHeight={mobileImageHeight}
        mobileImagePosition={mobileImagePosition}
        sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135px]"
      />
    </Anchor>
  );
}
