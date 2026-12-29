

import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";

import CablingHandover from "@/app/components/CablingServicePage/Sections/CablingHandover";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";

import { TrustedbyData, cablingTestimonialsData, cablingPartnersHeader } from "../../common/data";

import CablingOverview from "../../CablingServicePage/Sections/CablingOverview";
import CablingStandards from "../../CablingServicePage/Sections/CablingStandards";
import Testimonials from "@/app/components/common/Testimonials";
import TechPartners from "@/app/components/common/PartnersSlider";
import { logoData } from "@/app/components/StructuredCabling/data";
import OfficeFitoutSection from "./section/fitout";
import OfficePlanningSection from "./section/planning";
import { officeCablingData } from "./data";

export default function OfficeCabling() {
  const data = officeCablingData;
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
        mobileImageHeight={340}
      />
      <TrustedBy TrustedbyData={TrustedbyData} />

      <CablingOverview
        data={data.overview}
        id="what-we-install"
        columnOrder="column"
      />
      <OfficePlanningSection data={data.planning} />
      <OfficeFitoutSection data={data.fitout} />
      <CablingStandards data={data.standards} />
      <CablingHandover data={data.handover} />
      <Pricing data={data.pricing} />
      <Testimonials data={cablingTestimonialsData.review} header={cablingTestimonialsData.Header} />
      <TechPartners headerData={cablingPartnersHeader} variant={"subtitle"} logo={logoData} />
      <RelatedServices data={data.relatedServices} loop={false} />
      <FaqSection {...data.faq} />
      <ContactSection data={data.contact} mobileImageHeight={340} />
    </>
  );
}
