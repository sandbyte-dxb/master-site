import BannerMain, { type FeatureItem } from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the Barco and Biamp partner pages
import OverviewBento, { type BentoData } from "@/app/components/common/Sections/OverviewBento";
import ServicesGrid, { type ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import ProcedureSteps, { type ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import WhyMetrics, { type WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import FooterCta, { type FeatureItem as FooterCtaData } from "@/app/components/common/Banner/FooterCta";
import CategoryGroups, { type CategoryGroupsData } from "@/app/components/common/Sections/CategoryGroups";
import {
  bannerData,
  overviewData,
  rangeData,
  servicesData,
  traitsData,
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
      // Narrower text column from 1024px, so the heading and description stay clear of the speakers
      contentWidthLg="50"
      contentWidth3xl="50"
      // From 1280px (tablets use bannerData.tabletImage): white behind the text, clear right after it
      // (% of the banner width), set per screen width; none from 1850px, where the text no longer touches the speakers
      overlayFade={[
        { solid: 48, end: 54 },
        { from: 1440, solid: 50, end: 56 },
      ]}
      hideOverlayFrom={1850}
      imageQuality={90}
      mobileImageHeight={340}
      // Phones: the whole lineup inside the 340px height, on the photo's own white, with no fade over the speakers
      mobileImageFitBg="#fdfdfd"
      hideMobileFade
    />
    <OverviewBento data={overviewData as BentoData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CategoryGroups data={rangeData as CategoryGroupsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={servicesData as ServicesDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={traitsData as ServicesDataType} columns={3} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData as ProcedureDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyData as WhyDataType} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    {/* Common photo CTA, as on /aver-partner-dubai; id="start" stays on its wrapper, as on the CTA it replaces */}
    <div id="start">
      <FooterCta
        data={ctaData as FooterCtaData}
        sectionspace="md:py-82 2xl:py-[100px] 3xl:py-[135px]"
        mobileImageHeight={340}
        stackPoints
        lightOverlay
        hideMobileFade
        imageQuality={90}
        // Tablets: the speakers fitted in a box that starts 24px past the text (it ends 515px into the section on
        // 768–1023px and 539px on 1024–1279px at any height), so they never run under it
        tabletImageBox="md:left-[540px] lg:left-[564px]"
      />
    </div>
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;
