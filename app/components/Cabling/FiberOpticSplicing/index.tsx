import { TrustedbyData } from "@/app/components/common/data";
import CablingServicePage, { type CablingServicePageConfig } from "@/app/components/CablingServicePage/Index";
import FiberServices from "./sections/FiberServices";
import FiberBenefits from "./sections/FiberBenefits";
import FiberProcess from "./sections/FiberProcess";
import FiberSplicePoints from "./sections/FiberSplicePoints";
import {
  benefits,
  contactData,
  faqHeader,
  faqs,
  heroData,
  metrics,
  priceFactors,
  priceHeader,
  processSteps,
  reasons,
  relatedHeader,
  relatedServices,
  services,
  splicePoints,
  testimonials,
  whyHeader,
} from "./data";

// Same banner settings as the Cable Rearrangement page (blue line before the description,
// four bullet keypoints after the buttons).
const config: CablingServicePageConfig = {
  hero: {
    bannerData: heroData,
    contentWidthLg: "57",
    contentWidth3xl: "57",
    descstyle: "max-w-[895px]",
    desktopOverlay: true,
    tabletOverlay: true, // the copy runs over the photo on tablets, so it needs the tablet fade
    contentClass: "md:max-lg:w-[65%]",
    bannerCtaBeforeDescription: true,
    bannerCtaClassName: "!text-[24px] !leading-[36px] !tracking-[-0.03em] !py-0",
    keypointsAfterButtons: true,
    keypointsStyle: "bullet",
    keypointsColumns: 4,
    keypointsOneLine: true,
    keypointTextClassName: "!text-[18px] !leading-[1.3] !tracking-[-0.03em] font-medium",
    descriptionClassName:
      "lg:!text-[18px] 3xl:!text-[18px] lg:!leading-[26px] 3xl:!leading-[26px] lg:!tracking-[0] 3xl:!tracking-[0]",
  },
  trustedBy: TrustedbyData,
  sections: [
    { type: "custom", id: "fiber-services", component: FiberServices, data: services },
    { type: "custom", id: "fiber-benefits", component: FiberBenefits, data: benefits },
    { type: "custom", id: "fiber-process", component: FiberProcess, data: processSteps },
    { type: "custom", id: "fiber-splice-points", component: FiberSplicePoints, data: splicePoints },
    {
      type: "pricing",
      data: { header: priceHeader, factors: priceFactors, button: { text: "Request a quote", href: "#request", hideUrl: true } },
    },
    { type: "whyChoose", data: { header: whyHeader, reasons, metrics, testimonials } },
    {
      type: "relatedServices",
      data: {
        header: relatedHeader,
        services: relatedServices,
        intro: {
          beforeLink: "Fiber splicing is part of our",
          linkText: "structured cabling services",
          linkHref: "/structured-cabling-company",
          afterLink: ". These projects usually include fiber links.",
        },
      },
    },
    {
      type: "faq",
      data: { faqHeaderData: faqHeader, faqData: faqs, variant: "default", numberOfListLeft: 6, questionHeading: true },
    },
    { type: "contact", data: contactData },
  ],
};

export default function FiberOpticSplicing() {
  return <CablingServicePage config={config} />;
}
