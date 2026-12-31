import BannerMain from "@/app/components/common/Banner/BannerMain";
import Overview from "@/app/components/common/Boxgrid/GridwithImageCard";
import EquipmentTabs from "@/app/components/common/TabCard/TabCards";
import IconCardGrid from "@/app/components/common/IconCardGrid";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "@/app/components/common/Testimonials";
import { TrustedbyData, testimonialsAvSolutionData } from "@/app/components/common/data";
import ChallengesTable from "@/app/components/common/AvSections/ChallengesTable";
import WhyChooseUs from "@/app/components/common/AvSections/WhyChooseUs";
import RunOfShow from "./Sections/RunOfShow";
import PartnerBrandsSection, { type PartnerBrandsData } from "@/app/components/common/PartnerBrandsSection";
import HowWeWork from "@/app/components/common/AvSections/HowWeWork";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import FooterCtaWithForm from "@/app/components/common/Banner/FooterCtaWithForm";

import RelatedServicesSection from "@/app/components/common/AvSections/RelatedServicesSection";

import {
  bannerData,
  overviewData,
  runOfShowData,
  equipmentData,
  formatsData,
  challengesData,
  reviewsHeader,
  whyData,
  partnersHeader,
  partnersCategories,
  deploymentData,
  faqHeaderData,
  ctaData,
  relatedServicesData,
} from "./data";
import {
  videoRoomLogos,
  audioDspLogos,
  displayLogos,
  controlSwitchingLogos,
  certificationLogos as certs,
} from "@/app/components/common/logos";

// Our Partners: the meeting room page's section (PartnerBrandsSection). Heading, aside and card titles
// from data.ts; each card's logos the full group from common/logos.ts, then every certification.
const partnerGroups = {
  "audio-dsp": audioDspLogos,
  "cameras-streaming": videoRoomLogos,
  "displays-led": displayLogos,
  control: controlSwitchingLogos,
};
const partnerBrandsData: PartnerBrandsData = {
  tag: partnersHeader.tag,
  heading: partnersHeader.heading,
  highlightLast: partnersHeader.highlightLast,
  aside: {
    logo: partnersHeader.imageSrc,
    logoAlt: partnersHeader.imageAlt,
    text: partnersHeader.rightDescription,
  },
  groups: partnersCategories.map((cat) => ({
    title: cat.title,
    logos: Object.values(partnerGroups[cat.id as keyof typeof partnerGroups]),
  })),
  certTitle: "Certifications Held by Our Engineers",
  certifications: Object.values(certs), // every certification in common/logos.ts, in its order
};

const Index = () => (
  <>
    <BannerMain bannerData={bannerData} sideFadeVariant="light" descstyle="max-w-[62ch]" desktopOverlay mobileImageHeight={340} mobileImagePosition="center 40%" />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <Overview data={overviewData} variant={"defaultBorder"} subtitleClass="max-w-[47ch]" />
    <div id="walkthrough" className="scroll-mt-8">
      <RunOfShow data={runOfShowData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[56ch]" />
    </div>
    <EquipmentTabs data={equipmentData} gridcount="4" variant={"defaultBorder"} subtitleClass="max-w-[51ch] lg:max-w-[40ch] max-w-[51ch]" />
    <PartnerBrandsSection data={partnerBrandsData} />
    <IconCardGrid data={formatsData} gridcount={4} variant={"subtitle"} subtitleClass="max-w-[110ch]" />
    <ChallengesTable data={challengesData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] max-w-[67ch]" />
    <WhyChooseUs data={whyData} variant={"default"} subtitleClass="max-w-[56ch] lg:max-w-[40ch] max-w-[60ch]" />
    <HowWeWork data={deploymentData} variant={"subtitle"} subtitleClass="max-w-[110ch]" gridCols="lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]" listTitleTag="h3" />
    <Testimonials data={testimonialsAvSolutionData.review} header={reviewsHeader} />
    <RelatedServicesSection data={relatedServicesData}   variant={'defaultBorder'} subtitleClass="max-w-[56ch] lg:max-w-[40ch] 3xl:max-w-[60ch]" />
  <FaqSection faqHeaderData={faqHeaderData} faqData={faqHeaderData.faqData} variant={"default"} numberOfListLeft={5} />
    <div id="contact" className="scroll-mt-8">
      <FooterCtaWithForm data={ctaData} form={ctaData.form} descclass="max-w-[65ch]" sectionspace="pt-[calc((100vw-56px)*0.95)] pb-4 md:py-82 2xl:py-[100px]  3xl:py-[135.5px]" />
    </div>


  </>
);

export default Index;
