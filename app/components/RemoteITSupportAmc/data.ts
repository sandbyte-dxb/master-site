// /remote-it-support-dubai, from the Remote IT Support AMC handoff (pages/remote-it-support-dubai.html), word for word.
// Page content only; the SEO (meta, OG/Twitter, schema) is in ./seo.ts. Model page: /it-amc-dubai.
import { contactData } from "@/app/components/common/data";
import { clientLogos } from "@/app/components/common/logos";
import type { CallbackFormData } from "@/app/components/common/Banner/FooterCtaWithForm";
import type { InfoTileGridData } from "@/app/components/common/Sections/InfoTileGrid";
import type { CanCannotColumnsData } from "@/app/components/common/Sections/CanCannotColumns";
import type { CtaBandData } from "@/app/components/common/Sections/CtaBand";
import type { QuoteBandData } from "@/app/components/common/Sections/QuoteBand";
import type { FactorTilesData } from "@/app/components/common/Sections/FactorTiles";
import type { IconRoleItem } from "@/app/components/common/Sections/IconRoleGrid";
import type { StepItem } from "@/app/components/ItAmcDubai/data";

const IMG = "/assets/images/remote-it-support";
const QUOTE = "#contact"; // the callback form at the end of the page
const link = "text-primary underline underline-offset-[3px] hover:no-underline";

// Hero (BannerMain). One alt for the banner on every screen; also the share image alt.
export const bannerData = {
  tag: "Remote-only IT AMC",
  heading: "Remote IT Support\nAMC in Dubai",
  highlightLast: 3,
  description:
    "GS IT provides remote IT support to businesses in Dubai and across the UAE on an annual contract. Report an issue and an engineer starts working on it within 0–10 minutes. Everything is handled remotely, so there are no site visits to arrange.",
  backgroundImage: `${IMG}/remote-support-banner.jpeg`,
  mobbanner: `${IMG}/remote-support-mobile-banner.jpeg`,
  // Tablets (768–1279px): the photo smaller and clear of the copy, its lower edge fading into the dark background
  tabletImage: `${IMG}/remote-support-banner-tablet.jpeg`,
  tabletImageFade: "linear-gradient(90deg, #231f1e 0%, #231f1e 50%, #231f1e00 66%)",
  backgroundImageAlt: "Remote IT support engineers with headsets working at a help desk",
  buttons: [
    { text: "Get a quote", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: QUOTE, hideUrl: true },
    // outline button on the dark photo; phones have a light banner, so a solid blue button there
    { text: "See what's covered", icon: "ArrowRight", bgButton: "bg-primary md:bg-transparent md:!border-white/55", hoverBg: "bg-white/10", dark: true, href: "#scope", hoverScroll: true, hideUrl: true },
  ],
  points: [
    { value: "0–10 min", desc: "Remote response" },
    { value: "8×5 to 24×7", desc: "Support hours" },
    { value: "L1–L3", desc: "Escalation" },
    { value: "20+", desc: "Remote support engineers" },
  ],
};

// Trusted by: the five clients the handoff shows
export const trustedByData = [clientLogos.inb, clientLogos.americanSchool, clientLogos.multiBankGroup, clientLogos.bayara, clientLogos.emaar];

// What it is
export const overviewData: InfoTileGridData = {
  tag: "What it is",
  heading: "Your IT Issues,\nFixed Remotely",
  highlightLast: 2,
  tiles: [
    { type: "image", image: `${IMG}/amc-team.jpg`, alt: "GS IT support engineers at their desks" },
    {
      type: "text",
      title: "One annual contract",
      text: "A Remote IT Support AMC is an annual maintenance contract for your users, devices, servers, network and cloud platforms.",
    },
    {
      type: "text",
      title: "No site visits",
      text: "It follows the same model as our 360° IT AMC, but your IT issues are fixed without a site visit.",
      links: [{ text: "360° IT AMC", href: "/it-amc-dubai" }],
    },
    {
      type: "text",
      title: "Who it suits",
      text: "Companies with cloud-based systems, staff who work from several places, or an IT person on site who needs specialists to call on.",
    },
    { type: "text", title: "What you get", text: "A help desk, a response target and regular checks for the full year." },
    { type: "image", image: `${IMG}/amc-team-2.jpg`, alt: "GS IT engineers handling support requests" },
  ],
};

