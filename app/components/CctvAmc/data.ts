import { portfolioData } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import { contactData } from "@/app/components/common/data";
import type { MaintenanceData, InclusionsData, PlansData, SiraTableData, VisitsData, ProblemsData, WhyData, PartnersData } from "./Sections/AmcSections";
import type { CallbackFormData, FeatureItem as FormCtaItem } from "@/app/components/common/Banner/FooterCtaWithForm";

// CCTV AMC page (/cctv-amc-services-dubai), from the CCTV handoff (pages/cctv-amc-services-dubai.html)
const IMG = "/assets/images/cctv-amc";
const QUOTE = "#amc-quote";

// Meta, OG/Twitter and schema are in ./seo.ts
export const bannerData: FeatureItem = {
  crumbs: [
    { label: "Home", href: "/" },
    { label: "CCTV Solutions", href: "/cctv-solutions" },
    { label: "CCTV AMC and Maintenance" },
  ],
  tag: "Security System Maintenance · Dubai & UAE",
  heading: "CCTV AMC & Maintenance\n Contracts in Dubai",
  highlightLast: 3,
  description:
    "GS IT maintains business CCTV systems in Dubai and across the UAE. Our annual maintenance contracts cover scheduled visits, fault support and service reports for your records.",
  backgroundImage: `${IMG}/cctv-amc-maintenance-dubai-hero.webp`,
  mobbanner: `${IMG}/cctv-amc-maintenance-dubai-mob-banner.jpeg`,
  // One alt for every screen; also the share image alt
  backgroundImageAlt: "Technician in a hard hat adjusting a bullet CCTV camera with a screwdriver during a maintenance visit",
  buttons: [
    { text: "Compare plans", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#amc-options", hideUrl: true },
    { text: "Book a consultation", icon: "", bgButton: "bg-white", dark: false, href: QUOTE, hideUrl: true },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "Security and IT services in the UAE" },
    { value: "SIRA-licensed technicians", desc: "For regulated facilities" },
    { value: "4+ visits a year", desc: "Scheduled preventive maintenance" },
    { value: "24/7 remote support", desc: "Response within 0 to 10 minutes" },
  ],
};

export const maintenanceData: MaintenanceData = {
  head: {
    tag: "Maintenance work",
    heading: "CCTV Maintenance\n & Repair Under Your AMC",
    highlightLast: 5,
    intro: {
      text: "Our engineers check the cameras, recorder, power and network on each visit. If you need a new system, see our CCTV installation services.",
      links: [{ text: "CCTV installation services", href: "/cctv-solutions" }],
    },
  },
  image: `${IMG}/cctv-amc-technician-repair.webp`,
  alt: "Technician rewiring an outdoor bullet CCTV camera",
  cards: [
    {
      icon: "<path d=\"M3 7h11l2 3v4l-2 3H3z\"/><circle cx=\"9\" cy=\"12\" r=\"2.5\"/><path d=\"M16 10l5-2v8l-5-2\"/>",
      title: "CCTV Preventive Maintenance",
      text: "Scheduled camera servicing that keeps every camera clear and recording.",
      points: ["Lens and housing cleaning", "Focus, alignment, night vision and motion detection checks", "Image quality verified camera by camera"],
    },
    {
      icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"6\" rx=\"1.5\"/><rect x=\"3\" y=\"13\" width=\"18\" height=\"6\" rx=\"1.5\"/><path d=\"M7 8h.01M7 16h.01M11 8h6M11 16h6\"/>",
      title: "Recording & Storage Checks",
      text: "Makes sure footage is recorded, saved and easy to find.",
      points: ["Hard drive health, capacity and backup", "Recording schedule, retention and playback", "Correct date and time on footage"],
    },
    {
      icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4M8 10l2 2 4-4\"/>",
      title: "DVR/NVR Maintenance, Network & Power",
      text: "Keeps recorders, network links and power supplies reliable.",
      points: ["Firmware updates, user access and cybersecurity checks", "Cabling, switch and PoE checks", "Power supply and UPS backup checks"],
    },
    {
      icon: "<path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z\"/>",
      title: "CCTV Repair & Troubleshooting",
      text: "We find and fix the problem when part of the system stops working.",
      points: ["Fault diagnosis and testing", "Repair or replacement of failed parts", "Parts replaced or quoted, depending on your plan"],
    },
  ],
};

