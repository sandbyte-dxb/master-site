import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import CablingExplainer from "@/app/components/CablingServicePage/Sections/CablingExplainer";
import Services from "@/app/components/CablingServicePage/Sections/Services";
import CablingReferenceTable from "@/app/components/CablingServicePage/Sections/CablingReferenceTable";
import ExistingSystemIssues from "@/app/components/CablingServicePage/Sections/ExistingSystemIssues";
import CablingProcessTimeline from "@/app/components/CablingServicePage/Sections/CablingProcessTimeline";
import CablingHandover from "@/app/components/CablingServicePage/Sections/CablingHandover";
import Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import RelatedServicesMap from "@/app/components/CablingServicePage/Sections/RelatedServicesMap";
import Testimonials from "@/app/components/common/Testimonials";
import TechPartners from "@/app/components/common/PartnersSlider";
import { logoData } from "@/app/components/StructuredCabling/data";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";
import CallRouteLayout from "./sections/CallRouteLayout";
import { TrustedbyData, cablingTestimonialsData, cablingPartnersHeader } from "../../common/data";
import { telephoneCablingData as data } from "./data";

export default function TelephoneCabling() {
  return (
    <>
      <BannerMain
        bannerData={data.hero}
       contentWidthLg="60"
        contentWidth3xl="60"
        contentClass="md:w-[65%]"
        subtitleClassName="!font-medium"
        descriptionClassName="!font-normal !text-[18px] !leading-[1.444]"
        desktopOverlay
        tabletOneLine
        mobileImageHeight={340}
        mobileImagePosition="center 40%"
      />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <CablingExplainer data={data.explainer} hideMobileImage />
      <Services data={data.services} />
      <CallRouteLayout data={data.callRoute} />
      <CablingReferenceTable data={data.phoneSystems} />
      <ExistingSystemIssues data={data.whenToCall} />
      <CablingProcessTimeline data={data.delivery} />
      <CablingHandover data={data.handover} />
      <Pricing data={data.pricing} />
      <RelatedServicesMap data={data.relatedServices} />
      <Testimonials data={cablingTestimonialsData.review} header={cablingTestimonialsData.Header} />
      <TechPartners headerData={cablingPartnersHeader} variant={"subtitle"} logo={logoData} />
      <FaqSection {...data.faq} />
      {/* phones and tablets: the photo as a 340px block above the copy. Its left edge is washed out, so it is laid out 15% wider than the screen from the right and that strip stays outside */}
      <ContactSection
        data={data.contact}
        mobileImageHeight={340}
        imageBlockOnTablet
        mobileImagePosition="right top"
        mobileImageClass="!left-auto !w-[115%] !max-w-none"
      />
    </>
  );
}
