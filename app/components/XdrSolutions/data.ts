import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { CyberPageData } from "@/app/components/CyberServices/types";

// Page content for /xdr-solutions-dubai. Head tags and JSON-LD are in ./seo.ts.
// fillPortfolio fills the {phone} / {phone_href} tokens.
const data = fillPortfolio<CyberPageData>({
  slug: "xdr-solutions-dubai",
  hero: {
    tag: "Extended Detection & Response · Dubai & UAE",
    heading: "XDR Solutions for Connected\nThreat Detection",
    highlightLast: 2,
    subheading: "Connect security signals. Investigate incidents. Coordinate response.",
    description: "With XDR solutions from GS IT, security teams in Dubai and across the UAE can trace a threat across devices, accounts, email and cloud services through one investigation.",
    backgroundImage: "/assets/images/cybersecurity/security-pages/xdr-hero-data-hub.webp",
    backgroundImageAlt: "XDR hub connecting endpoint, identity, email, network and cloud security signals",
    mobbanner: "/assets/images/cybersecurity/security-pages/mob-xdr-hero-data-hub.webp",
    mobbannerAlt: "XDR hub connecting endpoint, identity, email, network and cloud security signals",
    buttons: [
      {
        text: "Compare platform options",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#xd-platforms",
        hideUrl: true,
      },
      {
        text: "Talk to XDR experts",
        icon: "ArrowRight",
        bgButton: "bg-white",
        dark: false,
        href: "#xd-quote",
        hideUrl: true,
      },
    ],
    points: [
      {
        value: "14+ years",
        desc: "Securing UAE businesses",
      },
      {
        value: "15+",
        desc: "Certified security engineers",
      },
      {
        value: "Multi-brand",
        desc: "XDR platform options",
      },
      {
        value: "24/7",
        desc: "Managed SOC option",
      },
    ],
  },
  sections: [
    {
      id: "xd-overview",
      head: {
        tag: "XDR overview",
        heading: "What Is Extended Detection\n& Response (XDR)?",
        highlightLast: 3,
        subhead: "Extended Detection and Response (XDR) connects security signals from different systems so teams can investigate a threat as one incident rather than separate alerts.",
      },
      type: "overview",
      paragraphs: [
        "GS IT connects XDR to supported endpoint, email and identity tools across your environment. When an alert appears, analysts can investigate where the threat started, which users are affected and whether a device should be isolated from the network.",
      ],
      list: [
        {
          n: "01",
          kicker: "What it is used for",
          title: "Detect & Investigate Cross-Environment Threats",
          text: "Helps security teams identify threats that may involve more than one device, account, application or infrastructure layer.",
        },
        {
          n: "02",
          kicker: "How it helps",
          title: "Bring Related Security Activity Together",
          text: "Gives analysts one place to follow an attack across systems and accounts, with less switching between security consoles.",
        },
      ],
      image: {
        src: "/assets/images/cybersecurity/security-pages/xdr-incident-dashboard.webp",
        alt: "XDR incident dashboard correlating alerts from email, endpoint and identity into one incident",
        width: 1600,
        height: 874,
      },
      // below 1024px the photo sits under the text: a lower height, close to the screenshot's own shape
      imageBoxClass: "max-lg:h-[220px] sm:max-lg:h-[300px] md:max-lg:h-[340px]",
    },
    {
      id: "xd-signals",
      head: {
        tag: "Connected security signals",
        heading: "Which Security Areas\nCan XDR Connect?",
        highlightLast: 3,
        subhead: "XDR can correlate activity across multiple security layers, depending on the platform, integrations and licensed modules.",
      },
      note: "The available data sources and response actions vary by XDR product, configuration, connector support and licensing.",
      type: "cards",
      items: [
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>",
          title: "Endpoints",
          text: "Laptops, desktops and servers report running processes, file changes and malware alerts that can reveal early compromise.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21v-1a8 8 0 0 1 16 0v1\"/>",
          title: "Identities",
          text: "Unusual sign-ins, failed login attempts and privilege changes can show that an account has been misused or taken over.",
        },
        {
          icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 6 9-6\"/>",
          title: "Email",
          text: "Connecting phishing messages, harmful links and unsafe attachments to their recipients shows who may be at risk.",
        },
        {
          icon: "<rect x=\"9\" y=\"2\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7v5M5 17v-3h14v3\"/>",
          title: "Networks",
          text: "Firewall events and traffic records point to unexpected connections, data transfers or movement between internal systems.",
        },
        {
          icon: "<path d=\"M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 8a4.5 4.5 0 0 1-.5 10z\"/>",
          title: "Cloud Services",
          text: "Audit logs and workload alerts help teams spot risky configuration changes and unauthorized activity in the cloud.",
        },
        {
          icon: "<rect x=\"4\" y=\"4\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"4\" y=\"14\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"6\" height=\"6\" rx=\"1\"/>",
          title: "SaaS Applications",
          text: "With supported connectors, activity in applications such as Microsoft 365 adds evidence of suspicious file access or sharing.",
        },
      ],
    },
    {
      id: "xd-how",
      head: {
        tag: "Operational flow",
        heading: "How XDR Works",
        highlightLast: 1,
        subhead: "XDR turns large volumes of security data into incidents that analysts can prioritize and act on.",
      },
      type: "steps",
      items: [
        {
          number: "01",
          title: "Collect Security Signals",
          description: "Gather telemetry and alerts from supported endpoint, identity, email, network and cloud sources.",
        },
        {
          number: "02",
          title: "Correlate Security Events",
          description: "Match events by user, device and time to find activity that may belong to one security incident.",
        },
        {
          number: "03",
          title: "Investigate the Incident",
          description: "Review the timeline to confirm affected users and systems and see how far the threat has spread.",
        },
        {
          number: "04",
          title: "Coordinate Response",
          description: "Contain or remediate the threat with approved actions supported by the product and permissions.",
        },
      ],
      proc: {
        image: {
          src: "/assets/images/cybersecurity/security-pages/xdr-analyst-office.webp",
          alt: "Security analyst reviewing a correlated incident on an XDR console",
          width: 1386,
          height: 1135,
        },
        // below 1024px the photo sits above the text: phones show almost the whole photo (up to 320px tall),
        // larger screens a 16:9 crop from the bottom, so the head and the full monitor stay in view
        imageClass: "max-lg:h-auto max-lg:min-h-0 max-lg:flex-none max-lg:object-top max-sm:aspect-[5/4] max-sm:max-h-[320px] sm:max-lg:aspect-[16/9]",
        caption: "Analysts review connected alerts in one incident view",
        title: "Need help planning your XDR deployment?",
        titleAs: "p",
        text: "GS IT reviews the security tools you already use and explains the integrations, licenses and permissions an XDR deployment would require.",
        buttons: [
          {
            text: "Discuss your requirements",
            href: "#xd-quote",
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
          "List the security tools already in use",
          "Check connector and licensing fit",
          "Agree who approves response actions",
          "Plan who runs the platform",
        ],
      },
    },
    {
      id: "xd-capabilities",
      head: {
        tag: "Core XDR Capabilities",
        heading: "Better Visibility for\nSecurity Investigations",
        highlightLast: 2,
        subhead: "XDR adds context from supported tools to related alerts, which makes it easier to judge what happened and decide how to respond.",
      },
      type: "cards",
      items: [
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 12l6-6M12 3v3M12 12a4 4 0 1 0 4 4\"/>",
          title: "Cross-Layer Detection",
          text: "Identify suspicious activity across connected endpoints, identities, email, networks and cloud services.",
        },
        {
          icon: "<path d=\"M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1\"/><path d=\"M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1\"/>",
          title: "Alert Correlation",
          text: "Group related alerts and activity in a consolidated incident view that shows how the events are connected.",
        },
        {
          icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-4-4\"/>",
          title: "Incident Investigation",
          text: "Give analysts broader context to understand affected systems, accounts and event relationships.",
        },
        {
          icon: "<path d=\"M5 21V4M5 4h11l-2 4 2 4H5\"/>",
          title: "Threat Prioritization",
          text: "Help teams address the most serious incidents first, based on severity, affected assets and threat intelligence.",
        },
        {
          icon: "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>",
          title: "Automated Investigation",
          text: "Run configured workflows that add context to alerts and complete routine investigation steps automatically.",
        },
        {
          icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
          title: "Response & Containment",
          text: "Support approved actions, such as disabling an account or blocking a malicious file, where the platform and permissions allow.",
        },
      ],
    },
    {
      id: "xd-platforms",
      head: {
        tag: "Vendor Options",
        heading: "Compare XDR Platforms\nfor Your UAE Business",
        highlightLast: 4,
        subhead: "GS IT supplies and configures XDR platforms from established security vendors, with guidance on licensing and integrations.",
      },
      note: "",
      type: "providers",
      cards: [
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-sophos.webp",
            alt: "Sophos logo",
            width: 376,
            height: 36,
          },
          vendor: "Sophos",
          title: "Sophos XDR",
          href: "/store/endpoint-security/sophos/xdr",
          blocks: [
            {
              text: "Combines signals from Sophos and supported third-party endpoint, firewall, identity, email and cloud tools to support investigation and response.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-microsoft-defender.webp",
            alt: "Microsoft Defender logo",
            width: 72,
            height: 36,
          },
          vendor: "Microsoft",
          title: "Microsoft Defender XDR",
          href: "/microsoft-defender",
          blocks: [
            {
              text: "Correlates signals from licensed Defender products across endpoints, identities, email and cloud apps, with automated response on eligible plans.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-crowdstrike.webp",
            alt: "CrowdStrike logo",
            width: 81,
            height: 36,
          },
          vendor: "CrowdStrike",
          title: "Falcon Insight XDR",
          href: "/crowdstrike-partner-dubai",
          blocks: [
            {
              text: "Adds identity, cloud, mobile and supported third-party data to Falcon endpoint detection and response for investigation and containment.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/cybersecurity/security-pages/logo-cortex.webp",
            alt: "Cortex by Palo Alto Networks logo",
            width: 213,
            height: 36,
          },
          vendor: "Palo Alto Networks",
          title: "Cortex XDR",
          href: "/palo-alto-networks-partner-dubai",
          blocks: [
            {
              text: "Links endpoint data with supported network, cloud, identity and email signals to help analysts investigate incidents and coordinate response.",
            },
          ],
        },
      ],
    },
    {
      id: "xd-selection",
      head: {
        tag: "Platform selection",
        heading: "Choosing an XDR Platform\nfor Your Environment",
        highlightLast: 3,
        subhead: "An XDR platform performs best when it connects to the systems you already run and suits the way your team responds to incidents. Reviewing integrations, licensing and responsibilities early reduces the risk of coverage gaps after deployment.",
      },
      type: "numbered",
      items: [
        {
          title: "Review Existing Security Tools",
          text: "Identify your current endpoint, firewall, identity, email and cloud security products before evaluating integrations.",
        },
        {
          title: "Check Connector Coverage",
          text: "Confirm which data sources are supported and whether connectors provide visibility only or also enable response actions.",
        },
        {
          title: "Confirm Licensing & Modules",
          text: "Check the product plan, add-on modules and any separate licenses, along with the devices and cloud workloads they cover.",
        },
        {
          title: "Define Response Permissions",
          text: "Agree which actions can be automated, which require analyst approval and who is authorized to initiate containment.",
        },
        {
          title: "Assess Investigation Needs",
          text: "Consider incident correlation, investigation context, alert prioritization and the workflows your security team needs.",
        },
        {
          title: "Plan for Operations",
          text: "Consider who will monitor incidents, investigate findings, manage integrations and coordinate remediation.",
        },
      ],
    },
    {
      id: "xd-compare",
      head: {
        tag: "Security Approaches Compared",
        heading: "How XDR Fits with\nEDR, MDR & SIEM",
        highlightLast: 4,
        subhead: "These security approaches can work together, but they address different parts of threat detection and response.",
      },
      type: "define",
      items: [
        {
          highlight: false,
          acronym: "EDR",
          title: "Endpoint Detection & Response",
          text: "Focuses on detecting, investigating and responding to suspicious activity on endpoints such as laptops and servers.",
        },
        {
          highlight: true,
          acronym: "XDR",
          title: "Extended Detection & Response",
          text: "Expands detection and investigation across multiple supported security layers, correlating related activity into incidents.",
        },
        {
          highlight: false,
          acronym: "MDR",
          title: "Managed Detection & Response",
          text: "An external security team monitors alerts, investigates threats and supports response, often using EDR or XDR technology.",
        },
        {
          highlight: false,
          acronym: "SIEM",
          title: "Security Information & Event Management",
          text: "Collects and analyzes security logs and events from connected sources to support monitoring, correlation, investigation and reporting.",
        },
      ],
      duo: [
        {
          title: "How They Can Work Together",
          text: "An in-house team can run EDR or XDR, while the managed SOC or MDR service from GS IT adds monitoring support when internal capacity is limited.",
        },
        {
          title: "Define the Required Outcome",
          text: "Choose based on the need for endpoint detection and response, cross-layer threat correlation, managed response or centralized log analysis.",
        },
      ],
    },
    {
      id: "xd-related",
      head: {
        tag: "Beyond XDR",
        heading: "Related\nSecurity Services",
        highlightLast: 2,
        subhead: "GS IT also helps businesses monitor threats, find weaknesses and test their security controls.",
      },
      type: "related",
      items: [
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
        {
          href: "/vapt-testing-services",
          image: "/assets/images/cybersecurity/security-pages/vapt-assessment-dashboard.webp",
          title: "VAPT Services",
          text: "Authorized testing of networks, apps and APIs.",
        },
      ],
    },
    {
      id: "xd-faq",
      head: {
        tag: "FAQs",
        heading: "XDR Solutions\nQuestions",
        highlightLast: 1,
        subhead: "",
      },
      type: "faq",
      items: [
        {
          question: "What is XDR in cybersecurity?",
          answer: "Extended Detection and Response (XDR) helps security teams detect and investigate threats that span endpoints, identities, email, networks or cloud services. “Extended” refers to coverage beyond endpoints, which gives analysts a wider view of how an attack develops.",
        },
        {
          question: "How does XDR work?",
          answer: "XDR works by collecting telemetry from supported security tools, linking events that may belong to the same attack and presenting them to analysts as one incident. Response actions can run automatically or after approval, depending on the platform and its configuration.",
        },
        {
          question: "What is the difference between EDR and XDR?",
          answer: "EDR focuses on detecting and responding to threats on endpoints. XDR extends correlation and investigation across additional supported sources such as identity, email, network and cloud services.",
          links: [{ text: "EDR", href: "/endpoint-security" }],
        },
        {
          question: "What is the difference between XDR and MDR?",
          answer: "XDR is a technology approach that correlates security signals across supported sources. MDR is a managed service in which security specialists monitor, investigate and respond to threats. An MDR provider may use an XDR platform as part of service delivery.",
          links: [{ text: "An MDR provider may use an XDR platform", href: "/soc-as-a-service" }],
        },
        {
          question: "Which security sources can XDR connect?",
          answer: "Depending on the platform, connectors and licensed modules, XDR may correlate signals from endpoints, identities, email, networks (including firewalls), cloud services and SaaS applications.",
          links: [{ text: "firewalls", href: "/next-generation-firewall" }],
        },
        {
          question: "Can XDR automatically contain threats?",
          answer: "Some XDR products support automated investigation and response actions, such as isolating an affected device. Available actions depend on the product, configuration, integrations, licensing and granted permissions.",
        },
        {
          question: "Which XDR solution is suitable for my business?",
          answer: "The suitable solution depends on your existing security tools, required data sources, current endpoint platform, integrations, licensing and response requirements. Review the capabilities and supported connectors of each platform before selection.",
        },
        {
          question: "Does XDR replace a SIEM platform?",
          answer: "Not necessarily. XDR focuses on correlating and investigating security activity across supported sources. SIEM platforms provide broader log collection, analysis, correlation and reporting capabilities. Some products overlap, and the right architecture depends on operational and compliance requirements.",
        },
        {
          question: "Is XDR suitable for small and medium-sized businesses?",
          answer: "XDR can suit small and medium-sized businesses that need visibility beyond their endpoints. The appropriate option depends on the size and complexity of the environment, existing tools, licensing costs and who will operate the platform.",
        },
        {
          question: "What should I check before choosing an XDR platform?",
          answer: "Review connector availability, supported workloads, licensing, response capabilities, integration requirements, data retention and the operational skills needed to investigate and respond to incidents.",
        },
      ],
    },
  ],
  cta: {
    id: "xd-quote",
    image: "/assets/images/cybersecurity/security-pages/xdr-hero-data-hub.webp",
    tag: "Free consultation",
    heading: "Strengthen Your Defenses\nwith Connected XDR",
    highlightLast: 3,
    lead: "Discuss your existing security platforms, required integrations and threat investigation needs. GS IT can help you understand the XDR options relevant to your environment.",
    steps: [
      {
        title: "Share your security stack",
        text: "Endpoint, firewall, identity, email and cloud tools you use today.",
      },
      {
        title: "Requirements review",
        text: "We map the data sources, integrations and response needs.",
      },
      {
        title: "Platform options",
        text: "A shortlist of XDR options that fit your environment.",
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
    formTitle: "Discuss Your XDR Requirements",
    formSub: "Share a few details about your current setup, and our team will recommend suitable XDR options.",
    select: {
      name: "Service",
      label: "What do you need?",
      empty: "Select a service",
      options: [
        "XDR platform selection",
        "XDR with managed SOC or MDR",
        "Replace or extend existing EDR",
        "Other",
      ],
    },
    messageLabel: "Tell us about your environment",
    messagePlaceholder: "About 250 endpoints, Microsoft 365, FortiGate firewalls, current EDR is…",
    submit: "Submit request",
  },
});

export default data;