// What's covered (AmcScopeSection: tag = heading, heading = subhead, as on the IT AMC page)
export const scopeData = {
  sectionTag: "What's covered",
  tag: "Remote IT Services,\nUnder One Contract",
  heading: "The scope mirrors our IT AMC. Open each layer to see what our engineers handle from the help desk.",
  highlightLast: 3,
  defaultOpen: "remote-service-delivery",
  footnote: "*Response applies within your agreed support hours and AMC scope.",
  data: [
    {
      id: "remote-service-delivery",
      number: "01",
      title: "Remote Service Delivery",
      description: "How your team reaches us, what we check through the year, and how each request is managed.",
      cards: [
        {
          title: "Remote Help Desk",
          description: "Day-to-day help for your users and devices. An engineer picks up the ticket and works on it over a remote session.",
          features: ["Support hours from 8×5 to 24×7", "Remote troubleshooting and fixes", "User assistance", "Ticketing portal access"],
        },
        {
          title: "Remote Preventive Maintenance",
          description: "Scheduled checks done over remote access, so failing backups and missing updates are found early.",
          features: ["System health checks", "Backup verification", "Firewall and endpoint portal checks", "Patch and update coordination"],
        },
        {
          title: "SLA and Service Management",
          description: "One team is accountable for your account, your response target and your reporting.",
          features: ["0–10 minute remote response*", "Priority-based handling", "L1–L3 escalation", "Account coordination", "Service reports"],
        },
      ],
    },
    {
      id: "core-it-operations",
      number: "02",
      title: "Core IT Operations",
      description: "The devices, servers and network your staff depend on every working day.",
      cards: [
        {
          title: "Users and Devices",
          description: "An engineer shares the screen, with permission, and works through the fault while the user watches.",
          features: [
            "Desktops and laptops",
            "Software and application faults",
            "Password and access requests",
            "Printer setup and driver issues",
            "New user accounts and device settings",
          ],
        },
        {
          title: "Servers and Networks",
          description: "We log in to the equipment you already run, find the fault and correct the configuration.",
          features: ["Servers and storage", "Switches and routers", "Wi-Fi and VPN", "ISP coordination", "Backup and restore"],
        },
        {
          title: "Monitoring and Reporting",
          description: "You see what was reported, what was fixed and what keeps coming back.",
          features: ["System and network monitoring, where scoped", "Backup status", "Recurring issue review", "Monthly service reports"],
        },
      ],
    },
    {
      id: "cloud-security-connected",
      number: "03",
      title: "Cloud, Security and Connected Systems",
      description: "Platforms that already run online, plus connected systems we can reach over your network.",
      cards: [
        {
          title: "Cloud and Microsoft 365",
          description: "Administration of the accounts and services your staff sign in to.",
          features: ["Microsoft 365 and Exchange Online", "Azure", "User identities and MDM", "Cloud backup"],
        },
        {
          title: "Cybersecurity",
          // HTML: the card renders its description as markup
          description: `Remote administration of the controls that protect your <a href="/endpoint-security" class="${link}">endpoints</a>, <a href="/email-security" class="${link}">email</a> and <a href="/next-generation-firewall" class="${link}">firewall</a>.`,
          features: ["Firewall rules and VPN access", "Endpoint protection", "Email security", "Security alerts and portal checks"],
        },
        {
          title: "Connected Systems",
          description: "Remote support for other office systems that are on your network and set up for remote access.",
          features: ["Remote health checks", "Settings and configuration changes", "Fault diagnosis", "Vendor coordination"],
        },
      ],
    },
  ],
};