export const inclusionsData: InclusionsData = {
  head: {
    tag: "CCTV annual maintenance contract",
    heading: "What's Included in a\n CCTV Annual Maintenance Contract",
    highlightLast: 4,
    intro: { text: "A CCTV AMC is a yearly contract. GS IT services your system on a set schedule and handles faults on agreed terms." },
  },
  items: [
    { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4M8 14l2.5 2.5L16 13\"/>", title: "Scheduled Preventive Visits", text: "At least four visits a year, on dates agreed with you." },
    { icon: "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>", title: "Fault Visits", text: "We diagnose and fix problems you report between scheduled visits, within the response times set in your SLA." },
    { icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 19.5h.01\"/>", title: "24/7 Remote Assistance", text: "Round-the-clock remote support checks minor faults before they escalate, where secure remote access is set up." },
    { icon: "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 10h4v4h-4z\"/>", title: "Firmware & Settings", text: "Recorder and camera firmware, recording settings and user access kept current." },
    { icon: "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5M9 13l2 2 4-4\"/>", title: "Service Report", text: "A written record after every visit, building your system's maintenance history." },
    { icon: "<path d=\"M21 8l-9-5-9 5v8l9 5 9-5z\"/><path d=\"M3 8l9 5 9-5M12 13v8\"/>", title: "Replacement Parts", text: "Included in the comprehensive AMC. Quoted for your approval in the non-comprehensive plan." },
  ],
  agreed: {
    label: "Agreed before you sign",
    title: "Agreed in Your Contract",
    items: ["Cameras, recorders and sites covered", "Visit schedule and response arrangements", "Parts included or quoted", "Contract term and renewal"],
  },
  excluded: {
    label: "Not covered by default",
    title: "Typically Quoted Separately",
    items: [
      "Physical or accidental damage and vandalism",
      "Damage from power surges, water or fire",
      "Work carried out by a third party",
      "New cameras, upgrades or relocations",
    ],
    note: "Your contract lists the exclusions that apply.",
  },
};

export const plansData: PlansData = {
  head: {
    tag: "Comprehensive vs non-comprehensive AMC",
    heading: "Compare\n CCTV Maintenance Plans",
    highlightLast: 3,
    intro: { text: "The plans differ in how fault visits, labor and parts are charged. The preventive visits are the same." },
  },
  plans: [
    {
      main: true,
      title: "Comprehensive AMC",
      text: "For businesses that want predictable annual costs for maintenance and covered repairs.",
      rows: [
        { label: "Preventive visits", value: "Included. Your contract sets the visit schedule for each site." },
        { label: "Fault visits", value: "Included for faults within the agreed scope." },
        { label: "Repair labor", value: "Your quote lists the repair work covered by the annual fee." },
        { label: "Replacement parts", value: "The annual fee covers parts listed in your contract." },
      ],
      button: { text: "Request a Comprehensive AMC Quote", shortText: "Request a quote", href: QUOTE },
    },
    {
      title: "Non-Comprehensive AMC",
      text: "For businesses that prefer a lower annual fee and want to approve each replacement purchase.",
      rows: [
        { label: "Preventive visits", value: "Included. Your contract sets the visit schedule for each site." },
        { label: "Fault visits", value: "Your quote lists any included visits and the rate for extra call-outs." },
        { label: "Repair labor", value: "Your quote states whether labor is included or charged per repair." },
        { label: "Replacement parts", value: "GS IT quotes each part for approval before replacement." },
      ],
      button: { text: "Request a Non-Comprehensive AMC Quote", shortText: "Request a quote", href: QUOTE },
    },
  ],
};

