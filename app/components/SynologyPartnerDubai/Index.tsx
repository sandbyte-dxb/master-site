import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the other partner pages
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import OptionCards from "@/app/components/common/Sections/OptionCards";
import ProcedureSteps from "@/app/components/common/Sections/ProcedureSteps";
import FooterCta from "@/app/components/common/Banner/FooterCta";
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
// Range tabs and software cards from the MAXHUB partner page (same design family)
import ProductRange from "@/app/components/MaxhubPartnerDubai/Sections/ProductRange";
import SoftwareGrid from "@/app/components/MaxhubPartnerDubai/Sections/SoftwareGrid";
import SeriesCompare from "./Sections/SeriesCompare";
import TrustStrip from "./Sections/TrustStrip";
import {
  bannerData,
  whySynologyData,
  rangeData,
  compareData,
  softwareData,
  projectsData,
  servicesData,
  procedureData,
  trustData,
  faqHeaderData,
  ctaData,
} from "./data";

// Synology partner page: the range tabs link to every Synology NAS product page (/store/nas/synology/*)
const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData}
      descstyle="max-w-[60ch]"
      // Dark photo: white text on a dark fade from 768px; phones keep the light layout, with no white fade under the photo.
      // Text column 43% from 1280 to 1714px, so the fade can end before most of the rack unit and both small units. Button
      // labels stay on one line; a button that doesn't fit beside the other moves under it (tabletButtonsNoWrap at
      // 768–1279px, the classes below from 1280px)
      darkMode
      darkModeDesktopOnly
      hideMobileFade
      customFade="linear-gradient(90deg, #020709 0%, #020709 max(40%, 440px), rgb(2 7 9 / 0) max(56%, 560px))"
      contentWidthLg="50"
      contentClass="xl:max-[1715px]:!w-[43%] xl:[&_.btntext]:whitespace-nowrap xl:[&_:is(a,button):has(.btntext)]:shrink-0 xl:[&_div:has(>:is(a,button)_.btntext)]:flex-wrap"
      tabletButtonsNoWrap
      imageQuality={90}
      mobileImageHeight={340}
    />
    <OverviewBento data={whySynologyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProductRange data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <SeriesCompare data={compareData} />
    <SoftwareGrid data={softwareData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <OptionCards data={projectsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]">
      <TrustStrip data={trustData} />
    </ProcedureSteps>
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    {/* Common photo CTA, as on /logitech-partner-dubai, text on the photo's empty left side; id="start" stays on its
        wrapper, as on the CTA it replaces */}
    <div id="start">
      <FooterCta
        data={ctaData}
        sectionspace="md:py-82 2xl:py-[100px] 3xl:py-[135px]"
        mobileImageHeight={340}
        stackPoints
        // From 1280px: shorter white fade, so the two NAS units stay clear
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
