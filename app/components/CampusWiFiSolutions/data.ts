import { portfolioFormatted } from "@/app/components/common/data";
import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "Large Area Wi-Fi Coverage · Dubai & UAE · Since 2013",
  heading: "Scalable Enterprise & \n Campus Wi-Fi Solutions",
  highlightLast: 3,
  description: "GS IT plans and installs enterprise and campus Wi-Fi solutions for organizations running large multi-building sites across the UAE.",
  backgroundImage: "/assets/images/campuswi-fi/enterprise-wifi-banner.jpg",
  mobbanner: "/assets/images/campuswi-fi/enterprise-wifi-mob-banner.jpg", // also the share image (seo.ts)
  // One alt for every screen and the share image, from the SEO handoff
  backgroundImageAlt: "People working on laptops at an outdoor table on a sunny campus",
  points: [
    { value: `${portfolioData.years}+`, desc: "Years delivering Wi-Fi solutions across the UAE" },
    { value: "6, 6E & 7", desc: "Wi-Fi standards installed" },
    { value: "Survey-led", desc: "Coverage planned before final quote" },
    { value: "1 contract", desc: "For cabling & wireless" }
  ],
  buttons: [
    {
      text: "Explore our services",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#services", // the "Advanced Wi-Fi Connectivity" section (id set in Index.tsx)
      hideUrl: true,
    },
    {
      text: "Book a consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai", // same page as the other contact CTAs on this page
    },
  ],
};
 
export const servicesData = {
  tag: "Engagement Points",
  heading: "Where We Fit into \n Your Campus Wi-Fi Project",
  highlightLast: 4,
  subhead: "GS IT joins at the stage your project needs, including new builds, upgrades, expansions and provider changes.",
servicesData: [
  {
    icon: "Wifi",
    title: "New Site or Fit-Out",
    description: "Synchronized wireless design and cabling execution prior to ceiling closure.",
    featured: true,
  },
  {
    icon: "Binoculars",
    title: "Existing Network Rebuild",
    description: "We survey what is already installed, then rebuild the parts that fail under load.",
    featured: true,
  },
  {
    icon: "Expand",
    title: "Expansion to New Blocks",
    description: "New buildings join your existing controller without replacing what already works.",
    featured: true,
  },
  {
    icon: "HeartHandshake",
    title: "Handover From Another Provider",
    description: "We take over networks installed by others after a full audit of the current setup.",
    featured: true,
  },
],
};


export const partnersHeaderData = {
  tag: "Wi-Fi Partners",
  heading: "Our Technology Partners ",
  highlightLast: 1,
}
export const partnerslogoData = [
  { src: "/assets/images/partners/cisco-logo.svg", alt: "Cisco logo" },
  { src: "/assets/images/partners/hpe-logo.png", alt: "HPE logo" },
  { src: "/assets/images/partners/fortinet-logo.svg", alt: "Fortinet logo" },
  { src: "/assets/images/partners/ubiquiti-unifi-logo.png", alt: "Ubiquiti UniFi logo" },
  { src: "/assets/images/partners/omada-tp-link-logo.png", alt: "Omada by TP-Link logo" },
  { src: "/assets/images/partners/huawei-logo.png", alt: "Huawei logo" },
];





export const recomData = {
  backgroundImage: "/assets/images/campuswi-fi/ctabanner.jpeg",
  mobbanner: "/assets/images/campuswi-fi/mob-ctabanner.jpeg",
  tag: "Get Started",
  heading: "Need Reliable Wi-Fi Across \n Large Multi-Site Campuses?",
  highlightLast: 9,
  description: "Speak with our network specialists to map out unified campus Wi-Fi solutions for your property.",
points:['Complimentary site walkthrough','Survey-led coverage design','Indicative budget range provided','Response within one working day'],
  cta: "Talk to Wi-Fi experts",
  ctaHref: "/contact-it-services-dubai",
};