// Know the limits
export const limitsData: CanCannotColumnsData = {
  tag: "Know the limits",
  heading: "What We Fix Remotely.\nWhat Needs Someone On Site.",
  highlightLast: 5,
  subhead: "Remote support covers a lot, but it can't replace a broken part. Check this list against the issues your office had last year.",
  columns: [
    {
      title: "Fixed remotely",
      tone: "yes",
      items: [
        { title: "Software errors and slow devices", text: "An engineer takes a remote session and works on the machine with the user." },
        { title: "Locked accounts and access requests", text: "Password resets, permissions, shared folders and new starters." },
        { title: "Email and Microsoft 365", text: "Mail flow, sync errors, licenses and sign-in issues." },
        { title: "Network, VPN and firewall settings", text: "Configuration faults on equipment that is online and reachable." },
        { title: "Servers and backups", text: "Stopped services, full disks and failed backup jobs." },
      ],
    },
    {
      title: "Not part of this contract",
      tone: "no",
      items: [
        { title: "Failed hardware", text: "Dead power supplies, broken screens and faulty disks need a part and a pair of hands." },
        { title: "Cabling and sockets", text: "Damaged cables, loose ports and rack work." },
        { title: "Equipment that is fully offline", text: "If a device has no power or connection, nobody can log in to it." },
        { title: "New installations", text: "Mounting, moving or fitting equipment is project work." },
      ],
    },
  ],
};

export const limitsNote: CtaBandData = {
  dark: true,
  title: "When the fault turns out to be physical",
  text: "We diagnose it as far as remote access allows, then tell you what failed and what it needs. Your team or vendor can bring the right part the first time.",
};

// Compare (ComparisonTableSection, 3 columns: the highlighted column is this contract, shown first: highlightFirst in Index)
const text = (t: string) => ({ status: "text", text: t });
export const compareData = {
  header: {
    tag: "Compare",
    heading: "Remote IT Support AMC\nor 360° IT AMC?",
    highlightLast: 4,
    subhead: "Both contracts use the same help desk and response target. The choice comes down to whether you need engineers at your office.",
  },
  columns: ["Coverage", "360° IT AMC", "Remote IT Support AMC"],
  highlight: { title: "Remote IT Support AMC", sub: "" },
  ariaLabel: "Remote IT Support AMC compared with 360° IT AMC",
  rows: [
    { id: "delivery", coverageArea: "How support is delivered", gsIt360: text("Remote only"), typicalITAMC: text("Remote and on-site") },
    { id: "response", coverageArea: "Remote response", gsIt360: text("0–10 minutes, all priorities"), typicalITAMC: text("0–10 minutes, all priorities") },
    { id: "hours", coverageArea: "Support hours", gsIt360: text("8×5 to 24×7"), typicalITAMC: text("8×5 to 24×7") },
    { id: "escalation", coverageArea: "Escalation", gsIt360: text("L1–L3"), typicalITAMC: text("L1–L3") },
    { id: "maintenance", coverageArea: "Preventive maintenance", gsIt360: text("Remote checks"), typicalITAMC: text("Remote checks and site visits") },
    { id: "onsite", coverageArea: "On-site visits", gsIt360: text("Not included"), typicalITAMC: text("Included as scoped") },
    { id: "repairs", coverageArea: "Hands-on repairs", gsIt360: text("Not included"), typicalITAMC: text("Included, based on AMC type") },
    { id: "connected", coverageArea: "Connected systems", gsIt360: text("Supported remotely"), typicalITAMC: text("Supported remotely and on site") },
    {
      id: "fit",
      coverageArea: "Best fit",
      gsIt360: text("Offices with someone who can handle basic hands-on tasks"),
      typicalITAMC: text("Offices that want an engineer on site when needed"),
    },
  ],
  footers: {
    left: {
      title: "Need engineers on site?",
      description: "The 360° IT AMC adds on-site support and planned visits.",
      link: { text: "See 360° IT AMC", href: "/it-amc-dubai" },
    },
    right: {
      title: "Not ready for a contract?",
      description: "With on-call support, you approve the scope and cost of each request.",
      link: { text: "See on-call IT support", href: "/oncall-it-support-dubai" },
    },
  },
};

