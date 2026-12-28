import Index from "@/app/components/ItConsulting/Index";
import { managedItMetadata } from "@/app/components/ManagedIt/seo";
import { itConsulting as page } from "@/app/components/ItConsulting/data";
import { itConsultingServiceJsonLd } from "@/app/components/ItConsulting/service";

export const metadata = managedItMetadata(page);

const page_ = () => (
  <>
    {/* Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc, offers read from the visible cards */}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: itConsultingServiceJsonLd() }} />
    <Index />
  </>
);

export default page_;
