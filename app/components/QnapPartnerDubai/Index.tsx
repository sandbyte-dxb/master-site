import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the other partner pages
import FamilyGroups from "@/app/components/common/Sections/FamilyGroups";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import FooterCta from "@/app/components/common/Banner/FooterCta";
// QNAP page sections
import WhyCards from "./Sections/WhyCards";
import ServiceSteps from "./Sections/ServiceSteps";
import FeatureChecklist from "./Sections/FeatureChecklist";
import {
  bannerData,
  whyQnapData,
  rangeData,
  servicesData,
  featuresData,
  whyGsitData,
  faqHeaderData,
  ctaData,
} from "./data";

// QNAP partner page. The hero's "Explore QNAP range" scrolls to #range (FamilyGroups).
const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData}
      descstyle="max-w-[60ch]"
      desktopOverlay
      // Light photo: dark text on a white fade (solid/end in % of the banner). It ends before the QNAP name, the display
      // and the small device; the left part of the large NAS may sit under it. Text column 43% from 1280px (at the
      // default 57% from 1715px the description runs onto the NAS). Button labels stay on one line; a button that
      // doesn't fit beside the other moves under it (tabletButtonsNoWrap at 768–1279px, the classes below from 1280px)
      overlayFade={[
        { solid: 62, end: 80 },
        { from: 1024, solid: 48, end: 60 },
        { from: 1280, solid: 42, end: 54 },
        { from: 1440, solid: 42, end: 52 },
        { from: 1715, solid: 42, end: 54 },
      ]}
      contentWidthLg="50"
      contentClass="xl:!w-[43%] xl:[&_.btntext]:whitespace-nowrap xl:[&_:is(a,button):has(.btntext)]:shrink-0 xl:[&_div:has(>:is(a,button)_.btntext)]:flex-wrap"
      tabletButtonsNoWrap
      imageQuality={90}
      mobileImageHeight={340}
    />
    <WhyCards data={whyQnapData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FamilyGroups data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServiceSteps data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureChecklist data={featuresData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={whyGsitData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    {/* Common photo CTA, as on /logitech-partner-dubai, text on the photo's empty left side; id="start" stays on its
        wrapper, as on the CTA it replaces */}
    <div id="start">
      <FooterCta
        data={ctaData}
        sectionspace="md:py-82 2xl:py-[100px] 3xl:py-[135px]"
        mobileImageHeight={340}
        stackPoints
        // From 1280px: shorter white fade, so the two units stay clear
        lightOverlay
        // Tablets (768–1279px): the wider white fade, so the text stays readable over the photo
        tabletOverlay
        hideMobileFade
        imageQuality={90}
      />
    </div>
  </>
);

export default Index;