export const industriesData = {
  tag: "INDUSTRIES WE SERVE ",
  heading: "Enterprise Wi-Fi Networks \n for Diverse Sectors",
  highlightLast: 3,
  subhead:
    "High-demand environments across the UAE trust GS IT for wireless networks that hold up under challenging operational conditions and growing device loads.",
data: [
  {
    icon: "GraduationCap",
    title: "Universities & Colleges",
    description: "Lecture halls and dorms each require distinct access point density.",
    href: "",
  },
  {
    icon: "Hospital",
    title: "Hospitals & Clinics",
    description: "Mobile medical tools need stable roaming along all ward corridors.",
    href: "",
  },
  {
    icon: "Handshake",
    title: "Hotels & Resorts",
    description: "Separated networks give guests fast Wi-Fi across rooms and pools.",
    href: "",
  },
  {
    icon: "Warehouse",
    title: "Warehouses & Yards",
    description: "High racking and metal inventory alter signal paths across aisles.",
    href: "",
  },
  {
    icon: "Landmark",
    title: "Government Campuses",
    description: "Strict user isolation and clear audit logs support campus security policies.",
    href: "",
  },
  {
    icon: "ShoppingCart",
    title: "Retail & Mall Floors",
    description: "Payment systems receive priority traffic over guest web browsing.",
    href: "",
  },
  {
    icon: "Building2",
    title: "Commercial Business Parks",
    description: "Integrated Wi-Fi powers both IoT sensor data and user connectivity.",
    href: "",
  },
],

industryCTA: {
  title: "Your Environment",
  description: `Trusted by ${portfolioFormatted.clients}+ clients across diverse sectors. Let's discuss your site.`,
  href: "/contact-it-services-dubai",
},
};
  export const serverChoicesData = {
  tag: "Overview",
  heading: "Building Reliable Campus \n Wi-Fi Networks Across the UAE ",
  highlightLast: 5 ,
  subhead:
    "GS IT delivers enterprise and campus Wi-Fi solutions for office towers, healthcare facilities, hospitality environments, education campuses and industrial sites across the Emirates. Unlike standard business Wi-Fi, enterprise Wi-Fi brings all access points under central control, with fast roaming and separate networks for guests and staff.",
 items: [
  {
    type: "card",
    icon: "Merge",
    title: "Unified Campus Coverage",
    description: "Connect every building, outdoor courtyard, and perimeter road through a single, coordinated Wi-Fi rollout.",
  },
  {
    type: "card",
    icon: "Box",
    title: "High-Density Planning",
    description: "Lecture theaters, wards and warehouse aisles each receive a capacity model matched to their real user load.",
  },
  {
    type: "image",
    image: "/assets/images/campuswi-fi/overview1.jpeg",
    alt: "Student sitting on campus steps working on a laptop",
    title: "",
  },
  {
    type: "image",
    image: "/assets/images/campuswi-fi/overview2.jpeg",
    alt: "Four students studying together at an outdoor campus table",
    title: "",
  },
  {
    type: "card",
    icon: "LandPlot",
    title: "Live-Site Sequencing",
    description: "Teaching terms, shift patterns, and guest occupancy decide when each campus area upgrades to the new Wi-Fi.",
  },
  {
    type: "card",
    icon: "BookCheck",
    title: "Documented Delivery",
    description: "Your team receives complete network records and validation readings to support future maintenance.",
  },
],
};
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions \n on Enterprise & Campus Wi-Fi ",
  highlightLast: 7,
  faqData: [
  {
    question: "How many access points will a large site need?",
    answer: "The access point count depends on user density and building materials far more than the total square meters. A lecture hall holding 300 students needs many more radios than a warehouse of the same size. We calculate the figure after the site survey and list it zone by zone, so the cost of campus-wide Wi-Fi is clear before you commit to anything.",
  },
  {
    question: "How long does an enterprise and campus Wi-Fi project take?",
    answer: "A single building of moderate size usually takes two to four weeks from survey to handover. Multi-building campus Wi-Fi solutions take longer because cabling between blocks and any civil work controls the pace. You receive a dated schedule once the design is approved, and each phase is confirmed with your team in advance.",
  },
  {
    question: "Can installation happen while the site keeps operating?",
    answer: "Yes, installation runs zone by zone, so daily operations can continue with minimal disruption. We move each area onto the new network during agreed low-traffic hours. Occupied floors keep their existing connection until coverage in that zone has been tested and signed off.",
  },
  {
    question: "Do existing switches and cabling need replacing?",
    answer: "Usually, only part of it does. Access points on current standards draw more power and need more uplink capacity than older cabling can carry. We check switch capacity and cable grade during the survey, then list only the sections that genuinely need upgrading.",
    links: [{ text: "cabling", href: "/structured-cabling-company" }],
  },
  {
    question: "How is outdoor coverage powered and connected?",
    answer: "Outdoor access points are powered over Ethernet from the nearest indoor switch room. Copper runs are limited to 100 meters, so anything further needs a fiber link and a weatherproof enclosure holding a local switch. Large area Wi-Fi coverage across open ground normally uses both methods together.",
    links: [{ text: "fiber link", href: "/structured-cabling-company" }],
  },
  {
    question: "Will devices stay connected when users move between buildings?",
    answer: "Yes, in most cases, when coverage is continuous and all access points share the same SSIDs and security settings under one controller or cloud system. Built-in roaming standards help devices move between access points without a fresh login, and our technicians test this during the final validation walk.",
  },
  {
    question: "Can buildings in different emirates run under one management system?",
    answer: "Yes. A cloud-managed platform brings sites in Dubai, Abu Dhabi and Sharjah into a single console. Each location keeps its own internet link while policy and firmware are managed centrally across the enterprise Wi-Fi network. Configuration changes can be pushed to all sites at once from one dashboard.",
  },
  {
    question: "What happens if coverage falls short after installation?",
    answer: "We correct it before the project is signed off. A validation walk after installation compares measured signal levels against the design targets in each zone. Any shortfall is fixed within the agreed scope, and the best enterprise Wi-Fi results usually come from this second round of measurement.",
  },
  {
    question: "Who manages the network after handover?",
    answer: "GS IT manages it under a managed Wi-Fi agreement or an AMC. Both options cover monitoring, firmware updates, and fault resolution for the wireless network. Support requests raised without one of these agreements in place are handled as separate chargeable visits.",
    links: [
      { text: "managed Wi-Fi agreement", href: "/managed-wifi-solutions-dubai" },
      { text: "AMC", href: "/it-amc-dubai" },
    ],
  },
  {
    question: "What does GS IT need before a design can be produced?",
    answer: "We need floor plans, expected user counts per area, and access to the site for a survey. Details of the existing switches and internet links help us size the uplink side correctly. With that information, we can scope enterprise Wi-Fi solutions around your building.",
  },
],
};

