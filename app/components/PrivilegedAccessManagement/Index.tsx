import BannerMain from "@/app/components/common/Banner/BannerMain";
import Overview from "@/app/components/CyberServices/Sections/Overview";
import ProviderCards from "@/app/components/CyberServices/Sections/ProviderCards";
import { CardsSection, CyberEnquiry, FaqBlock, ProcSection, StepsSection, WhySection } from "@/app/components/CyberServices/Sections/Blocks";
import { MethodTable, ThreatCards } from "@/app/components/CyberServices/Sections/Identity";
import { section } from "@/app/components/CyberServices/section";
import data from "./data";

// /privileged-access-management-dubai: privileged access management (PAM).
// Sections in page order from ./data.ts; the closing form goes before the FAQ.
// Section components are shared with the other cybersecurity pages (app/components/CyberServices/Sections).
const Index = () => {
  const overview = section(data, "ia-overview", "overview");
  const problem = section(data, "ia-problem", "threats");
  const solutions = section(data, "ia-solutions", "cards");
  const methods = section(data, "ia-methods", "methods");
  const capabilities = section(data, "ia-capabilities", "cards");
  const sms = section(data, "ia-sms", "proc");
  const approach = section(data, "ia-approach", "steps");
  const why = section(data, "ia-why", "why");
  const platforms = section(data, "ia-platforms", "providers");
  const faq = section(data, "ia-faq", "faq");

  return (
    <>
      <BannerMain bannerData={data.hero} desktopOverlay tabletOverlay contentClass="md:max-lg:w-[65%] md:max-xl:[&_.btntext]:whitespace-nowrap md:max-xl:[&_:is(a,button):has(.btntext)]:shrink-0" classpointdes="xl:w-min xl:min-w-[8.5rem] xl:first:min-w-[6.4rem] xl:last:min-w-[10rem] xl:not-last:mr-3 2xl:w-max 2xl:shrink-0 xl:[&>p:first-child]:whitespace-nowrap 2xl:[&>p]:whitespace-nowrap!" />
      <Overview data={overview} />
      <ThreatCards data={problem} />
      <CardsSection data={solutions} />
      <MethodTable data={methods} />
      <CardsSection data={capabilities} />
      <ProcSection data={sms} />
      <StepsSection data={approach} />
      <WhySection data={why} />
      <ProviderCards data={platforms} />
      <FaqBlock data={faq} />
      <CyberEnquiry data={data} />
    </>
  );
};

export default Index;