// The property-type pages are the CCTV environment pages from the same handoff
export const siraData: SiraTableData = {
  head: {
    tag: "SIRA & non-SIRA",
    heading: "AMC Models Built Around\n Your Compliance Needs",
    highlightLast: 3,
    intro: { text: "Not every CCTV system in Dubai runs under the same rules. GS IT maintains both SIRA-regulated and non-SIRA systems." },
  },
  columns: ["SIRA-compliant AMC", "Non-SIRA AMC"],
  rows: [
    {
      label: "Applies to",
      values: [
        "Facilities classified under SIRA, such as hotels, malls, banks and certain commercial sites",
        "Sites that SIRA does not regulate. This depends on your licensed activity and your building, so we check it first.",
      ],
    },
    { label: "Technicians", values: ["SIRA-licensed technicians required", "Qualified GS IT technicians"] },
    { label: "Preventive visits", values: ["At least 4 a year", "At least 4 a year"] },
    { label: "Footage retention", values: ["At least 31 days; 75 days for ATM cameras and 90 days for self-storage", "Based on recorder capacity and your needs"] },
    { label: "System changes", values: ["SIRA must be told about changes to the system design, components or layout", "Handled internally as your business needs"] },
    { label: "Health monitoring", values: ["24/7 connection to SIRA's VideoGuard portal", "Private monitoring through apps or manual checks"] },
    { label: "Audits", values: ["Official SIRA inspections; audit logs must be kept", "Internal or client-driven reviews"] },
  ],
  source: {
    text: "SIRA requirements are set out in SIRA's Preventive Systems Manual. Not sure which applies? See SIRA-approved CCTV.",
    links: [
      {
        text: "Preventive Systems Manual",
        // Local copy of the SIRA PDF (Administrative Resolution No. 13 of 2025)
        href: "/assets/documents/sira-preventive-systems-manual-2025.pdf",
      },
      { text: "See SIRA-approved CCTV", href: "/sira-approved-cctv-company-dubai" },
    ],
  },
  propertyLabel: "CCTV AMC by property type",
  properties: [
    { text: "Hotels", href: "/hotel-cctv-system-for-hospitality" },
    { text: "Warehouses", href: "/warehouse-cctv-surveillance-system" },
    { text: "Hospitals & clinics", href: "/hospital-cctv-camera-system" },
    { text: "Commercial buildings", href: "/commercial-building-cctv-surveillance-system" },
    { text: "Retail stores", href: "/retail-store-cctv-solutions-dubai" },
    { text: "Schools", href: "/cctv-for-schools-and-educational-institutions" },
    { text: "Residential buildings", href: "/residential-building-cctv-system" },
    { text: "Offices", href: "/office-cctv-installation-dubai" },
  ],
};

export const visitsData: VisitsData = {
  head: {
    tag: "Maintenance visits",
    heading: "How a CCTV Maintenance\n Visit Works",
    highlightLast: 2,
    intro: { text: "Here is what our engineer does from arrival to the final report." },
  },
  steps: [
    { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4M7 10h2l1.5-2.5L13 12l1.5-2H17\"/>", title: "Arrival & Status Check", text: "We check the recorder, its alerts and logs, and the live view from every camera." },
    { icon: "<path d=\"M14 4l6 6M3 21l8.5-8.5M13 7l4 4-6.5 6.5a2 2 0 0 1-2.8 0l-1.2-1.2a2 2 0 0 1 0-2.8z\"/><path d=\"M19 15l.8 1.7L21.5 17.5l-1.7.8L19 20l-.8-1.7-1.7-.8 1.7-.8z\"/>", title: "Cleaning & Inspection", text: "We clean and inspect lenses, housings, mounts and cable connections." },
    { icon: "<path d=\"M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3\"/><path d=\"M7.5 15h9\"/>", title: "Testing & Repairs", text: "We test recording, playback, storage, network and power, then fix faults or note them for repair." },
    { icon: "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5M9 13l2 2 4-4\"/>", title: "Report & Recommendations", text: "You get a written record of what we checked, found and fixed, with recommendations." },
  ],
};

export const problemsData: ProblemsData = {
  head: {
    tag: "CCTV repair",
    heading: "Common CCTV Problems\n We Fix",
    highlightLast: 2,
    intro: { text: "Typical CCTV faults and how our engineers fix them." },
  },
  problems: [
    { title: "Camera Offline or No Video", text: "We test the power supply, cable and camera to find the fault, then fix it." },
    { title: "Recording Stopped or Footage Missing", text: "We check the hard drives, recording settings and power to the recorder." },
    { title: "Blurry, Foggy or Dark Image", text: "We clean, refocus and realign the camera and check its night vision." },
    { title: "Hard Drive Full or Failing", text: "We test the drive, check the recording settings against your retention period and replace the drive if needed." },
    { title: "Remote Viewing Not Working", text: "We get live and recorded footage working again on your phone and computer, securely." },
    { title: "Wrong Date & Time on Footage", text: "We set the recorder to keep the correct time, so footage can be used as evidence." },
  ],
  choice: {
    title: "One-Time Repair or\nAnnual Maintenance Contract?",
    text: "A repair fixes today's fault. An AMC keeps the system checked so faults are found before footage is lost.",
    options: [
      {
        title: "One-Time Repair Visit",
        text: "When you need one fault fixed, without an ongoing contract.",
        label: "Choose this when",
        points: [
          "A camera, recorder or connection has stopped working",
          "You need a one-time service or health check",
          "SIRA does not regulate your site and you do not need planned visits",
        ],
        button: { text: "Request a repair visit", shortText: "Request a repair", href: QUOTE },
      },
      {
        main: true,
        title: "Annual Maintenance Contract",
        text: "For systems that need to keep recording all year.",
        label: "Choose this when",
        points: [
          "Footage matters for security, insurance or disputes",
          "You want scheduled preventive visits and reports",
          "Your facility is regulated by SIRA, which requires an AMC",
        ],
        button: { text: "Request a <uppercase>CCTV AMC</uppercase> quote", shortText: "Request a quote", href: QUOTE },
      },
    ],
  },
};