export const BridgingData = {
  tag: "Scope Mapping",
  heading: "How Your Requirements \n Shape Our Wi-Fi Architecture",
  highlightLast: 4, 
  subhead: "Our enterprise Wi-Fi design solutions address your site's core operational needs.",
  headers: {
  scenario: "What You Need",
  with: "What We Deliver",
},
table: [
  {
    scenario: "Coverage across courtyards, car parks and walkways",
    with: "Weather-rated units with copper or fiber links and enclosures sealed for UAE summers",
  },
  {
    scenario: "No dropped sessions when staff walk between buildings",
    with: "Unified AP clusters configured with fast-roaming standards across all zones",
  },
  {
    scenario: "Guest access separated from internal systems",
    with: "A separate portal network carrying its own VLAN and filtered internet access",
  },
  {
    scenario: "Hundreds of devices in one hall without slowdown",
    with: "High-density AP layouts calculated by per-user bandwidth and active device counts",
  },
  {
    scenario: "Hardware still supported in five years",
    with: "Current enterprise access points, selected with the manufacturer's support period in mind",
  },
  {
    scenario: "Accurate pricing for financial planning",
    with: "Hardware counts confirmed after the survey and design, before the final quote",
  },
  {
    scenario: "Minimal disruption to daily site operations",
    with: "A phased schedule agreed against your term dates or your shift patterns",
  },
  {
    scenario: "A system easy for internal IT to manage",
    with: "Full drawings, configuration exports and a walkthrough session at handover",
  },
],
};
export const WifiServicesData = {
  tag: "Our Services",  
  heading: "Advanced Wi-Fi Connectivity \n for Large Enterprises & Campuses ",
  highlightLast: 5 ,
  subhead:
    "GS IT's campus Wi-Fi services support Wi-Fi 6, 6E and 7, with networks planned for high-density sites.",
  items: [
    {
      image: "/assets/images/campuswi-fi/ser1.jpeg",
      title: "Campus Wi-Fi Network Design",
      description: "Our team maps radio signal behavior across campus floors to plan AP layout.",
    },
    {
      image: "/assets/images/campuswi-fi/ser2.jpeg",
      title: "Outdoor & Perimeter Coverage",
      description: "Weatherproof access points keep yards and open walkways connected to Wi-Fi.",
    },
    {
      image: "/assets/images/campuswi-fi/ser3.jpeg",
      title: "Controller & Cloud Setup",
      description: "Access points connect to one central controller or cloud console for unified control.",
    },
    {
      image: "/assets/images/campuswi-fi/ser4.jpeg",
      title: "Multi-Building Interconnectivity",
      description: "We run certified fiber and copper lines to link distributed switch rooms together.",
    },
    {
      image: "/assets/images/campuswi-fi/ser5.jpeg",
      title: "Secure Access Configuration",
      description: "User groups receive custom security settings, network isolation, and logins.",
    },
    {
      image: "/assets/images/campuswi-fi/ser6.jpeg",
      title: "Managed Wi-Fi Solutions",
      description: "Our technical team manages daily network monitoring, fixes, and updates for you.",
      href: "/managed-wifi-solutions-dubai",
    },
  ],
};
export const ITArchitectureData = {
  tag: "Why Choose Us",
  heading: "Experienced Engineering for \n Large Campus Wi-Fi Deployments",
  highlightLast: 4,
  subhead:
    "Dedicated project oversight helps keep enterprise wireless installations in Dubai on schedule and limits disruption to live operations.",
  items: [
  {
    type: "card",
    title: `${portfolioData.years}+ Years of Regional \n Experience`,
    description: "Local project knowledge helps us plan for the access and approval needs of complex sites.",
  },
  {
    type: "card",
    title: "Single-Partner Simplicity",
    description: "GS IT delivers cabling and wireless under a single contract, with one accountable partner.",
  },
  {
    type: "card",
    title: "Compliance-Driven \n Design",
    description: "Network designs follow applicable TDRA requirements and your site's security policies.",
  },
  {
    type: "card",
    title: "Phased Execution on \n Active Sites",
    description: "Installations follow a clear phased timeline to avoid disrupting your ongoing operations.",
  },
  {
    type: "card",
    title: "Vendor-Agnostic \n Procurement",
    description: "We define site specifications first, then match equipment to your exact operational needs.",
  },
  {
    type: "card",
    title: "Post-Handover \n Continuity",
    description: "A dedicated AMC helps keep your network healthy through proactive monitoring and long-term support.",
  },
],
};
export const postdevelopmentData = {
  tag: "Deployment Phases ",
  heading: "Structured Wi-Fi Rollout in \n Large Enterprises & Campuses",
  highlightLast: 4,
  subhead:
    "GS IT manages your campus Wi-Fi installation through one point of contact, with specialists for design, cabling and configuration.",
data: [
  {
    number: "01",
    title: "Site Walkthrough",
    description: "Engineers record layout details, user counts, and active dead zones across every floor.",
  },
  {
    number: "02",
    title: "RF Measurement",
    description: "Live readings, or modeling from plans on new sites, show signal strength and interference.",
  },
  {
    number: "03",
    title: "Coverage Design",
    description: "A heatmap models unit positions based on measured data and physical wall materials.",
  },
  {
    number: "04",
    title: "Proposal & Hardware",
    description: "Engineers confirm access point counts and recommend suitable hardware for your budget.",
  },
  {
    number: "05",
    title: "Cabling & Installation",
    description: "Technicians run cables, check power delivery to each port, and mount all units.",
  },
  {
    number: "06",
    title: "Configuration & Handover",
    description: "Engineers program VLANs and validate signal coverage before transferring all records.",
  },
],
};


