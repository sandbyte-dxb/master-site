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
    {/* Dark photo: white text from 768px on a fade in the photo's own navy; phones keep the light layout (as on NeatPartnerDubai) */}
    <BannerMain
      bannerData={bannerData as FeatureItem}
      descstyle="max-w-[60ch]"
      darkMode
      darkModeDesktopOnly
      darkTone="#111e26"
      desktopOverlay
      // Narrower text column from 1024px, so the text stays clear of the man on the screen and the touch panel
      contentWidthLg="55"
      contentWidth3xl="55"
      imageQuality={90}
      mobileImageHeight={340}
      // Tablets (768–1279px): the photo's navy, solid behind the text (which ends at about 64% of the banner at
      // 768–1023px and 54% at 1024–1279px), then clear towards the right; from 1280px no fade (hideOverlayFrom)
      customFade="linear-gradient(90deg, #111e26 0%, #111e26 62%, rgb(17 30 38 / 85%) 68%, rgb(17 30 38 / 45%) 77%, rgb(17 30 38 / 0%) 88%)"
      hideOverlayFrom={1280}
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
        hideMobileFade
        imageQuality={90}
        // Tablets (768–1279px): the wider white fade, so the text stays readable over the photo
        tabletOverlay
        // From 1280px the beige wall's empty left side keeps the text readable without the white fade
        hideOverlayFrom={1280}
      />
    </div>
    <p className="py-2 text-center text-[13px] text-paragraph">{footNote}</p>
  </>
);

export default Index;
