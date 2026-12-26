import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE, canonicalUrl } from "@/app/components/common/site";
import { ROBOTS, SITE_NAME } from "../shared/network-security-shared";
import { businessRef } from "@/app/components/common/seo-schema/businessSchema";

// SEO for /cloud-firewall: meta, OG/Twitter and schema. The page content stays in ./data.ts;
// app/(user)/cloud-firewall/page.tsx joins the two.
// Share image and the WebPage primaryImageOfPage come from the banner (bannerShareImage: the mobile banner),
// the Service image points at it by @id, and the FAQPage questions follow the visible FAQ (solutionJsonLd).
const URL = `${CANONICAL_SITE}/cloud-firewall`;
const TITLE = "Cloud Firewall Dubai | Deployment & Management | GS IT";
const DESCRIPTION =
  "Cloud firewall solutions in Dubai for public, private, hybrid and multi-cloud networks. GS IT assesses, deploys and manages cloud firewall protection.";
const OG_TITLE =
  "Cloud Firewall Solutions in Dubai for Public, Private & Hybrid Cloud | GS IT";
const OG_DESCRIPTION =
  "Protect cloud networks, servers and workloads with a cloud firewall. GS IT assesses, deploys and manages cloud firewall protection for UAE businesses.";

export const pageSeo: Pick<CyberSolutionPage, "seo" | "jsonLd"> = {
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: page.tsx takes it from the banner (bannerShareImage: mobile banner, real size and type, banner alt)
    image: "/assets/images/cyber-security/cloud-firewall-banner-mobile.jpeg",
    imageWidth: 2000,
    imageHeight: 1333,
    imageType: "image/jpeg",
    imageAlt:
      "Open hand presenting a white cloud and padlock icon over a faint global network grid",
    twitterSite: "@gsituae",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  // Schema from the SEO handoff. The ProfessionalService block is printed site-wide by the shared layout
  // (common/BusinessJsonLd.tsx); these point at it with businessRef.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${CANONICAL_SITE}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cybersecurity",
          item: `${CANONICAL_SITE}/cyber-security-solutions-dubai`,
        },
        { "@type": "ListItem", position: 3, name: "Cloud Firewall", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Cloud Firewall Solutions and Deployment in Dubai",
      alternateName: "Managed Cloud Firewall",
      serviceType: "Cloud Firewall Deployment and Management",
      category: "Cybersecurity Services",
      url: canonicalUrl("/cloud-firewall"),
      description:
        "GS IT helps businesses in Dubai and across the UAE plan, deploy and manage cloud firewall protection across public, private, hybrid and multi-cloud environments.",
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType:
          "Small and medium-sized businesses and enterprises running cloud workloads",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Cloud Firewall Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Assessment & Rule Review",
              description:
                "Review cloud networks, exposed services, access rules and traffic flows to identify gaps and priorities.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Architecture & Sizing",
              description:
                "Select the deployment model, plan inspection paths and estimate capacity, resilience and licensing requirements.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Deployment & Configuration",
              description:
                "Configure the firewall, routing, access policies and agreed security features for your environment.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Migration & Testing",
              description:
                "Move policies and traffic in stages, test critical applications and maintain an agreed rollback plan.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Logging & Integration",
              description:
                "Configure supported traffic and threat logs, dashboards and integration with your monitoring tools.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Ongoing Management",
              description:
                "Provide policy changes, rule reviews and platform maintenance within an agreed support scope.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Virtual Firewall",
              description:
                "Firewall software runs on a virtual machine. The customer or service provider manages sizing, licensing, updates and policies. Suitable when deployment control and virtual appliance features are priorities.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Cloud-Native Firewall",
              description:
                "The cloud provider operates the firewall service infrastructure. Your team or GS IT configures policies, traffic inspection and monitoring. Capabilities and scaling depend on the service and tier.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Firewall as a Service (FWaaS)",
              description:
                "Firewall capabilities are delivered as a service. Some offerings focus on remote users and branches; others protect cloud workloads. Check where traffic is inspected and who manages each part.",
            },
          },
        ],
      },
    },
  ],
};
