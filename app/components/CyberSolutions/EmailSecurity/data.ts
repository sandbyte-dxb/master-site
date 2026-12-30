// Generated word for word from the design handoff (pages/email-security.html).
// Page content only: meta, OG/Twitter and schema are in ./seo.ts (joined in app/(user)/email-security/page.tsx).
import type { CyberSolutionPage } from "../types";
import { partnerLogo } from "../shared/network-security-shared";
import { contactData, portfolioData } from "@/app/components/common/data";

export const data: Omit<CyberSolutionPage, "seo" | "jsonLd"> = {
  slug: "email-security",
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
    label: "Email Security"
   }
  ],
    tag: "Anti-Phishing & Email Protection · Dubai & UAE",
    heading: "Email Security\nSolutions in Dubai",
    highlightLast: 3,
    description: "GS IT delivers layered email security solutions across the UAE that help block advanced phishing, identity impersonation and ransomware before they reach employee inboxes.",
    buttons: [
      {
        text: "Explore email security",
        href: "#offer",
        outline: false,
        hideUrl: true,
      },
      {
        text: "Book a consultation",
        href: "#hero-form",
        outline: true,
        hideUrl: true,
      },
    ],
    points: [
      {
        value: `${portfolioData.years}+ years`,
        desc: "UAE IT experience",
      },
      {
        value: `${portfolioData.cybersecurity_engineers}+`,
        desc: "Certified Cybersecurity engineers",
        links: [{ text: "Cybersecurity", href: "/cyber-security-solutions-dubai" }],
      },
      {
        value: "Multi-layer",
        desc: "Threat protection for email",
      },
      {
        value: "Two-way",
        desc: "Inbound and outbound email filtering",
      },
    ],
    image: {
      src: "/assets/images/cybersecurity/email-security/email-banner.webp",
      alt: "Laptop showing a protected email with blocked phishing, impersonation and suspicious message alerts",
      width: 1672,
      height: 941,
    },
  },
  sections: [
    {
      type: "bento",
      head: {
        tag: "Overview",
        heading: "Email Protection Against\nTargeted Mailbox Attacks",
        highlightLast: 3,
        subhead: "Email remains a major entry point for cyberattacks, including phishing, malicious attachments, business email compromise and domain spoofing.",
      },
      items: [
        {
          icon: "<path d=\"M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8\"/><path d=\"m3 7 9 6 9-6\"/><path d=\"M19 15v3M19 21v.01\"/>",
          tag: "Threat 01",
          title: "Phishing",
          text: "Fake emails direct staff to lookalike login pages that capture their passwords.",
          fix: {
            label: "How we stop it:",
            text: "AI anti-phishing detection",
          },
        },
        {
          icon: "<path d=\"M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z\"/><path d=\"M14 3v5h5\"/><path d=\"M12 12v4M12 18.5v.01\"/>",
          tag: "Threat 02",
          title: "Malicious Attachments",
          text: "A file that looks like a routine invoice releases ransomware when it is opened.",
          fix: {
            label: "How we stop it:",
            text: "attachment sandboxing",
          },
        },
        {
          icon: "<path d=\"M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z\"/><path d=\"M8 11h8M8 14h5\"/>",
          tag: "Our Solution",
          solution: true,
          title: "Layered Protection Against Email Threats",
          muted: "",
          text: "We add a managed security layer to your existing mail setup. Our team runs it for you, so your staff have nothing extra to manage.",
          list: [
            "Works with Microsoft 365, Google Workspace and Exchange",
            "Inbound email scanned for phishing, malware and impersonation",
            "Monitored and tuned by UAE engineers",
          ],
          dark: true,
        },
        {
          icon: "<circle cx=\"9\" cy=\"9\" r=\"6\"/><path d=\"M15.5 9.5A6 6 0 1 1 9.5 15.5\"/>",
          tag: "Threat 03",
          title: "Business Email Compromise (BEC)",
          text: "A scammer poses as your CEO or a supplier and asks finance to pay a fake invoice.",
          fix: {
            label: "How we stop it:",
            text: "impersonation and lookalike domain checks",
          },
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>",
          tag: "Threat 04",
          title: "Domain Spoofing",
          text: "Attackers forge your domain to send fraudulent emails to your customers.",
          fix: {
            label: "How we stop it:",
            text: "SPF, DKIM and DMARC enforcement",
          },
        },
      ],
    },
    {
      type: "stats",
      head: {
        tag: "Email Risk in Numbers",
        heading: "What an Unprotected Inbox\nCosts Businesses",
        highlightLast: 2,
        subhead: "Email threats create measurable financial and operational risks for businesses in the UAE and worldwide.",
      },
      items: [
        {
          value: "$123K",
          label: "Average reported loss per BEC complaint",
          source: "The FBI’s 2025 IC3 Annual Report recorded approximately $3.047 billion in BEC losses across 24,768 complaints.",
          dark: true,
        },
        {
          value: "85%",
          label: "UAE organizations targeted by BEC attacks in 2023",
          source: "Proofpoint’s 2024 State of the Phish report recorded a rise from 66% in 2022, based on a survey of organizations in the country.",
        },
        {
          value: "92%",
          label: "Surveyed UAE organizations affected by successful phishing",
          source: "Proofpoint’s 2024 State of the Phish report found that 92% of surveyed UAE organizations experienced at least one successful phishing attack in 2023.",
        },
        {
          value: "34%",
          label: "Companies facing account takeover incidents each month",
          source: "Barracuda’s 2026 Email Threats Report found that 34% of companies experience at least one account takeover incident every month.",
        },
        {
          value: "1 in 3",
          label: "Emails were malicious or unwanted spam",
          source: "Analysis of more than 3.1 billion emails for Barracuda’s 2026 report classed one in three as malicious or unwanted spam.",
        },
        {
          value: "56%",
          label: "Malicious Microsoft 365 documents containing QR codes",
          source: "In the same 2026 Barracuda research, 56% of malicious Microsoft 365 documents contained QR codes leading to phishing websites.",
        },
      ],
    },
    {
      id: "offer", // read by the Service schema in ./seo.ts
      type: "cards",
      variant: "caps",
      head: {
        tag: "Our Email Security Solutions",
        heading: "A Complete Email\nProtection Architecture",
        highlightLast: 2,
        subhead: "Our email security solutions combine detection, authentication, encryption and policy controls to help reduce exposure across inbound and outbound email.",
      },
      items: [
        {
          icon: "<path d=\"M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z\"/><path d=\"M8 11h8M8 14h5\"/>",
          title: "Email Security Gateway",
          text: "Our email gateway solution filters inbound and outbound traffic, strengthening email server security and reducing the threats that reach your users.",
        },
        {
          icon: "<path d=\"M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8\"/><path d=\"m3 7 9 6 9-6\"/><path d=\"M19 15v3M19 21v.01\"/>",
          title: "Anti-Phishing Detection",
          text: "AI models help detect new and targeted phishing campaigns that signature-based filters miss.",
        },
        {
          icon: "<circle cx=\"9\" cy=\"8\" r=\"4\"/><path d=\"M2 21a7 7 0 0 1 14 0\"/><path d=\"m17 8 4 4M21 8l-4 4\"/>",
          title: "BEC & Impersonation Defense",
          text: "Header analysis and lookalike domain detection flag executive impersonation and vendor fraud attempts.",
        },
        {
          icon: "<path d=\"M21 8 12 3 3 8v8l9 5 9-5V8Z\"/><path d=\"m3 8 9 5 9-5M12 13v8\"/>",
          title: "Attachment Sandboxing",
          text: "Suspicious files are opened in an isolated environment to check for ransomware hidden in documents and archives.",
        },
        {
          icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/><path d=\"M12 14v3\"/>",
          title: "Email Encryption Solutions",
          text: "TLS protects supported mail connections in transit, while S/MIME or policy-based encryption helps protect sensitive messages and supports applicable compliance requirements.",
        },
        {
          icon: "<path d=\"m9 12 2 2 4-4\"/><path d=\"M12 3l2.4 1.8 3 .1.9 2.8 2.4 1.8-.9 2.9.9 2.9-2.4 1.8-.9 2.8-3 .1L12 21l-2.4-1.8-3-.1-.9-2.8-2.4-1.8.9-2.9-.9-2.9 2.4-1.8.9-2.8 3-.1Z\"/>",
          title: "SPF / DKIM / DMARC Enforcement",
          text: "Domain authentication helps receiving mail systems identify and reject or quarantine unauthorized use of your domain, reducing direct domain spoofing.",
        },
        {
          icon: "<path d=\"M22 2 11 13\"/><path d=\"M22 2 15 22l-4-9-9-4 20-7Z\"/>",
          title: "Outbound DLP",
          text: "Policy rules scan outgoing emails for sensitive data, triggering blocks to prevent accidental leakage.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"5\" rx=\"1\"/><path d=\"M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9\"/><path d=\"M10 13h4\"/>",
          title: "Email Continuity & Archiving",
          text: "Continuity helps maintain email access during an outage, while optional archiving retains messages under your retention policies.",
        },
        {
          icon: "<path d=\"M3 3v18h18\"/><path d=\"m7 15 4-4 3 3 6-6\"/>",
          title: "Threat Monitoring & Reporting",
          text: "Dashboards and automated reports show IT teams blocked attacks, targeted users and policy activity.",
        },
      ],
    },
    {
      type: "cards",
      variant: "threats",
      head: {
        tag: "Attack Coverage",
        heading: "Threats Our Email Security\nSolutions Are Built to Stop",
        highlightLast: 5,
        subhead: "Spam, credential theft and payment fraud use different techniques and need different detection methods. GS IT brings these controls together using email security software from established vendors.",
      },
      items: [
        {
          icon: "<path d=\"M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8\"/><path d=\"m3 7 9 6 9-6\"/><path d=\"M19 15v3M19 21v.01\"/>",
          title: "Phishing & Spear Phishing",
          text: "Impersonated senders that look legitimate trick staff into handing over their login credentials.",
          fix: {
            label: "Our protection:",
            text: "sender and content analysis",
          },
        },
        {
          icon: "<circle cx=\"9\" cy=\"9\" r=\"6\"/><path d=\"M15.5 9.5A6 6 0 1 1 9.5 15.5\"/>",
          title: "Business Email Compromise (BEC)",
          text: "Fraudsters pose as executives or suppliers to divert payments to accounts they control.",
          fix: {
            label: "Our protection:",
            text: "impersonation and domain checks",
          },
        },
        {
          icon: "<path d=\"M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z\"/><path d=\"M14 3v5h5\"/><path d=\"M12 12v4M12 18.5v.01\"/>",
          title: "Ransomware via Attachments",
          text: "An infected invoice or document installs ransomware on the device once it is opened.",
          fix: {
            label: "Our protection:",
            text: "file testing before delivery",
          },
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>",
          title: "Domain Spoofing",
          text: "Forged sender addresses make attacker emails look like they come from your own company.",
          fix: {
            label: "Our protection:",
            text: "domain policy enforcement",
          },
        },
        {
          icon: "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>",
          title: "Post-Delivery Malicious Links",
          text: "URLs that look safe at delivery are weaponized later, after filters have already passed them.",
          fix: {
            label: "Our protection:",
            text: "time-of-click link checks",
          },
        },
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><path d=\"M14 14h3v3M21 14v.01M17 21h4v-4M14 18v3\"/>",
          title: "QR Code Phishing (Quishing)",
          text: "QR code images hide malicious links that text-based filters cannot read.",
          fix: {
            label: "Our protection:",
            text: "QR code image scanning",
          },
        },
      ],
    },
    {
      type: "compare",
      head: {
        tag: "Solution Comparison",
        heading: "Managed Email Security vs.\nDefault Platform Baselines",
        highlightLast: 3,
        subhead: "Built-in filtering handles common spam, while its protection against targeted attacks depends on your license and settings. As a specialist email security provider, GS IT adds expert configuration, monitoring and policy updates.",
      },
      caption: "Capability",
      label: "GS IT Managed Email Security Services compared with default out-of-the-box filtering",
      columns: [
        {
          label: "GS IT Managed Email Security Services",
          badge: "Recommended",
          short: "GS IT Managed",
        },
        {
          label: "Default Out-of-the-Box Filtering Only",
          short: "Default filtering",
        },
      ],
      rows: [
        {
          label: "Phishing Detection",
          values: [
            {
              text: "AI models analyze sender behavior and message content to detect highly targeted phishing campaigns.",
              check: true,
            },
            {
              text: "Detection capabilities vary by platform and subscription. Built-in filtering may need additional policy tuning for targeted phishing.",
            },
          ],
        },
        {
          label: "BEC Protection",
          values: [
            {
              text: "Automatic, continuous lookalike domain analysis and display-name fraud tracking.",
              check: true,
            },
            {
              text: "Impersonation and lookalike-domain protection vary by platform, subscription and configured policies.",
            },
          ],
        },
        {
          label: "Attachment Safety",
          values: [
            {
              text: "Sandbox analysis helps detect unknown and polymorphic threats before delivery.",
              check: true,
            },
            {
              text: "Basic scanning is common, while sandboxing often depends on the license.",
            },
          ],
        },
        {
          label: "Domain Authentication",
          values: [
            {
              text: "Hands-on SPF, DKIM and DMARC setup with continuous enforcement monitoring.",
              check: true,
            },
            {
              text: "SPF, DKIM and DMARC require domain-specific setup and monitoring; enforcement depends on the configured policy.",
            },
          ],
        },
        {
          label: "Outbound DLP",
          values: [
            {
              text: "Custom policies can block or encrypt outgoing messages that match sensitive data rules.",
              check: true,
            },
            {
              text: "Data loss prevention features depend on the platform, licensing and configured data protection policies.",
            },
          ],
        },
        {
          label: "Ongoing Management",
          values: [
            {
              text: "GS IT handles agreed policy tuning, threat updates and monitoring, reducing the workload on your internal IT team.",
              check: true,
            },
            {
              text: "Your internal IT staff remain responsible for configuration, alert tracking and policy upkeep.",
            },
          ],
        },
      ],
    },
    {
      type: "steps",
      head: {
        tag: "How We Work",
        heading: "Our Email Security\nImplementation Procedures",
        highlightLast: 2,
        subhead: "The rollout is planned around your live mail system, with changes tested before they affect daily email use.",
      },
      items: [
        {
          number: "01",
          title: "Environment Assessment",
          description: "We audit your mail platform and email server security to identify gaps in current email protection coverage.",
        },
        {
          number: "02",
          title: "Gateway Configuration",
          description: "Your email security gateway is deployed with active anti-spam and sandboxing policies.",
        },
        {
          number: "03",
          title: "Authentication Enforcement",
          description: "We set up SPF, DKIM and DMARC, monitor the results and enforce the policy in stages.",
        },
        {
          number: "04",
          title: "Policy Tuning & DLP",
          description: "We adjust detection thresholds and data loss rules to match your compliance needs.",
        },
        {
          number: "05",
          title: "Ongoing Management",
          description: "Our team reviews alerts, updates policies and monitors threats as part of your support plan.",
        },
      ],
    },
    {
      // Email security partner logos, in the strip used on the AI application security page.
      // Trustifi has no logo in the repo yet: add it here once supplied.
      type: "logos",
      label: "Email Security Partners",
      logos: [
        {
          src: "/assets/images/dlp-solutions/dlp-logo-proofpoint.webp",
          alt: "Proofpoint logo",
          // the wordmark fills 71% of the file's height: taller by the same amount, so it shows at the shared size
          className: "h-[28px] lg:h-[36px] 3xl:h-[42px] max-w-full object-contain mx-auto",
        },
        { src: "/assets/images/technology-partners/logos/mimecast.webp", alt: "Mimecast logo" }, // tightly cropped wordmark: the shared height
        partnerLogo("fortinet-logo.svg", "Fortinet logo"),
        partnerLogo("microsoft-logo.png", "Microsoft logo"),
        partnerLogo("sophos-logo.svg", "Sophos logo"),
      ],
      logoClass: "h-[20px] lg:h-[26px] 3xl:h-[30px] max-w-full object-contain mx-auto", // wide wordmarks: shorter than the default logo strip
      maxVisible: 4, // 4 at a time (3 on phones), so the logos fade in and out in turn
    },
    {
      type: "why",
      head: {
        tag: "Why Choose GS IT",
        heading: "Experience That Makes\nEmail Protection Reliable",
        highlightLast: 3,
        subhead: "Effective email security depends on configuring protection for your environment, keeping policies up to date and reviewing threats regularly. GS IT focuses on these ongoing requirements.",
      },
      lead: {
        value: `${portfolioData.years}+`,
        title: `${portfolioData.years}+ Years of UAE IT Expertise`,
        text: "Enterprise IT projects across the UAE since 2013 inform the way we secure email for local businesses.",
      },
      items: [
        {
          icon: "<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
          title: "24/7 Monitoring & Managed SOC",
          text: "With our optional Managed SOC, analysts monitor mailboxes around the clock and investigate unusual activity early on.",
        },
        {
          icon: "<path d=\"M9 2v6M15 2v6\"/><path d=\"M6 8h12v3a6 6 0 0 1-12 0V8Z\"/><path d=\"M12 17v5\"/>",
          title: "Minimal-Disruption Onboarding",
          text: "Microsoft 365 and hybrid environments stay in use during deployment, with each change planned around your mail flow.",
        },
        {
          icon: "<path d=\"M21 12a9 9 0 0 1-15.5 6.2L3 16\"/><path d=\"M3 12A9 9 0 0 1 18.5 5.8L21 8\"/><path d=\"M21 3v5h-5M3 21v-5h5\"/>",
          title: "Continuous Threat Optimization",
          text: "We continue to refine policy rules and detection settings as new email threats emerge and your business needs change.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6\"/>",
          title: "Dedicated Incident Response Support",
          text: "When a critical alert appears, specialists assess it and coordinate the response within your agreed support scope.",
        },
      ],
    },
    {
      type: "cta",
      id: "assessment",
      tag: "Free Gap Assessment",
      heading: "Not sure about the email security\nlayer you need?",
      highlightLast: 3,
      text: "Connect with us to assess your current gaps at no cost and outline a practical path to stronger email threat protection for your business.",
      button: {
        text: "Book Your Free Assessment",
        href: "#hero-form",
        hideUrl: true,
      },
      checks: [
        "Review of your current mail setup",
        "Inbound and outbound email protection",
        "Compliance-aligned policy tuning",
        "Managed locally by UAE engineers",
      ],
    },
    {
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Common Questions on Email\nSecurity Services & Solutions",
        highlightLast: 4,
        subhead: "",
      },
      items: [
        {
          question: "Do GS IT's email security solutions work with our existing Microsoft 365 environment?",
          answer: "Yes. Our email security gateway works with Microsoft 365 through mail routing or API integration, depending on the product selected, with no mail platform migration. Your existing mailboxes and licenses stay in place.",
          links: [{ text: "Microsoft 365", href: "/microsoft-365" }],
        },
        {
          question: "We already have Microsoft Defender for Office 365. Why do we need additional email threat protection?",
          answer: "Defender provides strong email security features, including Safe Links, Safe Attachments and impersonation protection, depending on licensing and configuration. GS IT first assesses the features you already have and recommends additional email security or outbound DLP only where it addresses a specific gap.",
          links: [{ text: "Defender", href: "/microsoft-defender" }],
        },
        {
          question: "What is the typical deployment timeline for an email security solution for a mid-size business in Dubai?",
          answer: "Most deployments take three to five business days, and basic protection is typically active within the first day. Environments with multiple domains or on-premise mail servers may need longer for policy tuning. DMARC enforcement follows after a monitoring period confirms that legitimate senders pass authentication.",
        },
        {
          question: "Can GS IT implement a secure email encryption service for regulated data like financial records?",
          answer: "Yes. We configure TLS for mail in transit, along with S/MIME or policy-based message encryption for sensitive communication. Outbound DLP rules can automatically trigger encryption when financial data patterns are detected before sending, reducing human error exposure.",
          links: [{ text: "Outbound DLP", href: "/dlp-solutions" }],
        },
        {
          question: "How does your anti-phishing protection handle targeted spear-phishing that passes known bad-domain checks?",
          answer: "Our email security services combine behavioral analysis with AI-trained models that examine sender reputation patterns and message content simultaneously. This helps identify zero-day and personalized spear-phishing campaigns that have not appeared in threat databases, including attacks that use newly registered or compromised domains.",
        },
        {
          question: "We had a BEC incident recently. Can GS IT help us close the specific gap that allowed it through?",
          answer: "Yes. Post-incident reviews are part of our service. We identify which detection controls were bypassed, apply targeted policy fixes and add impersonation rules to reduce the risk of a repeat. DMARC and lookalike domain monitoring are prioritized where the incident involved spoofing or a similar domain.",
        },
        {
          question: "Does email archiving come included in the email security solution or is it a separate service?",
          answer: "Archiving is available as a bundled or standalone service depending on the vendor platform selected. We typically recommend combining it with the email security gateway for unified management. Archiving can support legal hold, e-discovery and compliance audits, based on the regulations that apply to your business.",
        },
        {
          question: "How does DMARC enforcement protect us and what happens if we do not have it in place?",
          answer: "DMARC uses SPF and DKIM alignment to help receiving mail systems identify messages that misuse your domain. Without an enforcement policy, spoofed messages may still be delivered. A quarantine or reject policy helps reduce direct domain spoofing when receiving mail systems honor it. Aggregate reports help you monitor authentication failures and sending sources; forensic reports are not guaranteed.",
        },
        {
          question: "What reporting does GS IT provide to demonstrate that our email security tools are working?",
          answer: "We provide scheduled executive-level threat summary reports alongside detailed dashboards for your IT team. Reports cover blocked threat volumes, top targeted users, quarantine logs and policy enforcement actions, giving you clear evidence of active protection for stakeholders and compliance audits.",
        },
        {
          question: "Can a small business in Dubai afford professional email security services or is this only for enterprise organizations?",
          answer: "GS IT works with businesses of all sizes across Dubai. Email security vendors like Sophos offer scalable licensing that makes enterprise-grade email spam protection and threat detection practical for smaller teams. We scope deployments based on actual user count and risk profile.",
          links: [{ text: "Sophos", href: "/sophos-email-security" }],
        },
      ],
    },
  ],
  contact: {
    tag: "Contact Us",
    heading: "Stop Email Threats\nBefore They Reach Inboxes",
    text: "Tell us about your mail platform. Our engineers will review your current protection and show where phishing, BEC and spoofing could still get through, with a clear plan to close each gap.",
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
    formTitle: "Request a Free Assessment",
    formSub: "Share your details and an engineer will contact you.",
    formSubAsParagraph: true, // the line under the form title is a <p>, outside the h3
    select: {
      name: "platform",
      label: "Mail platform",
      options: ["Microsoft 365", "Google Workspace", "On-premise Exchange", "Hybrid", "Other / not sure"],
    },
    submit: "Submit request",
  },
};
