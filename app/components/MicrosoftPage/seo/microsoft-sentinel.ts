// Product schema for /microsoft-sentinel, kept apart from the page data file.
import { SITE, canonicalUrl } from "@/app/components/common/site";

// Product schema from the "Video Product and Collection schema code - 25 Dec" doc (fixed values, not read from the page).
// Image on SITE (staging) for now, like the rest of the site's schema; page url on the live domain.
export const sentinelProduct = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Microsoft Sentinel",
  brand: { "@type": "Brand", name: "Microsoft" },
  category: "Cloud SIEM and Security Software",
  description:
    "Microsoft Sentinel provides cloud-based security information and event management, threat detection, investigation and automated response.",
  url: canonicalUrl("/microsoft-sentinel"),
  image: `${SITE}/assets/images/microsoft/microsoft-sentinel-mob-banner.jpeg`,
};
