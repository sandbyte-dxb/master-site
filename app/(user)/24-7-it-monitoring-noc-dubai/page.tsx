import Index from "@/app/components/It247MonitoringNocDubai/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { it247MonitoringNocDubai as page } from "@/app/components/It247MonitoringNocDubai/data";
import { nocServiceJsonLd } from "@/app/components/It247MonitoringNocDubai/service";

export const metadata = managedItMetadata(page);

const page_ = () => (
  <>
    {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: nocServiceJsonLd() }} />
    <Index />
  </>
);

export default page_;
