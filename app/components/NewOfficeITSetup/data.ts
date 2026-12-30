

import {  portfolioData } from "@/app/components/common/data";

export const BannerFormItem = {
  tag: "Plan · Build · Integrate · Go-Live",
  heading: "New Office IT Setup in Dubai",
  highlightLast: 3, // "Setup in Dubai" highlighted
  description:
    "Turn your empty floor plan into a connected workspace. GS IT handles the technology side of your new office setup in Dubai, deploying network, cabling, security, AV, ELV, and cloud as one unified system, ready for your scheduled move-in.",
  backgroundImage: "/assets/images/new-office-it-setup/banner1.jpeg",
  mobbanner: "/assets/images/new-office-it-setup/new-office-hero-mobile.jpg", // phones: crop of the desktop photo (340px tall)
  // One alt for every screen size; also the share (OG/Twitter) and schema image alt
  backgroundImageAlt: "Open-plan office workstations with desktop monitors",
  buttons: [
    {
      text: "Explore our services",
      icon: "ArrowRight",
      bgButton: "bg-primary",
      dark: true,
      href: "#solutions",
      hideUrl: true,
    },
    {
      text: "Book a consultation",
      icon: "ArrowRight",
      bgButton: "bg-transparent",
      dark: false,
      href: "#get-started",
      hideUrl: true,
      hoverScroll: true,
    },
  ],
  points: [
    { value: `${portfolioData.years}+ Years` },
    { value: "100+", desc: "Certified engineers" },
    { value: "SIRA-approved", desc: "CCTV in Dubai" },
    { value: "IT · AV · ELV", desc: "One project plan" },
  ],
};

 export const officeSetupData = {
  tag: "360° Office Technology",
  heading: "One Plan. One Partner.\nEvery Technology Your Office Needs.",
  highlightLast: 5,
  paragraphs: [
    "GS IT manages the entire IT setup for new offices under one coordinated plan. We combine IT infrastructure, networking, cloud, cybersecurity, AV, and ELV systems, including CCTV, access control, and communication, into a single integrated setup.",
    "From <a href='/structured-cabling-company' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>structured cabling</a> and <a href='/endpoint-security' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>endpoint security</a> to <a href='/meeting-room-solutions' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>meeting room AV</a>, we precisely manage every project phase through planning, supply, installation, testing, and handover. After go-live, an optional IT AMC plan provides maintenance and technical support for your workplace.",
  ],
  image: "/assets/images/new-office-it-setup/main.jpeg",
  imageAlt: "Open-plan office with rows of workstations, monitors and ergonomic chairs ready for staff",
};
export const servicesGridData = {
  tag: "Our Services",
  heading: "Complete IT Services\nfor Your New Office",
  highlightLast: 4,
  subhead:
    "A new office runs best when its technology is planned as carefully as the space itself, and GS IT takes care of that, both before and after the move.",
  cards: [
    {
      title: "Office IT Planning & Design",
      description:
        "We assess your office layout, business needs, and move-in schedule to create a coordinated technology plan.",
      items: [
        "Site Survey & Floor-Plan Review",
        "User & Technology Requirements",
        "IT Infrastructure & System Design",
        "Internet & ISP Coordination",
        "Equipment Selection & Bill of Quantities (BOQ)",
        "Fit-Out Coordination & Project Timeline",
      ],
    },
    {
      title: "Cabling, Racks & Power Infrastructure",
      description:
        "Physical network pathways, server racks, and backup power units are installed in direct coordination with fit-out timelines.",
      items: [
        "Structured Copper & Fiber Cabling",
        "Data Outlets & Floor Boxes",
        "Network Racks & Patch Panels",
        "Cable Management & Labeling",
        "UPS & Power Protection",
        "Power & Cooling Coordination",
      ],
    },
    {
      title: "Network, Cloud & Cybersecurity",
      description:
        "Secure access protocols, wireless coverage, and cloud accounts are configured to keep staff connected across all systems.",
      items: [
        "Internet & Network Configuration",
        "Switching & Business Wi-Fi",
        "Firewall & Secure Remote Access",
        "Microsoft 365 & Business Email",
        "User Identity & Access Management",
        "Servers, Storage & Backup",
      ],
    },
    {
      title: "Workplace Devices & Physical Security",
      description:
        "We prepare employee devices, business calling and physical security around your daily office operations.",
      items: [
        "Computers & Laptops",
        "Printers & Shared Devices",
        "Device Management",
        "IP Phones & Business Calling",
        "Biometric Attendance & Intercom",
        "CCTV & Access Control",
      ],
    },
    {
      title: "Meeting Rooms & AV Systems",
      description:
        "Conference rooms are equipped with displays, audio and wireless sharing for presentations, video calls and board meetings.",
      items: [
        "Meeting Rooms & Boardrooms",
        "Video Conferencing Systems",
        "Displays & Interactive Screens",
        "Microphones, Speakers & Audio Systems",
        "Room Control & Booking Systems",
        "Digital Signage",
      ],
    },
    {
      title: "System Testing & Office Readiness",
      description:
        "Rigorous operational testing across wireless, voice, and security platforms ensures complete functional readiness for your staff.",
      items: [
        "Network & Wi-Fi Coverage Checks",
        "User Login & Application Testing",
        "Phone & Video Conferencing Tests",
        "CCTV & Access Control Validation",
        "Backup & Recovery Testing",
        "Issue Resolution & Acceptance Checks",
      ],
    },
    {
      title: "Training, Handover & Go-Live",
      description:
        "Authorized staff receive system documentation, admin access credentials, and hands-on guidance before official site move-in.",
      items: [
        "User Training & System Walkthrough",
        "As-Built Drawings & Documentation",
        "Asset & Configuration Records",
        "Secure Administrator Access Handover",
        "Go-Live & Move-In Assistance",
        "Project Sign-Off",
      ],
    },
    {
      title: "IT AMC & Ongoing Maintenance",
      description:
        "Keep your office supported with maintenance and technical assistance under an agreed scope and SLA.",
      items: [
        "Remote & On-Site IT Support",
        "Preventive Maintenance",
        "Network & System Monitoring",
        "Backup & Security Reviews",
        "SLA-Based Support & Escalation",
        "Service Reporting & Account Management",
      ],
      highlight: true,
      cta: { text: "Explore IT AMC plans", href: "/it-amc-dubai" },
    },
  ],
};
export const businessEnvironmentsData = {
  tag: "Business Environments",
  heading: "Office IT Setup for Every\nBusiness Size & Structure",
  highlightLast: 4,
  subhead:
    "Whether establishing a standalone workplace or setting up a branch office in Dubai, GS IT provides technology structured for your scale.",
  data: [
    {
      icon: "Building2",
      title: "Corporate Offices",
      description:
        "Reliable networks, secure Wi-Fi, employee devices, and meeting rooms for everyday productivity.",
    },
    {
      icon: "Globe",
      title: "Regional Offices",
      description:
        "Local office technology aligned with head-office network, cloud, and security standards.",
    },
    {
      icon: "ChartNoAxesCombined",
      title: "Growing Businesses",
      description:
        "Flexible infrastructure with room for additional users, devices, and workspaces as you grow.",
    },
    {
      icon: "Map",
      title: "Multi-Location Businesses",
      description:
        "Consistent IT standards, secure connectivity, and centralized management across offices.",
    },
  ],
};
export const deliveryProcessData = {
  tag: "Our Delivery Process",
  heading: "From Planning\nto Ongoing Support",
  highlightLast: 3,
  subhead:
    "Clear progress updates throughout your new office IT setup help leadership plan the launch and address delays early.",
  data: [
    { icon: "LandPlot", title: "Site Survey", description: "Assess your space and needs",url:""},
    { icon: "PanelsTopLeft", title: "IT Planning & Design", description: "Define systems and layout",url:"" },
    { icon: "Box", title: "Procurement", description: "Source approved equipment",url:"" },
    { icon: "Wrench", title: "Installation", description: "Install cabling and systems",url:"" },
    { icon: "SlidersHorizontal", title: "Configuration & Integration", description: "Connect systems to work together",url:"" },
    { icon: "TextSearch", title: "Testing & Validation", description: "Verify performance and readiness",url:"" },
    { icon: "Handshake", title: "Handover & Go-Live", description: "Prepare your team and launch" ,url:""},
    { icon: "Toolbox", title: "IT AMC & Ongoing Support", description: "Continue with an optional AMC plan",url:"/it-amc-dubai" },
  ],
};
export const whyGsitDeliversData = {
  tag: "Why GS IT",
  heading: "How GS IT Delivers\na Complete Office IT Setup",
  highlightLast: 5,
  subhead:
    "GS IT, GS AV, GS IT Security, and GS Digital operate as a unified team to bring your new office to life. We handle the planning, deployment, and integration of core network infrastructure, AV systems, cybersecurity, ELV, physical security, and business software under a single project plan, coordinated delivery, and one point of contact.",
  cards: [
    {
      logo: "/assets/images/new-office-it-setup/1.svg", // update paths
      logoAlt: "GS IT",
      title: "IT Infrastructure, Cloud &\nCybersecurity",
      description:
        "Cabling, networks, Wi-Fi, servers, computers, Microsoft 365, firewalls and endpoint protection, configured for your team.",
      gradient: "from-[#E8ECF5]",
    },
    {
      logo: "/assets/images/new-office-it-setup/2.svg",
      logoAlt: "GS AV",
      title: "Enterprise\nAudio-Visual",
      description:
        "Meeting rooms, boardrooms, conferencing, displays and room controls, integrated for everyday collaboration.",
      gradient: "from-[#E6F5F1]",
    },
    {
      logo: "/assets/images/new-office-it-setup/3.svg",
      logoAlt: "GS IT Security",
      title: "ELV &\nPhysical Security",
      description:
        "SIRA-approved CCTV, access control and communication systems, planned around your office and security requirements.",
      gradient: "from-[#F4F8E8]",
    },
    {
      logo: "/assets/images/new-office-it-setup/4.svg",
      logoAlt: "GS Digital",
      title: "Business Apps &\nDigital Solutions",
      description:
        "Business applications, workflow automation, AI tools and digital assets, customized to your organizational requirements.",
      gradient: "from-[#FCE9E9]",
    },
  ],
  footer:
    "From the first floor plan to go-live and ongoing support, our specialists work together to deliver a connected workplace.",
};