export const whyData: WhyData = {
  head: {
    tag: "Why GS IT",
    heading: "Why Choose GS IT for\n Your CCTV AMC?",
    highlightLast: 3,
    intro: { text: "Maintenance that covers the whole system, with clear records after every visit." },
  },
  items: [
    {
      icon: "<path d=\"M4 8h13l-3-3M20 16H7l3 3\"/>",
      title: "Support for Your Existing System",
      text: "Even if another company installed your CCTV, we can assess it for maintenance. We document existing faults and confirm what your AMC covers before you sign.",
    },
    {
      icon: "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"9\" r=\"2.5\"/><path d=\"M3 20a6 6 0 0 1 12 0M14 20a5 5 0 0 1 7-4.6\"/>",
      title: "One Team for CCTV & Network Faults",
      text: "If a camera goes offline, our engineers check the camera, power, cabling, switch and recorder. You have one point of contact throughout.",
    },
    {
      icon: "<path d=\"M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4z\"/><path d=\"M14 5v14\" stroke-dasharray=\"2 2\"/><path d=\"M7 10h4M7 14h3\"/>",
      title: "Account Manager, Engineer & Portal",
      text: "A dedicated account manager coordinates visits and documents, an assigned engineer who knows your system handles faults, and every request is logged and tracked in the GS IT support portal.",
    },
  ],
};

// Technology partners, below Why GS IT: the logo files from /cctv-solutions
const PARTNERS = "/assets/images/cctv-solutions/partners";
export const partnersData: PartnersData = {
  head: {
    tag: "Technology partners",
    heading: "CCTV Brands\n We Work With",
    highlightLast: 3,
  },
  logos: [
    { src: `${PARTNERS}/dahua.svg`, alt: "Dahua" },
    { src: `${PARTNERS}/partner-hanwha-vision.svg`, alt: "Hanwha Vision" },
    { src: `${PARTNERS}/partner-axis.svg`, alt: "Axis Communications" },
    { src: `${PARTNERS}/avigilon.svg`, alt: "Avigilon" },
  ],
};

// Client logos from the handoff (beside "Our clients")
export const clientLogos = [
  { src: `${IMG}/client-united-foods.png`, alt: "United Foods" },
  { src: `${IMG}/client-tiger-group.png`, alt: "Tiger Group" },
  { src: `${IMG}/client-tasleeh-facilities-management.png`, alt: "Tasleeh Facilities Management" },
  { src: `${IMG}/client-mirfa.png`, alt: "Mirfa" },
  { src: `${IMG}/client-seara.png`, alt: "Seara" },
  { src: `${IMG}/client-bayara.png`, alt: "Bayara" },
  { src: `${IMG}/client-odoo.png`, alt: "Odoo" },
];

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions\n on CCTV AMC Services",
  highlightLast: 4,
  subhead: "",
  contact: true,
  faqData: [
    {
      question: "What is a CCTV AMC and what does it include?",
      answer:
        "A CCTV AMC (annual maintenance contract) is a yearly agreement for servicing your CCTV system on a set schedule and handling faults on agreed terms. Every GS IT CCTV AMC includes scheduled preventive visits, firmware and settings updates, and a written report after every visit. Fault visits and parts depend on the plan you choose. Replacement parts are included in the comprehensive option.",
    },
    {
      question: "What does CCTV maintenance include?",
      answer:
        "CCTV maintenance covers the cameras, recorders, cabling and power. It includes cleaning lenses and housings, checking focus and night vision, testing recording, playback and hard drives, updating DVR/NVR firmware, checking cables and power supplies, and fixing faults. Under a GS IT AMC, each visit ends with a written service report.",
    },
    {
      question: "What is the difference between comprehensive and non-comprehensive CCTV AMC?",
      answer:
        "A comprehensive CCTV AMC includes preventive visits, fault visits and replacement parts within the agreed scope, for one fixed annual cost. A non-comprehensive CCTV AMC includes the preventive visits at a lower annual cost, with replacement parts quoted separately when needed. How fault visits are handled is set out in the contract.",
    },
    {
      question: "How often should CCTV cameras be serviced?",
      answer:
        "It depends on the number of cameras, how exposed they are to dust, heat and humidity, and how critical the footage is. Outdoor and dusty sites need more frequent cleaning and checks. Each GS IT AMC has at least four preventive visits a year, which is also the SIRA minimum. We add visits when your site needs them.",
    },
    {
      question: "Is a CCTV maintenance contract mandatory in Dubai?",
      answer:
        "For facilities regulated by SIRA, yes. SIRA's Preventive Systems Manual (Administrative Resolution No. 13 of 2025) requires an annual maintenance contract with a company registered with SIRA, including at least four preventive maintenance visits a year. For other businesses and buildings it is not a legal requirement, but it is the most reliable way to keep the system recording. See SIRA-approved CCTV.",
      links: [{ text: "SIRA-approved CCTV", href: "/sira-approved-cctv-company-dubai" }],
    },
    {
      question: "Can you maintain an existing CCTV system installed by another company?",
      answer:
        "Yes. We usually start with a health check of the existing system that records the equipment, its condition and any faults, so we both know the system's condition when the contract starts.",
    },
    {
      question: "Do you repair CCTV systems that are not under an AMC?",
      answer:
        "Yes. Send us the fault and the number of cameras affected. An engineer diagnoses the problem and quotes the repair before any parts are replaced.",
    },
    {
      question: "Can we maintain a SIRA CCTV system in-house or hire any technician?",
      answer:
        "No. For SIRA-regulated facilities, CCTV maintenance must be carried out by a SIRA-approved service provider whose technicians hold valid SIRA licenses, such as GS IT. Internal staff without certification and unregistered technicians cannot legally service the system.",
    },
    {
      question: "What does a CCTV maintenance proposal include?",
      answer:
        "Before you sign, GS IT sends a CCTV maintenance proposal that lists the cameras, recorders and sites covered, the visit schedule, response times under the SLA, how parts are handled and the annual charges. A non-comprehensive quotation prices preventive visits, lists any included fault visits and the call-out rate, and bills replacement parts separately.",
    },
    {
      question: "How much does a CCTV AMC cost in Dubai?",
      answer:
        "The cost depends on the number of cameras, recorders and sites, the age and condition of the equipment, the AMC type, how many preventive visits you need each year and the response arrangements. GS IT gives you a quote after reviewing your system.",
    },
  ],
};

