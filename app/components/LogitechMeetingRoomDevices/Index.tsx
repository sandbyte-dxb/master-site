import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the Barco and Yealink partner pages
import OverviewBento, { type BentoData } from "@/app/components/common/Sections/OverviewBento";
import ServicesGrid, { type ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import ProcedureSteps, { type ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import FooterCta, { type FeatureItem as FooterCtaData } from "@/app/components/common/Banner/FooterCta";
import WhyPartner, { type WhyPartnerDataType } from "@/app/components/common/Sections/WhyPartner";
import RangeTabs, { type RangeTabsData } from "./Sections/RangeTabs";
import FeatureOutcomes, { type FeatureOutcomesData } from "./Sections/FeatureOutcomes";
import {
  bannerData,
  overviewData,
  rangeData,
  featuresData,
  servicesData,
  procedureData,
  whyData,
  faqHeaderData,
  ctaData,
  footNote,
} from "./data";

const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData as FeatureItem}
      descstyle="max-w-[60ch]"
      desktopOverlay
      // Light photo: dark text on a white fade (solid/end in % of the banner). From 1280px it ends before the
      // video bar and most of the wall display
      overlayFade={[
        { solid: 64, end: 92 },
        { from: 1024, solid: 50, end: 68 },
        { from: 1280, solid: 48, end: 62 },
        { from: 1715, solid: 36, end: 54 },
      ]}
      contentWidthLg="50"
      imageQuality={90}
      mobileImageHeight={340}
    />
    <OverviewBento data={overviewData as BentoData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <RangeTabs data={rangeData as RangeTabsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureOutcomes data={featuresData as FeatureOutcomesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData as ServicesDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData as ProcedureDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyPartner data={whyData as WhyPartnerDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    {/* Common photo CTA, as on /extron-partner-dubai, text on the photo's empty left side; id="start" stays on its
        wrapper, as on the CTA it replaces */}
    <div id="start">
      <FooterCta
        data={ctaData as FooterCtaData}
        sectionspace="md:py-82 2xl:py-[100px] 3xl:py-[135px]"
        mobileImageHeight={340}
        stackPoints
        // From 1280px: shorter white fade, so the displays, video bar and table stay clear
        lightOverlay
        // Tablets (768–1279px): the wider white fade, so the text stays readable over the photo
        tabletOverlay
        hideMobileFade
        imageQuality={90}
      />
    </div>
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;