export const recomData = {
    backgroundImage: "/assets/images/new-office-it-setup/ctabanner.jpeg",
  mobbanner: "/assets/images/new-office-it-setup/new-office-cta-mobile.jpg", // phones: crop of the desktop photo (340px tall)
  imageAlt: "Business professional in a suit on a phone call at a desk behind a glass office wall",
  tag: "Get Started",
  heading: "Moving into a New Office?\nLet's Plan Your IT Setup.",
  highlightLast: 10, // whole heading blue, as in the handoff
  description:"Request a call to discuss your floor plan, headcount and move-in date. We will review the space and come back with a scoped plan for the whole technology environment.",
  points:["Floor plan or drawings","Target move-in date","Headcount and growth plan","Equipment you want to reuse"],
  // Hidden: the form beside this section is the only action
  // cta: "Plan My office IT setup",
  // ctaHref:"#",
  // secondaryCta:"See how we Deliver",
  // secondaryCtaHref:"#",
  // Callback form shown on the right of this section (moved from the banner)
  form: {
    title: "Request a Call Back",
    titleAs: "p" as const,
    subtitle: "Tell us about your new office IT setup",
    submitText: "Submit request",
    userOptions: ["1 - 10", "11 - 25", "26 - 50", "51 - 100", "101+"],
  },
 };

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions ",
  highlightLast:3,
