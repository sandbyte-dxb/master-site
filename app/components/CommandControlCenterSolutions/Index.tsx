import { Check } from "lucide-react";
import BannerMain from "@/app/components/common/Banner/BannerMain";
import TrustedBy from "@/app/components/common/TrustedBy";
import Testimonials from "@/app/components/common/Testimonials";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import TalkFirstLine from "@/app/components/common/Banner/TalkFirstLine";
import { TrustedbyData, testimonialsAvSolutionData } from "@/app/components/common/data";
import CapabilityOutcomes from "@/app/components/common/AvSections/CapabilityOutcomes";
import PartnerGroups from "@/app/components/common/AvSections/PartnerGroups";
import Overview from "@/app/components/common/Boxgrid/GridwithImageCard";
import ProblemSolution from "@/app/components/common/AvSections/ProblemSolution";
import WhyChooseUs from "@/app/components/common/AvSections/WhyChooseUs";
import DeploymentStages from "@/app/components/common/AvSections/DeploymentStages";
import AmcSection from "@/app/components/common/AvSections/AmcSection";
import RelatedServicesSection from "@/app/components/common/AvSections/RelatedServicesSection";
import FaqSection from "@/app/components/common/Faq/FaqSection";
// Page's own sections, where no shared component has the design's layout
import CenterTypes from "./sections/CenterTypes";
import TechComponents from "./sections/TechComponents";
import { data } from "./data";

// /command-and-control-center-solutions, built from the approved page design. The site's shared header, footer,
// banner, Trusted By, client reviews and enquiry form stand in for the design's own versions of them.
const Index = () => (
  <>
    <BannerMain bannerData={data.bannerData} descstyle="max-w-[52ch]" desktopOverlay tabletOverlay mobileImageHeight={340} />
    <TrustedBy TrustedbyData={TrustedbyData} />
    <Overview data={data.overviewData} variant="defaultBorder" />
    <CenterTypes data={data.typesData} />
    <TechComponents data={data.componentsData} />
    <CapabilityOutcomes data={data.capabilitiesData} />
    <ProblemSolution data={data.problemsData} variant="defaultBorder" />
    <WhyChooseUs data={data.whyData} variant="defaultBorder" />
    <PartnerGroups data={data.partnersData} variant="defaultBorder" uniformLogos />
    <DeploymentStages data={data.deploymentData} variant="defaultBorder" />
    <AmcSection data={data.amcData} variant="defaultBorder" />
    <Testimonials data={testimonialsAvSolutionData.review} header={data.reviewsHeader} />
    <RelatedServicesSection data={data.relatedData} columns={3} variant="defaultBorder" subtitleClass="max-w-[56ch]" />
    <FaqSection faqHeaderData={data.faqData} faqData={data.faqData.items} variant="defaultBorder" numberOfListLeft={5} />
    <EnquiryTabs
      id="contact"
      data={data.ctaData}
      afterIntro={
        <>
          <ul className="mb-6 grid gap-3">
            {data.ctaChecks.map((c) => (
              <li key={c} className="flex items-center gap-2 text-18 text-primary">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white">
                  <Check aria-hidden="true" strokeWidth={3} className="size-[11px]" />
                </span>
                {c}
              </li>
            ))}
          </ul>
          <TalkFirstLine />
        </>
      }
    />
  </>
);

export default Index;