// How it works (GettingStartedSection, four steps)
export const processData = {
  header: {
    tag: "How it works",
    heading: "From Ticket to Fix,\nAll Online",
    highlightLast: 2,
    subhead: "Every issue follows the same four steps, whether it's one locked account or a server that has stopped responding.",
  },
  steps: [
    {
      id: "report",
      number: "01",
      title: "Report the issue",
      description: "Your team raises a ticket through the portal, by phone, email or chat. We log it and set the priority.",
    },
    {
      id: "diagnosis",
      number: "02",
      title: "Remote diagnosis",
      description: "An engineer responds within 0–10 minutes, connects with your permission and starts troubleshooting.",
    },
    {
      id: "fix",
      number: "03",
      title: "Fix or escalate",
      description: "If the fix is straightforward, it happens in that session. Harder issues move to L2 or L3 with one clear owner.",
    },
    {
      id: "close",
      number: "04",
      title: "Close and record",
      description: "You get a note of the cause and the fix. The ticket stays in your support history.",
    },
  ] as StepItem[],
  switchBanner: {
    title: "You control the access",
    description: "Remote support only works if you trust who is connecting. These rules apply from day one.",
    benefits: [
      "We reach only the systems and portals you approve.",
      "Engineers work within the permissions you grant.",
      "Actions taken are recorded on the ticket.",
      "A confidentiality form is signed with the agreement.",
    ],
  },
};

// Our commitment (SlaEscalationSection)
export const slaData = {
  header: {
    tag: "Our commitment",
    heading: "Remote Support SLA",
    subhead: "Every ticket gets the same first response. Priority decides how we work on it from there.",
    highlightLast: 1,
  },
  topBanner: {
    time: "0–10 minutes",
    description: "Remote response for all priorities. The ticket is acknowledged and troubleshooting begins.",
  },
  labels: { metric: "", approach: "Target resolution" },
  priorityLevels: [
    {
      id: "high-priority",
      priorityLabel: "HIGH PRIORITY",
      title: "Total outage",
      description: "Core network, server or firewall failure. A business-critical system is offline.",
      onsiteSupportTime: "",
      resolutionApproachTitle: "Same-day restoration",
      resolutionApproachDesc:
        "If the fault can be fixed remotely, we keep working during your agreed support hours until service is back or a workaround is live. When a vendor is involved, timing also depends on them.",
    },
    {
      id: "medium-priority",
      priorityLabel: "MEDIUM PRIORITY",
      title: "Partial outage",
      description: "A shared device, team or department is affected, or performance has dropped.",
      onsiteSupportTime: "",
      resolutionApproachTitle: "Same day or next business day",
      resolutionApproachDesc: "Timing depends on remote access, approvals and third parties such as your ISP.",
    },
    {
      id: "low-priority",
      priorityLabel: "LOW PRIORITY",
      title: "Single-user issue",
      description: "A non-critical application, email or printer issue affecting one or two users.",
      onsiteSupportTime: "",
      resolutionApproachTitle: "Queue-based resolution",
      resolutionApproachDesc: "Handled in ticket order within your support hours.",
    },
  ],
  disclaimer:
    "Targets apply within your agreed support hours and AMC scope. Resolution depends on issue complexity, remote access, client approvals and vendor or ISP support. Faults that need physical work are outside this SLA.",
  escalationHeader: { tag: "", heading: "Who Takes Over When It's Not Fixed", subhead: "", highlightLast: 4 },
  escalationLevels: [
    {
      id: "level-1",
      level: "Level 1",
      role: "",
      title: "Assigned engineer",
      description: "Takes the ticket, runs the first diagnosis and fixes what can be fixed on the spot.",
    },
    {
      id: "level-2",
      level: "Level 2",
      role: "",
      title: "IT team lead",
      description: "Brings in a specialist, coordinates the work and keeps you updated.",
    },
    {
      id: "level-3",
      level: "Level 3",
      role: "",
      title: "Department head",
      description: "GS IT management takes over critical or unresolved cases.",
    },
  ],
};

