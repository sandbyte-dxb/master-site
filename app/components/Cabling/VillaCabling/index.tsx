import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CablingDelivery from "@/app/components/CablingServicePage/Sections/CablingDelivery";
import CablingHandover from "@/app/components/CablingServicePage/Sections/CablingHandover";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";
import LucideIcon from "@/app/components/common/LucideIcon";
import TechPartners from "@/app/components/common/PartnersSlider";
import { logoData } from "@/app/components/StructuredCabling/data";
import { TrustedbyData, cablingPartnersHeader, cablingTestimonialsData } from "../../common/data";
import { villaCablingData } from "./data";
import CablingStandards from "../../CablingServicePage/Sections/CablingStandards";
import CablingOverview from "../../CablingServicePage/Sections/CablingOverview";
import PlanningSection from "./section/planning";
import ProblemsSection from "./section/problem";
import Testimonials from "@/app/components/common/Testimonials";

export default function VillaCabling() {
  const data = villaCablingData;
  return (
    <>
      <BannerMain
        subtitleClassName="!font-medium"
        descriptionClassName="!font-normal !text-[18px] !leading-[1.444]"
        bannerData={data.hero}
        contentWidthLg="60"
        contentWidth3xl="60"
        contentClass="md:w-[65%]"
        desktopOverlay
        // phones: close to the photo's own shape, so almost nothing is cropped; from 440px tall it is cropped at the bottom
        mobileImageRatio="1/1"
        mobileImageMaxHeight={440}
        mobileImagePosition="center top"
      />
      <TrustedBy TrustedbyData={TrustedbyData} />

      <CablingOverview
        data={data.overview}
        id="what-we-install"
        columnOrder="column"
      />
      <PlanningSection />
      <ProblemsSection />

      <CablingStandards data={data.standards} />
      <CablingDelivery
        data={{
          header: data.delivery.header,
          steps: data.delivery.steps,
          workLabel: data.delivery.workLabel,
          liveRules: data.delivery.rules,
        }}
      />
      <CablingHandover data={data.handover} />
      <Pricing data={data.pricing} />
      <Testimonials data={cablingTestimonialsData.review} header={cablingTestimonialsData.Header} />
      <TechPartners headerData={cablingPartnersHeader} variant="subtitle" logo={logoData} />
      <RelatedServices data={data.relatedServices} loop={false} />
      <FaqSection {...data.faq} />
      <ContactSection data={data.contact} mobileImageHeight={340} />
    </>
  );
}
