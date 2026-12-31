import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the other partner pages
import OverviewBento, { type BentoData } from "@/app/components/common/Sections/OverviewBento";
import ServicesGrid, { type ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import OptionCards, { type OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import ProcedureSteps, { type ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import WhyPartner, { type WhyPartnerDataType } from "@/app/components/common/Sections/WhyPartner";
import RangeTabs, { type RangeTabsData } from "./Sections/RangeTabs";
import AmcBand from "./Sections/AmcBand";
import FooterCta, { type FeatureItem as FooterCtaData } from "@/app/components/common/Banner/FooterCta";
import {
  bannerData,
  overviewData,
  rangeData,
  integrationsData,
  upgradeData,
  servicesData,
  procedureData,
  amcData,
  whyData,
  faqHeaderData,
  ctaData, 
} from "./data";

// CTA fade (FooterCta customFade), two cream layers:
// 1. Drawn in the photo's own pixels (yeastar-partner-cta.jpg, 1856×757) and scaled and placed like the photo (cover,
//    right-aligned), so it lines up at every screen width and height: cream up to x=1482, just past the end of the
//    Yeastar logo, then clear by x=1558, where the woman's hair starts. A % gradient can't hold both at once: the photo
//    zooms with the section height, so the logo and the woman shift against any % stop.
// 2. Behind the text column (solid to 580px, clear by 640px), for tall tablet screens (768px portrait), where the photo
//    zooms so far that the woman sits under the text; elsewhere she is right of it, so it changes nothing.
const CTA_FADE_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">' +
  '<svg viewBox="0 0 1856 757" preserveAspectRatio="xMaxYMid slice" width="100%" height="100%">' +
  '<linearGradient id="f" gradientUnits="userSpaceOnUse" x1="1482" x2="1558">' +
  '<stop offset="0" stop-color="#f5eae4"/><stop offset="1" stop-color="#f5eae4" stop-opacity="0"/>' +
  "</linearGradient>" +
  '<rect width="1856" height="757" fill="url(#f)"/>' +
  "</svg></svg>";
const CTA_FADE = `url("data:image/svg+xml,${encodeURIComponent(CTA_FADE_SVG)}"), linear-gradient(90deg, #f5eae4 0, #f5eae4 580px, rgb(245 234 228 / 0) 640px)`;

// Yeastar partner page: links to every Yeastar PBX, module, gateway and Linkus product page
const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData as FeatureItem}
      descstyle="max-w-[60ch]"
      // Medium white side fade on tablets, as on /palo-alto-networks-partner-dubai (the logo shows softly behind the
      // text there); from 1280px no fade, so the logo and the icons above it show in full. Text column 43% from 1280 to
      // 1714px, so it stays clear of the logo. Button labels stay on one line; a button that doesn't fit beside the
      // other moves under it (tabletButtonsNoWrap at 768–1279px, the classes below from 1280px)
      sideFadeVariant="medium"
      hideOverlayFrom={1280}
      contentWidthLg="50"
      contentClass="xl:max-[1715px]:!w-[43%] xl:[&_.btntext]:whitespace-nowrap xl:[&_:is(a,button):has(.btntext)]:shrink-0 xl:[&_div:has(>:is(a,button)_.btntext)]:flex-wrap"
      tabletButtonsNoWrap
      imageQuality={90}
      mobileImageHeight={340}
    />
    <OverviewBento data={overviewData as BentoData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <RangeTabs data={rangeData as RangeTabsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={integrationsData as ServicesDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <OptionCards data={upgradeData as OptionCardsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData as ServicesDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData as ProcedureDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]">
      <AmcBand data={amcData} />
    </ProcedureSteps>
    <WhyPartner data={whyData as WhyPartnerDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    {/* Common photo CTA in place of the navy contact band (ContactCta stays for the Yeastar product pages); id="start"
        stays on its wrapper, as on the CTA it replaces */}
    <div id="start">
      <FooterCta
        data={ctaData as FooterCtaData}
        descclass="max-w-[52ch]"
        sectionspace="md:py-82 2xl:py-[100px] 3xl:py-[135px]"
        mobileImageHeight={340}
        stackPoints
        // From 768px: a cream fade over the left of the photo (CTA_FADE above), so the Yeastar logo stays hidden behind
        // the text below 1715px; from 1715px no fade, so the full logo, the laptop and the woman show
        customFade={CTA_FADE}
        hideOverlayFrom={1715}
        hideMobileFade
        imageQuality={90}
      />
    </div>
  </>
);

export default Index;