// Our team (TeamAccreditationSection, three to a row)
export const teamData = {
  header: {
    tag: "Our team",
    heading: "The Engineers\nBehind Your Help Desk",
    highlightLast: 4,
    subhead: "Your ticket starts with the remote support team. When it needs a specialist, it moves to the right department inside GS IT.",
  },
  teams: [
    { id: "remote-support", title: "Remote Support Team", description: "20+ engineers who take your tickets and run the remote sessions.", icon: "Headset" },
    { id: "it-engineers", title: "IT Engineers", description: "Servers, storage and user devices.", icon: "User" },
    { id: "network-engineers", title: "Network Engineers", description: "Switching, routing, Wi-Fi and VPN connections.", icon: "Network" },
    { id: "cloud-engineers", title: "Cloud Engineers", description: "Microsoft 365 and Azure administration, including identity and backup.", icon: "Cloud" },
    { id: "cybersecurity-engineers", title: "Cybersecurity Engineers", description: "15+ specialists in firewall, endpoint and email security.", icon: "ShieldCheck" },
    { id: "av-elv-engineers", title: "AV and ELV Engineers", description: "Remote help with connected systems that can be managed over your network.", icon: "Monitor" },
  ],
  accreditationSection: {
    title: "Certifications our engineers hold",
    subtitle: "",
    partners: [
      { id: "ms-endpoint", name: "Microsoft 365 Certified: Endpoint Administrator Associate", imageSrc: "/assets/images/itamc/certificates/microsoft-365-endpoint-administrator.svg" },
      { id: "azure", name: "Microsoft Azure certification", imageSrc: "/assets/images/itamc/certificates/Frame 15.svg" },
      { id: "fortinet", name: "Fortinet Certified Professional, Secure Networking badge", imageSrc: "/assets/images/itamc/certificates/Frame-18.svg" },
      { id: "sophos", name: "Sophos Endpoint and XDR Partner badge", imageSrc: "/assets/images/itamc/certificates/Frame 13.svg" },
      { id: "ccna", name: "Cisco Certified Network Associate", imageSrc: "/assets/images/itamc/certificates/Frame 12.svg" },
      { id: "isc2", name: "ISC2 Certified in Cybersecurity", imageSrc: "/assets/images/itamc/certificates/Frame 5.svg" },
    ],
  },
};

// Client review
export const reviewData: QuoteBandData = {
  tag: "Client review",
  heading: "What Clients Say\nAbout Our Support",
  highlightLast: 3,
  rating: 5,
  source: "Google review",
  quote:
    "GS IT has been excellent in supporting our company. The supporting engineers have been very responsive, professional, and helpful. Their dedication and timely support have made a real positive impact on our operations. We truly appreciate their efforts and highly recommend their services.",
  name: "Likhitha Sudarsanan",
  role: "IT Administrator, Arab Expo",
};

// How we quote
export const costData: FactorTilesData = {
  tag: "How we quote",
  heading: "Scoped to Your Users,\nSystems and Hours",
  highlightLast: 3,
  subhead: "Two offices with the same headcount can need very different contracts. We look at these factors before we send a proposal.",
  factors: [
    "Number of users and devices",
    "Servers, network and cloud platforms",
    "Support hours, from 8×5 to 24×7",
    "Office locations connected",
    "Monitoring and reporting needs",
    "Connected systems to include",
  ],
};

export const costNote: CtaBandData = {
  dark: true,
  title: "Not sure remote-only is enough?",
  text: "Tell us what broke in the past year. If most of it needed someone on site, we'll recommend a different AMC.",
  buttons: [{ text: "Talk to an engineer", href: QUOTE, hideUrl: true }],
};

