import BannerMain from "@/app/components/common/Banner/BannerMain";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Same sections as the QSC, JBL and Yamaha partner pages
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import CategoryGroups from "@/app/components/common/Sections/CategoryGroups";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import FeatureGrid from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import WhyMetrics from "@/app/components/common/Sections/WhyMetrics";
import DarkCta from "@/app/components/common/Sections/DarkCta";
import FooterCta from "@/app/components/common/Banner/FooterCta";
import type { AvPartnerContent } from "./types";

// Shared layout for the AV brand partner pages; each brand has a data file in ./data
const Index = ({ data }: { data: AvPartnerContent }) => (
  <>
    <BannerMain
      bannerData={data.bannerData}
      darkMode={!data.bannerLight}
      darkModeDesktopOnly
      desktopOverlay={data.bannerOverlay}
      darkTone={data.bannerOverlay && !data.bannerLight ? "#000000" : undefined}
      mobileImageHeight={data.bannerMobileImageHeight}
      descstyle="max-w-[62ch]"
    />
    <OverviewBento data={data.whyData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <CategoryGroups data={data.rangeData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <ServicesGrid data={data.servicesData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FeatureGrid data={data.traitsData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <WhyMetrics data={data.whyGsitData} variant={"defaultBorder"} subtitleClass="max-w-[52ch]" />
    <FaqSection faqHeaderData={data.faqHeaderData} faqData={data.faqHeaderData.faqData} variant={"default"} />
    {data.footerCta ? (
      // id="start": target of the page's "Talk to an AV engineer" buttons, as on the dark CTA
      <div id="start">
        <FooterCta
          data={data.footerCta.data}
          descclass="max-w-[62ch]"
          sectionspace="md:py-82 2xl:py-[100px] 3xl:py-[135px]"
          mobileImageHeight={data.footerCta.mobileImageHeight}
          stackPoints
        />
      </div>
    ) : (
      data.ctaData && <DarkCta id="start" data={data.ctaData} />
    )}
    <p className="py-2 text-center text-[13px] text-paragraph">{data.footNote}</p>
  </>
);

export default Index;