export const relatedLinks = {
  title: "Related",
  links: [
    { text: "CCTV company in Dubai", href: "/cctv-solutions" },
    { text: "SIRA-approved CCTV", href: "/sira-approved-cctv-company-dubai" },
    { text: "CCTV cabling", href: "/cctv-cabling" },
    { text: "IT AMC", href: "/it-amc-dubai" },
  ],
};

// "Get a CCTV AMC or Repair Quote": the common call-to-action with form (FooterCtaWithForm), over the CTA photo.
// The field names "Service" and "Comment" are what the form dashboard reads for "cctv_amc_enquiry".
export const quoteData: FormCtaItem & { form: CallbackFormData } = {
  tag: "Get a quote",
  heading: "Get a CCTV AMC\n or Repair Quote",
  highlightLast: 3,
  description: "Need scheduled maintenance or help with a CCTV fault? Tell us how many sites and cameras you have and what needs attention. We'll review your system and send an itemized AMC proposal or repair quote.",
  backgroundImage: `${IMG}/cctv-amc-cta-banner.webp`,
  mobbanner: `${IMG}/mob-cctv-amc-cta-banner.webp`,
  cta: contactData.phone,
  ctaHref: contactData.phoneHref,
  ctaIcon: "Phone",
  secondaryCta: contactData.email,
  secondaryCtaHref: contactData.emailHref,
  secondaryCtaIcon: "Mail",
  form: {
    title: "Tell Us About Your System",
    submitText: "Submit request",
    fields: [
      {
        name: "Service",
        label: "What do you need?",
        type: "select",
        required: true,
        placeholder: "Select a service",
        options: ["Comprehensive CCTV AMC", "Non-comprehensive CCTV AMC", "CCTV repair", "One-time service or health check", "Not sure yet"],
      },
      {
        name: "Comment",
        label: "System details or fault",
        type: "textarea",
        rows: 4,
        placeholder: "Example: Three Dubai branches, 24 cameras. Two cameras at our warehouse have stopped recording.",
      },
      { name: "name", label: "Name", type: "text", required: true, placeholder: "Your name", autoComplete: "name", half: true },
      { name: "company", label: "Company name", type: "text", placeholder: "Company name", autoComplete: "organization", half: true },
      { name: "email", label: "Email", type: "email", required: true, placeholder: "name@company.com", autoComplete: "email", half: true },
      { name: "phone", label: "Phone", type: "tel", required: true, placeholder: "+971", autoComplete: "tel", half: true },
    ],
  },
};