// Getting started (GettingStartedSection)
export const startData = {
  header: {
    tag: "Getting started",
    heading: "Set Up in 3 Steps",
    highlightLast: 2,
    subhead: "You can complete all three by phone and online, from Dubai or anywhere else in the UAE.",
  },
  steps: [
    {
      id: "consultation",
      number: "01",
      title: "Free consultation",
      description: `Call ${contactData.phone} or send the form below. We go through your users, systems and support hours within one business day.`,
      phoneLink: contactData.phoneTel,
    },
    {
      id: "proposal",
      number: "02",
      title: "Written proposal",
      description: "You get a scope, response targets and a quote within 24 hours of the consultation.",
    },
    {
      id: "setup",
      number: "03",
      title: "Remote access setup",
      description: "After you sign, we set up remote access and portal logins. Support is active within days.",
    },
  ] as StepItem[],
  switchBanner: {
    title: "Already with another provider?",
    description:
      "We plan the handover with you and time it to your current contract, so your users keep their support during the move.",
    link: { text: "Switching IT AMC provider", href: "/switching-it-amc-provider-dubai" },
  },
};

// Explore more (IconRoleGrid, four to a row)
export const relatedHeader = {
  tag: "Explore more",
  heading: "Other Ways to Get Support",
  highlightLast: 3,
  subhead: "",
};

export const relatedData: IconRoleItem[] = [
  {
    id: "it-amc",
    title: "360° IT AMC",
    description: "Remote support plus on-site engineers and planned visits.",
    icon: "User",
    link: { text: "See 360° IT AMC", href: "/it-amc-dubai" },
  },
  {
    id: "noc",
    title: "24/7 IT Monitoring and NOC",
    description: "Continuous monitoring of your network, servers, cloud and backups.",
    icon: "Activity",
    link: { text: "See 24/7 monitoring", href: "/24-7-it-monitoring-noc-dubai" },
  },
  {
    id: "resident",
    title: "Resident Engineer AMC",
    description: "A GS IT engineer based at your office full time.",
    icon: "Monitor",
    link: { text: "See resident engineer AMC", href: "/resident-it-engineer-amc" },
  },
  {
    id: "on-call",
    title: "On-Call IT Support",
    description: "No contract. Each request is scoped and approved on its own.",
    icon: "Phone",
    link: { text: "See on-call IT support", href: "/oncall-it-support-dubai" },
  },
];

