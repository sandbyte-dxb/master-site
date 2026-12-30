// Generated word for word from the design handoff (pages/endpoint-security.html).
// Page content only: meta, OG/Twitter and schema are in ./seo.ts (joined in app/(user)/endpoint-security/page.tsx).
import type { CyberSolutionPage } from "../types";
import { contactData, portfolioData } from "@/app/components/common/data";

// Logo files with empty space around the artwork: a taller box, so they look the same size as the others
const PADDED = "h-[54px] lg:h-[62px] 3xl:h-[72px] max-w-[85%] object-contain mx-auto";

export const data: Omit<CyberSolutionPage, "seo" | "jsonLd"> = {
  slug: "endpoint-security",
  hero: {
     crumbs: [
   {
    label: "Home",
    href: "/"
   },
   {
    label: "Cybersecurity",
    href: "/cyber-security-solutions-dubai"
   },
   {
    label: "Endpoint Security"
   }
  ],
    tag: "Endpoint Security Solution Dubai, UAE · Since 2013",
    heading: "Endpoint Security\nSolutions in Dubai",
    highlightLast: 3,
    description: "GS IT’s advanced endpoint security solutions protect laptops, desktops and servers across the UAE, combining threat prevention and detection in one centrally managed platform.",
    buttons: [
      {
        text: "Explore what we offer",
        href: "#offer",
        outline: false,
        hideUrl: true,
      },
      {
        text: "Talk to security experts",
        href: "#hero-form",
        outline: true,
        hideUrl: true,
      },
    ],
    points: [
      {
        value: `${portfolioData.years}+ years`,
        desc: "Strengthening IT security for UAE businesses",
      },
      {
        value: "15+",
        desc: "Certified cybersecurity engineers",
      },
      {
        value: "EPP & EDR",
        desc: "Threat prevention, detection and response",
      },
      {
        value: "Centralized",
        desc: "Protection and policy control",
      },
    ],
    image: {
      src: "/assets/images/cybersecurity/endpoint-security/endpoint-banner.webp",
      alt: "Laptop protected by endpoint security with connected desktop, tablet, phone and server icons",
      width: 1672,
      height: 941,
    },
    mobbanner: "/assets/images/cybersecurity/endpoint-security/endpoint-mobile-banner.jpeg", // phones: the laptop and its device icons, centered
  },
  sections: [
    {
      id: "wwd",
      type: "deliver",
      head: {
        tag: "What We Do",
        heading: "Endpoint Protection\nDesigned Around Your Business",
        highlightLast: 4,
        subhead: "Laptops, desktops and servers hold the data your business depends on, which makes them a common target for attackers. GS IT delivers endpoint security solutions in Dubai and across the wider UAE that block threats early, flag suspicious activity and give your IT team clear control over company devices.",
      },
      card: {
        icon: "<path d=\"M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z\"/><path d=\"m9 12 2 2 4-4\"/>",
        title: "One Accountable Team",
        muted: "for Endpoint Security",
        text: "Security gaps often appear when audits, licensing and installation are split between vendors. Our endpoint security services keep all three with the same specialists, who find exposed devices, set up the right protection and train your staff before handover. You have a single point of contact throughout and clear ownership at every stage.",
        link: {
          text: "Talk to security experts",
          href: "#hero-form",
          hideUrl: true,
        },
      },
      caption: "How we deliver",
      steps: [
        {
          icon: "<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4V3h6v1M9 10h6M9 14h6M9 18h3\"/>",
          meta: "Step 1",
          title: "Device Assessment",
          text: "We map every laptop, desktop, server and POS terminal, how it connects and what data it accesses.",
        },
        {
          icon: "<path d=\"M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z\"/><path d=\"M9 11h6M9 14h4\"/>",
          meta: "Step 2",
          title: "Policy Configuration",
          text: "Security rules are set according to device use, user roles and access needs.",
        },
        {
          icon: "<path d=\"M12 3v12M7 10l5 5 5-5\"/><path d=\"M4 20h16\"/>",
          meta: "Step 3",
          title: "Agent Deployment",
          text: "Protection is installed across the endpoints in scope, at times agreed with your team.",
        },
        {
          icon: "<path d=\"m2 9 10-5 10 5-10 5L2 9Z\"/><path d=\"M6 11v5c3 2 9 2 12 0v-5\"/>",
          meta: "Step 4",
          title: "Optimization & Handover",
          text: "We fine-tune detection, document the setup and train your IT team to run it.",
        },
      ],
    },
    {
      id: "problem",
      type: "cards",
      variant: "risks",
      head: {
        tag: "The Problem",
        heading: "The Hidden Risks of\nUnsecured Endpoints",
        highlightLast: 2,
        subhead: "Gaps in corporate endpoint security leave growing UAE businesses vulnerable to cyberattacks.",
      },
      items: [
        {
          icon: "<path d=\"M2 8.5a15 15 0 0 1 20 0\"/><path d=\"M5 12a10 10 0 0 1 14 0\"/><path d=\"M8.5 15.5a5 5 0 0 1 7 0\"/><path d=\"M12 19h.01\"/>",
          title: "Unmonitored Off-Site Networks",
          text: "Home Wi-Fi lacks corporate firewalls, which leaves remote laptops exposed to breaches.",
          fix: {
            label: "How we stop it:",
            text: "always-on EPP & EDR agents",
          },
        },
        {
          icon: "<rect x=\"8\" y=\"6\" width=\"8\" height=\"13\" rx=\"4\"/><path d=\"M9 6a3 3 0 0 1 6 0M4 10h4M16 10h4M4 15h4M16 15h4M12 10v9\"/>",
          title: "Fileless & Zero-Day Attacks",
          text: "Threats with no known signature can go undetected by basic antivirus scanning.",
          fix: {
            label: "How we stop it:",
            text: "EDR behavioral detection",
          },
        },
        {
          icon: "<path d=\"M21 12a9 9 0 0 1-15.5 6.2L3 16\"/><path d=\"M3 12A9 9 0 0 1 18.5 5.8L21 8\"/><path d=\"M21 3v5h-5M3 21v-5h5\"/>",
          title: "Exploitable Outdated Software",
          text: "Unpatched software leaves known vulnerabilities open for attackers to exploit.",
          fix: {
            label: "How we stop it:",
            text: "vulnerability & patch management",
          },
        },
        {
          icon: "<circle cx=\"12\" cy=\"5\" r=\"2.5\"/><circle cx=\"5\" cy=\"19\" r=\"2.5\"/><circle cx=\"19\" cy=\"19\" r=\"2.5\"/><path d=\"M12 7.5v4M12 11.5 6.5 17M12 11.5l5.5 5.5\"/>",
          title: "Lateral Network Movement Risks",
          text: "Stolen credentials can let attackers move between systems and reach sensitive data.",
          fix: {
            label: "How we stop it:",
            text: "automated device isolation",
          },
        },
        {
          icon: "<path d=\"M9 2h6v6H9z\"/><rect x=\"7\" y=\"8\" width=\"10\" height=\"14\" rx=\"2\"/><path d=\"M11 4.5h.01M13 4.5h.01\"/>",
          title: "Unregulated Physical Media",
          text: "Infected USB drives can introduce malware without passing through the network firewall.",
          fix: {
            label: "How we stop it:",
            text: "USB & device control policies",
          },
        },
        {
          icon: "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6\"/>",
          title: "Outgrown Legacy Access Controls",
          text: "Local admin rights become harder to control as device numbers and user roles grow.",
          fix: {
            label: "How we stop it:",
            text: "endpoint privilege management",
          },
        },
      ],
    },
    {
      id: "offer",
      type: "cards",
      variant: "caps",
      head: {
        tag: "What We Offer",
        heading: "Endpoint Security Services\nfor Dubai Businesses",
        highlightLast: 3,
        subhead: "Our endpoint protection solutions help businesses prevent attacks, detect threats and control access to devices and data.",
      },
      items: [
        {
          icon: "<path d=\"M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z\"/><path d=\"m9 12 2 2 4-4\"/>",
          title: "Endpoint Protection Platform (EPP)",
          text: "Helps block known and emerging malware before it spreads across business devices.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 12 18 6\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
          title: "Endpoint Detection & Response (EDR)",
          text: "Continuous behavioral tracking flags threats that preventive controls may miss.",
        },
        {
          icon: "<path d=\"M21 12a9 9 0 0 1-15.5 6.2L3 16\"/><path d=\"M3 12A9 9 0 0 1 18.5 5.8L21 8\"/><path d=\"M21 3v5h-5M3 21v-5h5\"/>",
          title: "Vulnerability & Patch Management",
          text: "Scheduled updates help close security gaps before they can be used in an attack.",
        },
        {
          icon: "<path d=\"M9 2h6v6H9z\"/><rect x=\"7\" y=\"8\" width=\"10\" height=\"14\" rx=\"2\"/><path d=\"M11 4.5h.01M13 4.5h.01\"/>",
          title: "Device Control & USB Policies",
          text: "Restricts USB drives and external media to reduce the risk of malware and data loss.",
        },
        {
          icon: "<path d=\"M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z\"/><path d=\"M14 3v5h5\"/><rect x=\"9\" y=\"13\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M10.5 13v-1.5a1.5 1.5 0 0 1 3 0V13\"/>",
          title: "Endpoint Data Loss Prevention (DLP)",
          text: "Helps prevent data leaks by blocking unapproved uploads and file copying.",
        },
        {
          icon: "<circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"m11 12 9-9M17 6l3 3M15 8l2 2\"/>",
          title: "Endpoint Privilege Management",
          text: "Limits administrative rights to reduce unauthorized access and lateral movement.",
        },
      ],
    },
    {
      id: "epp-edr",
      type: "compare",
      head: {
        tag: "EPP vs. EDR",
        heading: "Endpoint Protection vs.\nEndpoint Detection & Response",
        highlightLast: 4,
        subhead: "An endpoint protection platform (EPP) helps prevent malware and other threats using signatures, reputation and behavioral analysis. EDR monitors endpoint activity to detect, investigate and respond to threats that bypass preventive controls. Most businesses benefit from both.",
      },
      caption: "Comparison",
      label: "Endpoint detection and response compared with endpoint protection platform",
      columns: [
        {
          label: "Endpoint Detection & Response (EDR)",
          badge: "Deeper visibility",
          short: "EDR",
        },
        {
          label: "Endpoint Protection Platform (EPP)",
          short: "EPP",
        },
      ],
      rows: [
        {
          label: "Main Purpose",
          values: [
            {
              text: "Detect suspicious activity, investigate attacks and respond.",
            },
            {
              text: "Prevent and block threats.",
            },
          ],
        },
        {
          label: "Devices Covered",
          values: [
            {
              text: "Laptops, desktops, servers and supported mobile devices.",
            },
            {
              text: "Laptops, desktops, servers and supported mobile devices.",
            },
          ],
        },
        {
          label: "Threat Detection",
          values: [
            {
              text: "Analyzes detailed device activity to identify suspicious behavior and attack patterns.",
            },
            {
              text: "Uses signatures, reputation and behavioral analysis.",
            },
          ],
        },
        {
          label: "Malware Protection",
          values: [
            {
              text: "Detects and responds to malware and activity that bypasses preventive controls.",
            },
            {
              text: "Blocks or quarantines malicious files and activity.",
            },
          ],
        },
        {
          label: "Investigation",
          values: [
            {
              text: "Deeper activity records, attack timelines and investigation tools.",
            },
            {
              text: "Usually provides basic alerts and threat details.",
            },
          ],
        },
        {
          label: "Response Actions",
          values: [
            {
              text: "Isolates devices, terminates processes and collects evidence, depending on the product.",
            },
            {
              text: "Blocks files, quarantines threats and stops malicious activity.",
            },
          ],
        },
        {
          label: "Threat Hunting",
          values: [
            {
              text: "Supports searching device activity for hidden threats.",
            },
            {
              text: "Usually limited.",
            },
          ],
        },
        {
          label: "Management Effort",
          values: [
            {
              text: "Benefits from security expertise to investigate and respond effectively.",
            },
            {
              text: "Typically managed by the IT team.",
            },
          ],
        },
        {
          label: "Example",
          values: [
            {
              text: "Investigates how an attack started, finds affected activity and isolates the device.",
            },
            {
              text: "Blocks a malicious downloaded file.",
            },
          ],
        },
      ],
      overlap: {
        title: "Where EPP & EDR Overlap",
        items: [
          "Protect devices and company data",
          "Detect malware, ransomware and suspicious behavior",
          "Use software agents and a central dashboard",
          "Provide alerts, reports and automated actions",
          "Cover devices inside and outside the office",
          "Often combined in one product or subscription",
        ],
      },
    },
    {
      id: "coverage",
      type: "cards",
      variant: "devices",
      head: {
        tag: "Endpoint Coverage",
        heading: "Devices Covered by Our\nEndpoint Security Services",
        highlightLast: 3,
        subhead: "Enterprise endpoint security solutions protect the computers, servers and payment terminals your business relies on, with mobile devices covered where the platform supports them.",
      },
      items: [
        {
          icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"11\" rx=\"1.5\"/><path d=\"M2 19h20\"/>",
          title: "Laptops",
          text: "Security agents help block malware and phishing wherever your team works.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>",
          title: "Desktops & Workstations",
          text: "Central policies keep software patched and restrict USB access.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"13\" width=\"18\" height=\"7\" rx=\"1.5\"/><path d=\"M7 7.5h.01M7 16.5h.01\"/>",
          title: "Servers & Virtual Machines",
          text: "Early detection helps contain ransomware on key systems.",
        },
        {
          icon: "<path d=\"M2 8.5a15 15 0 0 1 20 0\"/><path d=\"M5 12a10 10 0 0 1 14 0\"/><path d=\"M8.5 15.5a5 5 0 0 1 7 0\"/><path d=\"M12 19h.01\"/>",
          title: "Remote & Hybrid Devices",
          text: "Laptops and supported phones are monitored on public Wi-Fi.",
        },
        {
          icon: "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><rect x=\"8\" y=\"6\" width=\"8\" height=\"4\" rx=\".5\"/><path d=\"M8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17h.01M12 17h.01M15.5 17h.01\"/>",
          title: "Point of Sale Systems",
          text: "Application control helps block malware on Windows terminals.",
        },
      ],
    },
    {
      id: "flow",
      type: "steps",
      head: {
        tag: "Operational Flow",
        heading: "How Endpoint Protection\nWorks on Your Devices",
        highlightLast: 4,
        subhead: "Here is how endpoint security works on company devices, from agent deployment to centrally enforced policies.",
      },
      items: [
        {
          number: "01",
          title: "Agent Installed on the Device",
          description: "A lightweight agent connects each device in scope to a central console.",
        },
        {
          number: "02",
          title: "Continuous Activity Monitoring",
          description: "The agent tracks files, processes and network connections on the device.",
        },
        {
          number: "03",
          title: "Threat Detected & Isolated",
          description: "The platform can quarantine malicious files or isolate affected devices.",
        },
        {
          number: "04",
          title: "Policy Enforced Centrally",
          description: "Rules are updated from one console and applied to connected endpoints.",
        },
      ],
    },
    {
      id: "features",
      type: "cards",
      variant: "threats",
      head: {
        tag: "Key Capabilities",
        heading: "Core Endpoint Security\nFeatures We Deliver",
        highlightLast: 3,
        subhead: "Advanced endpoint security goes beyond basic antivirus, giving your IT team greater visibility and control over business devices.",
      },
      items: [
        {
          icon: "<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
          title: "Behavioral Threat Detection",
          text: "Flags unusual activity even when a threat has not been seen before.",
        },
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"13\" y=\"3\" width=\"8\" height=\"5\" rx=\"1.5\"/><rect x=\"13\" y=\"10\" width=\"8\" height=\"11\" rx=\"1.5\"/><rect x=\"3\" y=\"13\" width=\"8\" height=\"8\" rx=\"1.5\"/>",
          title: "Centralized Security Console",
          text: "One dashboard for alerts, policies and endpoint security management.",
        },
        {
          icon: "<path d=\"M13 2 4 14h7l-1 8 9-12h-7l1-8Z\"/>",
          title: "Automated Response Actions",
          text: "Isolates a compromised device when a threat is confirmed, based on your policies.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m5.6 5.6 12.8 12.8\"/>",
          title: "Application Control",
          text: "Blocks unapproved software from installing or running on company devices.",
        },
        {
          icon: "<path d=\"M10 6h11M10 12h11M10 18h11\"/><path d=\"m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17\"/>",
          title: "Patch & Update Visibility",
          text: "Shows exactly which devices are missing critical security updates.",
        },
        {
          icon: "<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4V3h6v1M9 10h6M9 14h6M9 18h3\"/>",
          title: "Audit-Ready Reporting",
          text: "Keeps a clear record of device activity for internal review and compliance.",
        },
      ],
    },
    {
      type: "logos",
      label: "Endpoint Security Partners",
      logoClass: "h-[22px] lg:h-[26px] 3xl:h-[30px] max-w-[68%] object-contain mx-auto",
      logos: [
        { src: "/assets/images/cybersecurity/partner-crowdstrike.svg", alt: "CrowdStrike logo", className: PADDED },
        { src: "/assets/images/partners/microsoft-logo.png", alt: "Microsoft logo" },
        { src: "/assets/images/cybersecurity/partner-sentinelone.svg", alt: "SentinelOne logo", className: PADDED },
        { src: "/assets/images/dlp-solutions/dlp-logo-acronis.webp", alt: "Acronis logo" },
        { src: "/assets/images/partners/palo-alto-networks-logo.png", alt: "Palo Alto Networks logo" },
        { src: "/assets/images/partners/sophos-logo.svg", alt: "Sophos logo" },
      ],
    },
    {
      id: "why",
      type: "cards",
      variant: "roles",
      head: {
        tag: "Why Choose Us",
        heading: "Building Resilient\nEndpoint Architecture",
        highlightLast: 2,
        subhead: "We work with leading endpoint security vendors to give your IT team visibility into device activity and threats across distributed business environments.",
      },
      items: [
        {
          icon: "<circle cx=\"10\" cy=\"8\" r=\"4\"/><path d=\"M3 21a7 7 0 0 1 11-5.7\"/><path d=\"m15 18 2 2 4-4\"/>",
          title: "End-to-End Engineer-Led Delivery",
          text: "Vendor-certified specialists who configure your systems also manage the deployment.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
          title: "Security Scoped to Actual Risks",
          text: "Our endpoint protection solutions are selected by device risk, which avoids unnecessary controls.",
        },
        {
          icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/>",
          title: "Confidential Handling of Device Access",
          text: "Access to endpoint devices and data is limited to authorized engineers working on your project.",
        },
        {
          icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>",
          title: "Minimal-Disruption Endpoint Rollout",
          text: "Endpoint deployments are scheduled around your operating hours to limit business disruption.",
        },
        {
          icon: "<path d=\"M6 3h12v18l-3-2-3 2-3-2-3 2V3Z\"/><path d=\"M9 8h6M9 12h6\"/>",
          title: "Transparent Project Scopes & Pricing",
          text: "The project scope is clearly defined, with set delivery timelines and transparent charges.",
        },
        {
          icon: "<path d=\"m2 9 10-5 10 5-10 5L2 9Z\"/><path d=\"M6 11v5c3 2 9 2 12 0v-5\"/>",
          title: "Structured Handover & User Training",
          text: "Your internal IT team receives full configuration details and training to handle the security tools.",
        },
      ],
    },
    {
      type: "cta",
      id: "contact",
      mobImage: "/assets/images/cybersecurity/endpoint-security/endpoint-cta-mobile.jpeg", // phones only: a wider photo with all three people
      tag: "Get Started",
      heading: "Ready to Unify Your Endpoint Defense\nUnder One Console?",
      highlightLast: 3,
      text: "Tell us how your team works and where your devices connect. We will deliver an endpoint protection service customized to your setup.",
      button: {
        text: "Connect with us",
        href: "#hero-form",
        hideUrl: true,
      },
      checks: [
        "Assessment before any rollout",
        "Policies mapped to real device use",
        "Configurations that scale with your business",
        "Clear updates at each project stage",
      ],
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Common Questions on\nEndpoint Security Solutions",
        highlightLast: 3,
        subhead: "",
      },
      items: [
        {
          question: "What is endpoint security and why does my business need it?",
          answer: "Endpoint security is the practice of protecting laptops, desktops and servers from malware and unauthorized access. Endpoint protection for business matters because any device connected to your network is a possible entry point for attackers. Businesses evaluating endpoint security solutions in Dubai typically handle client data or financial records, where a single infected device could trigger a companywide breach.",
        },
        {
          question: "What is the difference between an endpoint security solution and a firewall?",
          answer: "A firewall filters network traffic between trusted and untrusted networks. Endpoint protection helps secure the device itself, including when it connects from home, a hotel or a public Wi-Fi network. Most businesses use both, because network firewalls can only inspect traffic routed through them, while endpoint agents can monitor activity on the device.",
          links: [{ text: "firewall", href: "/next-generation-firewall" }],
        },
        {
          question: "What types of devices need endpoint protection?",
          answer: "Endpoint protection services focus on laptops, desktops and the servers running your core applications, including virtual machines. Windows-based point of sale terminals count too, since they handle payment data. Smartphones and tablets can also be covered where the chosen platform supports iOS and Android. Mobile device management (MDM) works alongside this: it controls device settings, apps and access, while endpoint security detects threats.",
          links: [{ text: "Mobile device management (MDM)", href: "/device-management-solutions" }],
        },
        {
          question: "Does endpoint security slow down employee devices?",
          answer: "Modern business endpoint security tools run as lightweight background agents built to use minimal memory and processing power. Employees rarely notice a difference during normal daily tasks. Occasional scans or updates may cause brief slowdowns, but these can be scheduled to avoid disrupting active work hours.",
        },
        {
          question: "How does endpoint detection and response differ from standard antivirus?",
          answer: "Endpoint detection and response (EDR) continuously records device activity, while standard antivirus mainly scans files to block known malware. The recorded activity helps security teams identify attacks that basic scanning misses and trace how an intrusion happened. Standard antivirus usually provides far less detail for this type of investigation.",
        },
        {
          question: "Can endpoint security services cover remote and personal devices?",
          answer: "Yes. Cloud-managed endpoint agents stay active wherever a device connects, so remote laptops on home or hotel Wi-Fi get the same threat detection and policy enforcement as devices in the office. For personal (BYOD) devices, lightweight endpoint security apps detect threats and protect work access, with privacy controls that limit what the company can see. Exact device scope and boundaries are mapped out during the initial assessment before deployment begins.",
        },
        {
          question: "What should businesses look for in an endpoint protection platform?",
          answer: "Look for real-time threat detection, centralized management and support for every device type your team uses. A strong endpoint protection platform should also include reporting that makes audits straightforward. Most endpoint security companies list similar features, which makes it important to compare each platform against your devices, risks and budget.",
        },
        {
          question: "How are endpoint security services different from network security?",
          answer: "Network security protects the infrastructure and connections that data travels through, such as routers, switches and internal links. Endpoint protection secures the individual devices, regardless of which network they use. This makes endpoint security solutions especially useful for distributed teams that work outside the office.",
        },
        {
          question: "Do small businesses need enterprise-grade endpoint security services?",
          answer: "Not always to the same extent as a large company, but the core protections still matter because small businesses face many of the same attacks. Enterprise endpoint security solutions can usually be scaled to a smaller device count and budget. Endpoint security for enterprise networks relies on similar controls, while the right scope for your business depends on your devices, the data they hold and any compliance requirements.",
        },
        {
          question: "How long does it take to roll out endpoint protection across a company?",
          answer: "A typical rollout takes one to three weeks for a small or mid-sized office, while larger or multi-site deployments take longer. The timeline depends on how many devices are involved and how they are currently managed. Discovery and policy design happen first, and detection rules are fine-tuned after deployment to limit disruption to daily work.",
        },
        {
          question: "What is the difference between EPP and EDR?",
          answer: "An endpoint protection platform (EPP) helps prevent threats by blocking malicious files and activity on the device. Endpoint detection and response (EDR) records detailed device activity to spot suspicious behavior, investigate how an attack started and respond by isolating devices. Many vendors offer both under a single license.",
        },
        {
          question: "Is endpoint security the same as mobile device management (MDM)?",
          answer: "No. Endpoint security protects the device by preventing, detecting and responding to threats. Mobile device management configures, manages and controls company devices through enrollment, app deployment, security policies and remote wipe. In simple terms, endpoint security protects the device and MDM manages it.",
        },
      ],
    },
  ],
  contact: {
    tag: "Contact Us",
    heading: "Protect Every Endpoint\nBefore Threats Spread",
    text: "Share details of your laptops, desktops, servers and mobile devices. Our engineers will map your risks and recommend the right mix of EPP and EDR.",
    contacts: [
      {
        label: "Call us",
        text: contactData.phone,
        href: contactData.phoneHref,
      },
      {
        label: "Email us",
        text: contactData.email,
        href: contactData.emailHref,
      },
    ],
    formId: "hero-form",
    formTitle: "Talk to Security Experts",
    formSub: "Tell us about your devices and an engineer will reach out.",
    formSubAsParagraph: true, // the line under the form title is a <p>, outside the h3
    select: {
      name: "devices",
      label: "Number of devices",
      options: ["1–25", "26–100", "101–500", "501+", "Not sure"],
    },
    submit: "Submit request",
  },
};
