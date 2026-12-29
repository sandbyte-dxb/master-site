import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import { portfolioData } from "@/app/components/common/data";
import type { CyberPageData } from "@/app/components/CyberServices/types";

// Page content for /vapt-testing-services. Head tags and JSON-LD are in ./seo.ts.
// fillPortfolio fills the {phone} / {phone_href} tokens.
const data = fillPortfolio<CyberPageData>({
  slug: "vapt-testing-services",
  hero: {
    tag: "Cybersecurity · Detect & Respond",
    heading: "VAPT Services\nin Dubai",
    highlightLast: 2,
    subheading: "Identify security weaknesses. Test your defenses. Understand your risks.",
    description: "Security weaknesses in networks, applications and IT infrastructure can expose your business to cyber threats. GS IT helps businesses in Dubai define their VAPT requirements and explore suitable specialist providers for authorized security testing.",
    backgroundImage: "/assets/images/cybersecurity/security-pages/vapt-assessment-dashboard.webp",
    backgroundImageAlt: "Security assessment dashboard with risk alerts beside a shield and magnifying glass",
    mobbanner: "/assets/images/cybersecurity/security-pages/vapt-assessment-dashboard.webp",
    mobbannerAlt: "Security assessment dashboard with risk alerts beside a shield and magnifying glass",
    buttons: [
      {
        text: "View testing options",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#vp-services",
        hideUrl: true,
      },
      {
        text: "Book a consultation",
        icon: "ArrowRight",
        bgButton: "bg-white",
        dark: false,
        href: "#vp-quote",
        hideUrl: true,
      },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years securing UAE businesses" },
      { value: "Specialist", desc: "Third-party VAPT delivery" },
      { value: "Authorized", desc: "Testing under written approval" },
      { value: "Risk-rated", desc: "Findings to guide your fixes" },
    ],
  },
  sections: [
    {
      id: "vp-overview",
      head: {
        tag: "Overview",
        heading: "Vulnerability Assessment\n& Penetration Testing",
        highlightLast: 3,
        subhead: "VAPT identifies and evaluates security weaknesses across IT systems, networks and applications.",
      },
      type: "overview",
      paragraphs: [
        "A vulnerability assessment finds and ranks known security weaknesses. Penetration testing is a controlled, authorized attempt to exploit selected weaknesses, showing the damage a real attack could cause. It can also uncover weaknesses that a vulnerability assessment does not detect.",
      ],
      list: [
        {
          n: "01",
          kicker: "GS IT’s role",
          title: "Clear Requirements & Suitable Providers",
          text: "GS IT helps businesses understand their testing requirements, define the assessment scope and explore suitable specialist providers for delivery.",
        },
      ],
      callout: {
        strong: "Important:",
        text: "GS IT does not conduct VAPT in-house. Testing is delivered by a selected third-party provider under a separately agreed engagement.",
      },
      image: {
        src: "/assets/images/cybersecurity/security-pages/vapt-hero-pen-tester.webp",
        alt: "Penetration tester reviewing code and a network map across several screens",
        width: 1600,
        height: 900,
      },
    },
    {
      id: "vp-risks",
      head: {
        tag: "Business risks",
        heading: "Common Weak Points\nin Business Security",
        highlightLast: 3,
        subhead: "Without a defined assessment, security gaps can remain hidden across the systems your business depends on.",
      },
      type: "cards",
      items: [
        {
          icon: "<rect x=\"9\" y=\"2\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7v5M5 17v-3h14v3\"/>",
          title: "Exposed Network Services",
          text: "Internet-facing and internal systems may contain flaws that routine checks miss.",
        },
        {
          icon: "<path d=\"M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16\"/>",
          title: "Application Security Gaps",
          text: "Weak login or access controls can expose web, mobile and API data.",
        },
        {
          icon: "<path d=\"M5 21V4M5 4h11l-2 4 2 4H5\"/>",
          title: "Unclear Security Priorities",
          text: "Without risk ratings, teams may not know which security issues to fix first.",
        },
        {
          icon: "<path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><path d=\"M14 3v6h6M8 13h8M8 17h5\"/>",
          title: "Limited Testing Evidence",
          text: "Security reviews may lack documented findings and technical evidence.",
        },
        {
          icon: "<path d=\"M20 11a8 8 0 0 0-14.3-4.9L3 9M3 4v5h5M4 13a8 8 0 0 0 14.3 4.9L21 15M21 20v-5h-5\"/>",
          title: "Untested System Changes",
          text: "New systems, updates and integrations can introduce weaknesses after a review.",
        },
        {
          icon: "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0M16 11h6M19 8l3 3-3 3\"/>",
          title: "Third-Party Access",
          text: "Compromised vendor or partner accounts can expose your network.",
        },
      ],
    },
    {
      id: "vp-services",
      head: {
        tag: "Testing services",
        heading: "VAPT Testing Across\nYour IT Environment",
        highlightLast: 3,
        subhead: "Assess different parts of your business technology environment through authorized security testing based on your requirements.",
      },
      note: "Testing coverage depends on the assets, applications and environments included in the authorized engagement.",
      type: "cards",
      items: [
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"7\" rx=\"1.5\"/><path d=\"M7 6.5h.01M7 17.5h.01\"/>",
          title: "Network & Infrastructure Penetration Testing",
          text: "Assess agreed internal and external networks, servers, firewalls, routers and exposed network services for security weaknesses.",
        },
        {
          icon: "<path d=\"M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16\"/>",
          title: "Web Application Penetration Testing",
          text: "Test web applications for weaknesses involving authentication, access control, input validation and session management.",
        },
        {
          icon: "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>",
          title: "Mobile Application Penetration Testing",
          text: "Assess agreed Android and iOS applications and their supporting services for potential security weaknesses.",
        },
        {
          icon: "<path d=\"M4 7h16M4 12h16M4 17h10\"/><circle cx=\"18\" cy=\"17\" r=\"2\"/>",
          title: "API Penetration Testing",
          text: "Evaluate APIs for security issues involving access controls, authentication, data exposure and request handling.",
        },
        {
          icon: "<path d=\"M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 8a4.5 4.5 0 0 1-.5 10z\"/>",
          title: "Cloud Penetration Testing",
          text: "Assess agreed cloud environments, configurations, access controls and exposed services for security risks.",
        },
        {
          icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01\"/>",
          title: "Wireless Network Penetration Testing",
          text: "Evaluate business Wi-Fi networks, authentication methods, encryption and wireless configurations.",
        },
      ],
    },
    {
      id: "vp-scope",
      head: {
        tag: "Assessment scope",
        heading: "Internal & External\nSecurity Testing",
        highlightLast: 2,
        subhead: "VAPT can assess both internal and external environments, depending on your organization’s requirements and the agreed testing scope.",
      },
      note: "Systems, testing methods, exclusions and access conditions must be documented and authorized before testing begins.",
      type: "scope",
      cards: [
        {
          dark: false,
          label: "Inside the network",
          title: "Internal",
          muted: "Testing",
          text: "Examines selected systems and network components from within the organization’s network.",
        },
        {
          dark: true,
          label: "Internet-facing",
          title: "External",
          muted: "Testing",
          text: "Evaluates approved internet-facing systems, services and network assets.",
        },
      ],
    },
    {
      id: "vp-process",
      head: {
        tag: "Engagement process",
        heading: "How a VAPT\nEngagement Works",
        highlightLast: 2,
        subhead: "A structured engagement helps ensure that security testing is authorized, controlled and aligned with your business requirements.",
      },
      type: "steps",
      items: [
        {
          number: "01",
          title: "Scope Definition",
          description: "Identify the systems, networks, applications and assets to be assessed.",
        },
        {
          number: "02",
          title: "Authorization",
          description: "Agree on permissions, methods, timelines, limitations and escalation contacts with the selected provider.",
        },
        {
          number: "03",
          title: "Security Testing",
          description: "The provider conducts the agreed assessment and testing.",
        },
        {
          number: "04",
          title: "Findings & Reporting",
          description: "Review validated findings, technical evidence, severity and potential business impact.",
        },
        {
          number: "05",
          title: "Remediation & Retesting",
          description: "Plan corrective actions from the report and arrange optional retesting where agreed.",
        },
      ],
    },
    {
      id: "vp-report",
      head: {
        tag: "Reporting",
        heading: "What Does a VAPT\nReport Include?",
        highlightLast: 2,
        subhead: "A VAPT report helps your organization understand identified security weaknesses and determine which actions should be prioritized.",
      },
      note: "Report format and deliverables vary by provider and agreed scope.",
      type: "numbered",
      items: [
        {
          title: "Executive Summary",
          text: "Overview of the assessment, scope and key findings.",
        },
        {
          title: "Identified Vulnerabilities",
          text: "Security weaknesses discovered within the agreed scope.",
        },
        {
          title: "Risk Ratings",
          text: "Ratings based on severity and potential impact.",
        },
        {
          title: "Technical Evidence",
          text: "Supporting details for validated findings.",
        },
        {
          title: "Business Impact",
          text: "Potential consequences of identified weaknesses.",
        },
        {
          title: "Recommendations",
          text: "Suggested actions to address the findings.",
        },
        {
          title: "Retest Results",
          text: "Verification status where retesting is included.",
        },
      ],
    },
    {
      id: "vp-support",
      head: {
        tag: "GS IT support",
        heading: "Finding the Right VAPT\nAssessment for Your Business",
        highlightLast: 4,
        subhead: "A clear scope makes VAPT providers easier to compare. GS IT supports you with requirements, provider selection and coordination.",
      },
      note: "The selected provider’s team, methods and responsibilities are confirmed before testing starts. Its qualified security professionals work under written authorization and within the agreed scope.",
      type: "steps",
      columns: 4, // four in a row from 3xl
      items: [
        {
          number: "01",
          title: "Understand Requirements",
          description: "Identify the systems, applications and infrastructure that need security testing.",
        },
        {
          number: "02",
          title: "Define the Scope",
          description: "Clarify testing areas, engagement boundaries and expected deliverables.",
        },
        {
          number: "03",
          title: "Explore Providers",
          description: "Consider third-party providers based on their testing capabilities, certifications and your requirements.",
        },
        {
          number: "04",
          title: "Support Coordination",
          description: "Coordinate discussions on scope, timelines, reporting and retesting arrangements with the selected provider.",
        },
      ],
      proc: {
        image: {
          src: "/assets/images/cybersecurity/security-pages/vapt-scoping-meeting.webp",
          alt: "Two professionals reviewing a network diagram on a laptop to define the scope of a security test",
          width: 1536,
          height: 1024,
        },
        caption: "Scope Agreed Before Testing",
        title: "Ready to define your VAPT scope?",
        titleAs: "p", // SEO: a paragraph, not a heading
        text: "GS IT helps you decide what to include, what to leave out and what to request in the final report.",
        buttons: [
          {
            text: "Discuss your requirements",
            href: "#vp-quote",
            outline: false,
            hideUrl: true,
          },
          {
            text: "Call {phone}",
            href: "{phone_href}",
            outline: true,
          },
        ],
        checks: [
          "Systems and apps to test",
          "Scope and deliverables defined",
          "Suitable providers explored",
          "Optional retesting discussed",
        ],
      },
    },
    {
      id: "vp-providers",
      head: {
        tag: "Provider research",
        heading: "Explore Specialist\nVAPT Providers",
        highlightLast: 2,
        subhead: "",
      },
      note: "",
      type: "providers",
      cards: [
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-help-ag.webp",
            alt: "Help AG logo",
            width: 119,
            height: 36,
          },
          vendor: "Help AG",
          title: "External & Internal VAPT",
          blocks: [
            {
              text: "Assesses internet-facing assets and internal infrastructure. Separate web and mobile assessments are also available.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-ncc-group.webp",
            alt: "NCC Group logo",
            width: 110,
            height: 36,
          },
          vendor: "NCC Group",
          title: "Penetration Testing Services",
          blocks: [
            {
              text: "Combines automated checks with manual testing across applications and infrastructure. Reports findings with recommendations for remediation.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-rapid7.webp",
            alt: "Rapid7 logo",
            width: 212,
            height: 36,
          },
          vendor: "Rapid7",
          title: "Penetration Testing Services",
          blocks: [
            {
              text: "Offers point-in-time assessments of internal and external networks, web applications and wireless networks, with recommendations for improving security controls.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-trustwave-spiderlabs.webp",
            alt: "Trustwave SpiderLabs logo",
            width: 127,
            height: 36,
          },
          vendor: "Trustwave SpiderLabs",
          title: "Enterprise Penetration Testing",
          blocks: [
            {
              text: "Supports large testing programs across networks, applications and devices, with centralized findings and remediation tracking.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-clouds-dubai.webp",
            alt: "Clouds Dubai logo",
            width: 92,
            height: 36,
          },
          vendor: "Clouds Dubai",
          title: "VAPT Services",
          blocks: [
            {
              text: "Offers assessments for internal and external networks, web applications and APIs. Its network assessment includes risk-rated findings and recommended fixes.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-wattlecorp.webp",
            alt: "Wattlecorp logo",
            width: 40,
            height: 36,
          },
          vendor: "Wattlecorp",
          title: "Penetration Testing & VAPT Services",
          blocks: [
            {
              text: "Offers assessments for web and mobile applications, APIs, networks and cloud applications. Lists secure code review and an annual testing program separately.",
            },
          ],
        },
      ],
      cols: 3,
    },
    {
      id: "vp-outcomes",
      head: {
        tag: "Business outcomes",
        heading: "Understand & Evaluate\nYour Security Risks",
        highlightLast: 3,
        subhead: "",
      },
      type: "cards",
      items: [
        {
          icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-4-4\"/>",
          title: "Identify Weaknesses",
          text: "Understand potential vulnerabilities across networks, applications and infrastructure.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
          title: "Validate Findings",
          text: "Use controlled testing to evaluate the potential impact of selected weaknesses.",
        },
        {
          icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
          title: "Assess Applications",
          text: "Examine business applications and services for flaws that could expose sensitive data.",
        },
        {
          icon: "<path d=\"M3 17l6-6 4 4 8-8M15 7h6v6\"/>",
          title: "Guide Improvements",
          text: "Use technical findings and recommendations to guide corrective actions.",
        },
        {
          icon: "<path d=\"M4 20V10M10 20V4M16 20v-7M21 20H3\"/>",
          title: "Plan Security Budgets",
          text: "Direct security spending to the systems and controls that need it most.",
        },
        {
          icon: "<path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><path d=\"M14 3v6h6M8 13h8M8 17h5\"/>",
          title: "Prepare for Audits & Reviews",
          text: "Maintain documented findings for applicable internal, customer and regulatory reviews.",
        },
      ],
    },
    {
      id: "vp-uae",
      head: {
        tag: "Dubai & UAE",
        heading: "VAPT for Businesses in\nDubai & the UAE",
        highlightLast: 4,
        subhead: "",
      },
      type: "text",
      paragraphs: [
        "Businesses across the UAE rely on networks, cloud platforms, business applications and connected IT infrastructure. Security testing can help assess weaknesses in these environments and support better-informed security decisions.",
        "Some regulated and government-related organizations must carry out VAPT to meet UAE cybersecurity requirements. Requirements depend on the organization, sector and relevant regulatory framework.",
      ],
      buttons: [
        {
          text: "Discuss your requirements",
          href: "#vp-quote",
          outline: false,
          hideUrl: true,
        },
      ],
    },
    {
      id: "vp-related",
      head: {
        tag: "Related services",
        heading: "Continuous Protection\nBetween VAPT Engagements",
        highlightLast: 3,
        subhead: "GS IT cybersecurity services that help you monitor threats and manage weaknesses over time.",
      },
      type: "related",
      items: [
        {
          href: "/xdr-solutions-dubai",
          image: "/assets/images/cybersecurity/security-pages/xdr-hero-data-hub.webp",
          title: "XDR Solutions",
          text: "Correlated detection across endpoints, identity, email and cloud.",
        },
        {
          href: "/soc-as-a-service",
          image: "/assets/images/cybersecurity/security-pages/soc-hero-shield.webp",
          title: "Managed SOC & MDR",
          text: "Monitoring, investigation and response support.",
        },
        {
          href: "/vulnerability-management",
          image: "/assets/images/cybersecurity/security-pages/vm-hero-risk-desk.webp",
          title: "Vulnerability Management",
          text: "Find, prioritize and track security weaknesses.",
        },
      ],
    },
    {
      id: "vp-faq",
      head: {
        tag: "FAQs",
        heading: "VAPT\nQuestions",
        highlightLast: 1,
        subhead: "",
        contact: true,
      },
      type: "faq",
      items: [
        {
          question: "What is VAPT in cybersecurity?",
          answer: "VAPT stands for Vulnerability Assessment and Penetration Testing. It combines the identification of security weaknesses with controlled testing of selected vulnerabilities to understand their potential impact.",
        },
        {
          question: "What is the difference between vulnerability assessment and penetration testing?",
          answer: "A vulnerability assessment identifies and prioritizes security weaknesses, often with scanning tools. Penetration testing uses controlled, authorized attacks to confirm which weaknesses can be exploited, and it can reveal flaws that automated scans miss.",
        },
        {
          question: "What systems can be tested through VAPT?",
          answer: "Depending on the agreed scope, VAPT can cover internal and external networks, servers, web applications, mobile applications, APIs, cloud environments and wireless networks.",
        },
        {
          question: "How does a VAPT assessment work?",
          answer: "The engagement begins with scope definition and written authorization. The provider then conducts the agreed testing, validates findings and prepares a report with risk ratings and remediation recommendations.",
        },
        {
          question: "What is included in a VAPT report?",
          answer: "A VAPT report typically includes an executive summary, identified vulnerabilities, risk ratings, technical evidence, potential business impact and recommended corrective actions. Retest results may be included if agreed.",
        },
        {
          question: "How often should a business conduct VAPT?",
          answer: "Frequency depends on the organization’s risk profile, applicable compliance requirements, system changes and security policies. Some frameworks specify assessment intervals or require testing after significant changes.",
        },
        {
          question: "Is VAPT mandatory for businesses in Dubai?",
          answer: "VAPT is mandatory for some organizations in Dubai, but no single rule applies to every business. Dubai government, semi-government and critical infrastructure entities must use providers certified under the DESC Cyber Force program for penetration testing. Financial institutions and other regulated sectors follow their own requirements, which should be confirmed with the relevant regulator.",
        },
        {
          question: "Does GS IT perform VAPT directly?",
          answer: "No, GS IT does not perform VAPT in-house. A specialist third-party provider carries out the testing under a separately agreed engagement. GS IT works with you on the scope, introduces suitable providers and coordinates discussions on timelines, reporting and retesting.",
        },
        {
          question: "What affects the cost and timeline of a VAPT engagement?",
          answer: "Cost and timeline depend on the number and type of systems in scope, such as networks, web or mobile applications, APIs and cloud environments, their size and complexity, whether testing is internal, external or both, and whether retesting is included. Scope is defined first, and the selected provider then confirms the quote and schedule.",
        },
        {
          question: "Is VAPT safe for live business systems?",
          answer: "VAPT can be carried out on live business systems with the right controls, although some tests carry a risk of disruption. Methods, exclusions, timing and escalation contacts are agreed in writing beforehand, which allows higher-risk checks to be limited or scheduled around business operations.",
        },
        {
          question: "How is VAPT different from vulnerability management?",
          answer: "VAPT is a scoped engagement that identifies weaknesses and tests selected ones to show their potential impact. Vulnerability management is an ongoing process of finding, prioritizing and tracking weaknesses over time. Many organizations use VAPT alongside vulnerability management.",
          links: [{ text: "Vulnerability management", href: "/vulnerability-management" }],
        },
      ],
    },
  ],
  cta: {
    id: "vp-quote",
    image: "/assets/images/cybersecurity/security-pages/vapt-assessment-dashboard.webp",
    tag: "Free consultation",
    heading: "Discuss Your VAPT\nRequirements with GS IT",
    highlightLast: 4,
    lead: "Share what you want tested, and GS IT will help you plan a vulnerability assessment and penetration testing engagement with a specialist provider.",
    steps: [
      {
        title: "Tell us what to test",
        text: "Networks, applications, APIs, cloud or Wi-Fi.",
      },
      {
        title: "Define the scope",
        text: "Agree on systems, limits and reporting needs.",
      },
      {
        title: "Explore providers",
        text: "Compare specialists with relevant testing experience.",
      },
    ],
    contacts: [
      {
        href: "{phone_href}",
        text: "{phone}",
      },
      {
        href: "mailto:hello@gs-it.ae",
        text: "hello@gs-it.ae",
      },
    ],
    formTitle: "Request a VAPT Consultation",
    formSub: "Tell us which systems need testing and any deadlines or compliance drivers.",
    select: {
      name: "Service",
      label: "What do you need?",
      empty: "Select a service",
      options: [
        "Network, infrastructure or Wi-Fi testing",
        "Web or mobile application testing",
        "API or cloud testing",
        "Retest after remediation",
        "Other",
      ],
    },
    messageLabel: "What needs testing?",
    messagePlaceholder: "Customer portal, 2 APIs and external network, needed before an audit in…",
    submit: "Submit request",
  },
});

export default data;