faqData: [
  {
    question: "What does a new office IT setup include?",
    answer:
      "A complete new office IT setup starts with planning and design, followed by the structured cabling, network switching, Wi-Fi, firewall and internet that connect your team. Based on how your office operates, it can extend to servers or cloud services, laptops and other endpoints, IP telephony, meeting-room AV, CCTV, access control and business applications. It also includes the configuration, integration, testing, documentation, and handover that turn installed equipment into a working office.",
  },
  {
    question: "What should be planned before setting up IT for a new office?",
    answer:
      "Before setting up office IT in Dubai, plan headcount and growth, the floor plan and desk layout, comms-room location, power and cooling, internet providers, meeting spaces, security zones, the cloud and identity platform, and which existing equipment will be reused. Settling these decisions early ensures the new office IT infrastructure setup accounts for proper cable routes and rack capacity before the fit-out design is frozen.",
  },
  {
    question: "When should we bring an IT partner into a new office project?",
    answer:
      "As early as possible, ideally when the floor plan is still being finalized. Cable containment, floor boxes, comms-room ventilation and power are far easier to plan at the design stage than to retrofit after ceilings and partitions are built.",
  },
  {
    question: "Who should manage a complete office technology deployment?",
    answer:
      "One accountable partner should manage the entire office technology setup, ideally brought on board before fit-out plans are finalized. That partner owns the architecture, coordinates the specialist trades and signs off end-to-end testing, which closes the integration gaps that occur when cabling, networking, AV, and security are sourced from separate vendors.",
  },
  {
    question: "How long does a new office IT setup take?",
    answer:
      "It depends on office size, the systems involved, equipment lead times, the ISP connection date, and the fit-out program. GS IT confirms a schedule after the site survey and aligns the office IT setup schedule to your target move-in date.",
  },
  {
    question: "What is the cost of setting up branch office IT in Dubai?",
    answer:
      "The cost of setting up branch office IT in Dubai depends on user count, floor area, required hardware redundancy, and specific security or AV standards. GS IT reviews your office layout, existing corporate standards and operational scale, and provides a quote for the office IT solutions your branch needs.",
  },
  {
    question: "What are the key things required for new office IT setup projects?",
    answer:
      "Up-to-date floor plans and an agreed date for ISP internet delivery come first in new office IT setup projects. The setup itself requires structured network cabling, secure network racks, cable containment and endpoint hardware, with coordinated project management across all tech trades.",
  },
  {
    question: "What should be tested before an office goes live?",
    answer:
      "A new office IT setup in Dubai requires rigorous validation: test every cabling point, Wi-Fi coverage across the floor, internet speed and failover, firewall rules, printing, voice calls, video conferencing, CCTV recording, door access, and a full employee sign-in on a real device. Testing should mirror how people will use the office on their first day.",
    links: [{ text: "video conferencing", href: "/video-conferencing-solutions" }],
  },
  {
    question: "What documentation do we receive at handover?",
    answer:
      "You receive a comprehensive handover pack that includes as-built drawings, rack layouts, the IP and VLAN plan, an asset register, configuration records, test results and user guides, with admin credentials delivered securely. This ensures your team or a support partner can manage your new office IT setup smoothly following go-live.",
  },
  {
    question: "Is a new office IT setup different from IT relocation?",
    answer:
      "Yes. A new office setup designs and builds the technology environment for a space, while IT relocation focuses on moving existing equipment and systems with minimal downtime. Many moves need both: a new design for the new space, and a planned move of the equipment worth keeping.",
    links: [{ text: "IT relocation", href: "/it-relocation" }],
  },
  {
    question: "Do CCTV systems in a new Dubai office need SIRA approval?",
    answer:
      "Depending on the type of premises, CCTV and security systems in Dubai may need to meet SIRA requirements. GS IT designs and installs SIRA-approved CCTV in Dubai where those requirements apply, as part of the same project as the network.",
  },
  {
    question: "What happens after the office goes live?",
    answer:
      "Your in-house team can run the office using the handover pack, or GS IT can continue to support it. Ongoing support is arranged separately, for example through an IT AMC.",
    links: [{ text: "IT AMC", href: "/it-amc-dubai" }],
  },
],
};
export const comparisonPartnerData = {
  tag: "Why One Partner",
  heading: "Multiple Vendors vs\nOne Coordinated Partner",
  highlightLast: 3,
  subhead:
    "Managing workplace technology under one accountable partner keeps responsibilities clear across setup phases.",
  headers: {
    area: "Project area",
    typical: "With multiple vendors",
    gsitTitle: "With GS IT",
    gsitSub: "One coordinated team",
    badge: "Recommended",
  },
  rows: [
    { area: "Planning", typical: "Each vendor plans its own scope from its own drawings", gsit: "One architecture for every system, agreed before ordering" },
    { area: "Vendor coordination", typical: "Your team or the fit-out contractor chases each trade", gsit: "One project lead sequences cabling, network, AV and ELV" },
    { area: "Infrastructure", typical: "Racks, power and containment sized for one package", gsit: "Space, power and cooling planned for all systems and future growth" },
    { area: "Network", typical: "Configured without knowing what AV, voice or CCTV needs", gsit: "Network designed around every connected device: phones, cameras, AV and Wi-Fi access points" },
    { area: "AV", typical: "Rooms installed, then found to lack network points or platform integration", gsit: "Rooms designed with network, calendar and video platform from the start" },
    { area: "Security", typical: "Firewall, CCTV and access control treated as unrelated jobs", gsit: "Segmentation, firewall policy, CCTV and access control designed together" },
    { area: "Configuration", typical: "Default settings, mixed naming, scattered credentials", gsit: "One standard for naming, addressing and admin access across systems" },
    { area: "Testing", typical: "Each vendor tests its own equipment", gsit: "End-to-end tests across network, AV, voice and security" },
    { area: "Documentation", typical: "Partial, in different formats, sometimes missing", gsit: "One handover pack: drawings, IP plan, asset register, configuration records and test results" },
    { area: "Handover", typical: "Several handovers and unclear ownership of issues", gsit: "One handover, one sign-off, one contact after go-live" },
  ],
};
export const handoverCardsData = {
  tag: "Project Handover",
  heading: "A Complete Handover. A Confident Start.",
  highlightLast: 3,
  subhead:
    "Receive the documentation, secure access and practical guidance to run your workplace with confidence.",
  cards: [
    {
      title: "Know Your Office",
      items: [
        {
          title: "As-Built Drawings",
          description: "Cable routes, outlet numbering and rack layouts.",
        },
        {
          title: "IP & Network Plan",
          description: "VLANs, IP ranges, Wi-Fi networks and firewall zones.",
        },
      ],
    },
    {
      title: "Keep Your Records",
      items: [
        {
          title: "Asset Register",
          description: "Device details, serial numbers and warranty dates.",
        },
        {
          title: "Configuration Records",
          description: "Firewall, switching and Microsoft 365 settings.",
        },
      ],
    },
    {
      title: "Take Control",
      items: [
        {
          title: "Secure Admin Access",
          description: "Administrator credentials transferred securely.",
        },
        {
          title: "Test Results",
          description: "Cabling, Wi-Fi, phone and video-meeting checks.",
        },
      ],
    },
    {
      title: "Ready to Operate",
      items: [
        {
          title: "User Training & Guides",
          description: "Staff walkthrough and meeting-room quick guides.",
        },
        {
          title: "Support & Escalation",
          description: "Who to contact and how to escalate an issue.",
        },
      ],
    },
  ],
};



