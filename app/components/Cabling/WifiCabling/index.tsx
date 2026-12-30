import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import CablingReferenceTable from "@/app/components/CablingServicePage/Sections/CablingReferenceTable";
import RelatedServicesMap from "@/app/components/CablingServicePage/Sections/RelatedServicesMap";
import Testimonials from "@/app/components/common/Testimonials";
import TechPartners from "@/app/components/common/PartnersSlider";
import { logoData } from "@/app/components/StructuredCabling/data";
import ContactSection from "@/app/components/CablingServicePage/Sections/ContactSection";
import WifiIntro from "./sections/WifiIntro";
import WifiScope from "./sections/WifiScope";
import WifiZoneLayout from "./sections/WifiZoneLayout";
import WifiSituations from "./sections/WifiSituations";
import WifiPoePlanning from "./sections/WifiPoePlanning";
import WifiDeliverySteps from "./sections/WifiDeliverySteps";
import WifiHandover from "./sections/WifiHandover";
import { TrustedbyData, cablingTestimonialsData, cablingPartnersHeader } from "../../common/data";
import { wifiCablingData as data } from "./data";

export default function WifiCabling() {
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
        mobileImageHeight={340}
        mobileImagePosition="center 25%"
      />
      <TrustedBy TrustedbyData={TrustedbyData} />
      <WifiIntro data={data.intro} />
      <WifiScope data={data.scope} />
      <WifiZoneLayout data={data.zones} />
      <WifiSituations data={data.situations} />
      <CablingReferenceTable data={data.cables} />
      <WifiPoePlanning data={data.poe} />
      <WifiDeliverySteps data={data.delivery} />
      <WifiHandover data={data.handover} />
      <RelatedServicesMap data={data.relatedServices} />
      <Testimonials data={cablingTestimonialsData.review} header={cablingTestimonialsData.Header} />
      <TechPartners headerData={cablingPartnersHeader} variant={"subtitle"} logo={logoData} />
      <FaqSection {...data.faq} />
      <ContactSection data={data.contact} mobileImageHeight={340} />
    </>
  );
}
