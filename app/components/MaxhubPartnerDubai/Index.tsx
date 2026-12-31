import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Sections shared with the Barco, Biamp and Fortinet partner pages
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import ProcedureSteps from "@/app/components/common/Sections/ProcedureSteps";
import FooterCta from "@/app/components/common/Banner/FooterCta";
// Icon card grid shared with the product pages
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import ProductRange from "./Sections/ProductRange";
import SoftwareGrid from "./Sections/SoftwareGrid";
import KpiTrust from "./Sections/KpiTrust";
import {
  bannerData,
  whyMaxhubData,
  rangeData,
  softwareData,
  platformsData,
  servicesData,
  procedureData,
  whyData,
  faqHeaderData,
  ctaData,
} from "./data";

// MAXHUB partner page: the product range tabs link to every MAXHUB product page
const Index = () => (
  <>
    <BannerMain
      bannerData={bannerData}
      descstyle="max-w-[48ch]"
      desktopOverlay
      // Light photo: dark text on a white fade (solid/end in % of the banner). At 768–1279px it hides the MAXHUB name
      // on the wall display; from 1280px it ends before the name, so the whole name stays clear. At 1280–1714px the
      // solid part covers the display's dark left edge where it sits behind the end of the text.
      overlayFade={[
        { solid: 68, end: 84 },
        { from: 1024, solid: 72, end: 84 },
        { from: 1280, solid: 42, end: 49 },
        { from: 1400, solid: 44, end: 51 },
        { from: 1715, solid: 38, end: 54 },
      ]}
      contentWidthLg="50"
      // 1280–1399px only: a narrower text column, so the heading stays clear of the MAXHUB name
      contentClass="xl:max-[1400px]:!w-[43%]"
      imageQuality={90}
      mobileImageHeight={340}
    />
    <OverviewBento data={whyMaxhubData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProductRange data={rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <SoftwareGrid data={softwareData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={platformsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ProcedureSteps data={procedureData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <KpiTrust data={whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} />
    {/* Common photo CTA, as on /logitech-partner-dubai, text on the photo's empty left side; id="start" stays on its
        wrapper, as on the CTA it replaces */}
    <div id="start">
      <FooterCta
        data={ctaData}
        sectionspace="md:py-82 2xl:py-[100px] 3xl:py-[135px]"
        mobileImageHeight={340}
        stackPoints
        // From 1280px: shorter white fade, so the display and the chairs stay clear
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