export interface InsightCardItem {
  id: string;
  category: string;
  date: string;
  title: string;
  description: string;
  imageSrc: string;
  linkHref: string;
  isHighlighted?: boolean; // For cards with special button styles (like the dark blue action button on card 1)
}

export const latestInsightsData = {
  header: {
    tag: "LATEST INSIGHTS",
    heading: "Practical IT &\nSecurity Knowledge",
    highlightLast: 2, // Highlights "Security Knowledge"
    subhead: "Guidance from our engineers on keeping your business secure, stable, and future-ready.",
  },
  insights: [
    {
      id: "insight-1",
      category: "CYBER SECURITY",
      date: "13 APR 2026",
      title: "Overcoming Common Video Conferencing Challenges with Advanced Technologies",
      description: "How AI, 4K video, and advanced security features solve common video conferencing problems and boost hybrid team productivity.",
      imageSrc: "/images/insights/cyber-security.jpg",
      linkHref: "#insight-1",
      isHighlighted: true,
    },
    {
      id: "insight-2",
      category: "IT AMC",
      date: "13 APR 2026",
      title: "Why Choose IT AMC Instead of On-Demand IT Support in Dubai?",
      description: "Tired of IT downtime? How an IT AMC in Dubai delivers proactive monitoring and costs to keep your systems stable 24/7.",
      imageSrc: "/images/insights/it-amc.jpg",
      linkHref: "#insight-2",
    },
    {
      id: "insight-3",
      category: "AUDIO VISUAL",
      date: "13 APR 2026",
      title: "Overcoming Common Video Conferencing Challenges with Advanced Technologies",
      description: "How AI, 4K video, and advanced security features solve common video conferencing problems and boost hybrid team productivity.",
      imageSrc: "/images/insights/audio-visual.jpg",
      linkHref: "#insight-3",
    },
  ],
};