// FAQs (the FAQPage schema is built from this list)
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions",
  highlightLast: 3,
  faqData: [
    {
      question: "What is remote IT support?",
      answer:
        "Remote IT support means an engineer connects to your device, server or cloud account over the internet and fixes the issue without traveling to your office. GS IT delivers it under an annual contract, so your team has a help desk to contact, preventive checks through the year and a record of every request.",
    },
    {
      question: "What does the Remote IT Support AMC include?",
      answer:
        "It covers help desk support, remote troubleshooting, preventive checks, server and network support, Microsoft 365 and security administration, L1–L3 escalation, portal access and service reports. Other connected systems can be added if we can reach them over your network. The exact list is written into your agreed scope.",
      links: [{ text: "Microsoft 365", href: "/microsoft-365" }],
    },
    {
      question: "Does this contract include on-site visits?",
      answer:
        "No. Troubleshooting, maintenance checks and reporting are all done remotely. If you want engineers to visit your office, the 360° IT AMC is the better choice. It has the same 0–10 minute remote response and adds on-site support, with visits planned around your contract and locations.",
      links: [{ text: "360° IT AMC", href: "/it-amc-dubai" }],
    },
    {
      question: "What happens if an issue cannot be fixed remotely?",
      answer:
        "We tell you what we found and what needs to happen next, for example a failed disk to replace or a cable to repair. Your own team or the equipment vendor can then act on it. If this happens often, we will suggest moving to an AMC with on-site support.",
    },
    {
      question: "Which IT issues can be fixed remotely?",
      answer:
        "Most software, email, account access, VPN, network configuration, server and cloud issues can be fixed remotely, provided the device is switched on and connected. Failed hardware, cabling faults and new installations need someone on site, so they fall outside this contract.",
    },
    {
      question: "How quickly will an engineer respond?",
      answer:
        "Within 0–10 minutes for every priority level. That covers acknowledging your ticket and starting to troubleshoot, during your agreed support hours. The time to a full fix depends on the issue, remote access, your approvals and any third party involved, such as your internet provider.",
    },
    {
      question: "Is remote support available 24/7?",
      answer:
        "Yes, if you choose it. Support hours range from 8×5 to 24×7, and we agree on them before the contract starts. An office that works standard hours may only need 8×5, while a hotel or a business with several shifts may need cover through the night.",
    },
    {
      question: "Is remote access to our systems secure?",
      answer:
        "You decide which systems we can reach. Our engineers work only within the access and permissions you grant, and actions are recorded on the ticket. We also sign a confidentiality form as part of the agreement. You can ask us to change or remove access at any time.",
    },
    {
      question: "Can you support Microsoft 365 and Azure remotely?",
      answer:
        "Yes. Both platforms are managed online, so they suit remote support well. We handle user accounts, licenses, mail flow, sign-in problems, Azure administration and cloud backup. Tell us which services you use and we will list them in your scope.",
      links: [{ text: "Azure administration", href: "/azure-cloud-solutions" }],
    },
    {
      question: "Do you monitor our systems as well?",
      answer:
        "Your contract can include remote monitoring of systems, networks and security, along with backup checks. We agree on which systems are covered and how often they are checked. For continuous monitoring around the clock, ask about our 24/7 IT Monitoring and NOC service.",
      links: [{ text: "24/7 IT Monitoring and NOC", href: "/24-7-it-monitoring-noc-dubai" }],
    },
    {
      question: "Can you work alongside our in-house IT team?",
      answer:
        "Yes. Many companies keep one IT person on site and use remote support for extra depth. Your team looks after hands-on tasks, and our engineers take the tickets, checks or specialist work you hand over. Both sides see the same ticket history in the portal.",
    },
    {
      question: "How do you work out the cost?",
      answer:
        "We quote after a free consultation. The main factors are your number of users and devices, the servers and cloud platforms you run, your support hours and how many offices are connected. You receive a written proposal within 24 hours of the consultation.",
    },
  ],
};

// Get started today (FooterCtaWithForm). The phone image carries the alt.
export const ctaData = {
  backgroundImage: `${IMG}/ctabanner.jpg`,
  mobbanner: `${IMG}/mob-ctabanner.jpg`,
  imageAlt: "Smiling support specialist wearing a headset and working on a laptop",
  altOnDesktop: true, // the desktop photo carries the same alt
  tag: "Get started today",
  heading: "Tell Us What You Run.\nWe'll Scope the Support.",
  highlightLast: 4,
  description: "Share your user count and we'll call you back to go through your systems and support hours.",
  cta: `Call ${contactData.phone}`,
  ctaHref: contactData.phoneHref,
  ctaIcon: "Phone",
  secondaryCta: contactData.email,
  secondaryCtaHref: contactData.emailHref,
  secondaryCtaIcon: "Mail",
};

// Callback form: Name | Company, Phone | Email, then Number of users (same handler as the IT AMC page form)
export const callbackForm: CallbackFormData = {
  title: "Request a call back",
  titleAs: "p",
  submitText: "Request call back",
  fields: [
    { name: "name", label: "Name", type: "text", required: true, autoComplete: "name", half: true },
    { name: "company", label: "Company", type: "text", autoComplete: "organization", half: true },
    { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
    { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
    {
      name: "users",
      label: "Number of users",
      type: "select",
      required: true,
      placeholder: "Select number of users",
      options: ["1 - 10", "11 - 25", "26 - 50", "51 - 100", "100+"],
    },
  ],
};
