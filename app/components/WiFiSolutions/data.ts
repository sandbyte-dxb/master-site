import { portfolioFormatted } from "@/app/components/common/data";
import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "WI-FI 6/6E/7 DEPLOYMENT · DUBAI & UAE",
  heading: "Scalable Wi-Fi Solutions in Dubai for \n Modern Workplaces",
  highlightLast: 3,
  description: "GS IT designs and deploys secure, scalable wireless networks across the UAE, built for high-density environments, outdoor coverage, and enterprise-grade performance.",
  backgroundImage: "/assets/images/wi-fi-solutions/banner.jpeg",
  mobbanner: "/assets/images/wi-fi-solutions/hero-mobile.jpg",
  backgroundImageAlt: "Smiling professional working on a laptop in a bright office",
  points: [
    { value: `${portfolioData.years}+`, desc: "Years in IT deployment" },
    { value: "6, 6E & 7", desc: "Wi-Fi standards deployed" },
    { value: 'Secure', desc: "Access & policy control" },
    { value: "UAE", desc: "Indoor & outdoor coverage" }
  ],
  buttons: [
    {
      text: "Explore our solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#our-solutions",
      hideUrl: true,
    },
    {
      text: "Book a consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai",
    },
  ],
};

export const servicesData = {
  tag: "What We Fix",
  heading: "Major Wi-Fi \n Challenges We Solve",
  highlightLast: 3,
  subhead: "Thick walls, crowded channels and high user numbers can quickly expose the limits of consumer routers. Our professional Wi-Fi setup addresses the causes behind weak and unstable connections.",
servicesData: [
  {
    icon: "AlignHorizontalSpaceAround",
    title: "Patchy Coverage & Dead Zones",
    description: "Consumer APs struggle in large spaces. We plan access point placement around the areas you need covered.",
    href: "#",
    featured: true,
  },
  {
    icon: "SignalHigh",
    title: "Network Instability Under Load",
    description: "We plan capacity for peak usage to help the network stay stable when traffic spikes.",
    href: "#",
    featured: true,
  },
  {
    icon: "ShieldQuestion",
    title: "Weak Security Controls",
    description: "Our teams set up isolated, policy-driven segments for staff, guests and connected devices.",
    href: "#",
    featured: true,
  },
  {
    icon: "Users",
    title: "Fragmented Management",
    description: "We consolidate multiple configurations into a unified, easy-to-control operational framework.",
    href: "#",
    featured: true,
  },
  {
    icon: "Layers",
    title: "Limited Multi-Service Support",
    description: "Modern operations need networks that handle data, CCTV cameras, and IoT devices without congestion.",
    href: "#",
    featured: true,
  },
  {
    icon: "Cast",
    title: "Roaming Drops Across APs",
    description: "Careful tuning of access point overlap and roaming settings helps devices stay connected as people move.",
    href: "#",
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
  backgroundImage: "/assets/images/wi-fi-solutions/ctabanner.jpeg",
  mobbanner: "/assets/images/wi-fi-solutions/mob-ctabanner.jpg",
  tag: "Get Started",
  heading: "Ready to Switch to Professional Wi-Fi \n Solutions for Network Stability?",
  highlightLast: 11,
  description: "Connect with GS IT for expert Wi-Fi installation in Dubai, including design, deployment and ongoing support through an AMC or managed Wi-Fi plan.",

  cta: "Book a consultation",
  ctaHref: "/contact-it-services-dubai",
};



export const industriesData = {
  tag: "INDUSTRIES WE SERVE  ",
  heading: "Wi-Fi Solutions for \n Every Industry Across the UAE",
  highlightLast: 5,
  subhead:
    "GS IT deploys Wi-Fi solutions across the UAE's major sectors to meet high client density and cloud-based workflow requirements.",
  data: [
    {
      icon: "Handshake",
      title: "Hospitality",
      description: "Wi-Fi for hotel guests, digital check-in and IoT locks.",
      href: "",
    },
    {
      icon: "Building",
      title: "Commercial",
      description: "Stable network for business apps and busy office floors.",
      href: "",
    },
    {
      icon: "GraduationCap",
      title: "Education",
      description: "Scalable networks for e-learning platforms and devices.",
      href: "",
    },
    {
      icon: "Hospital",
      title: "Healthcare",
      description: "Secure Wi-Fi protects patient records and communication.",
      href: "",
    },
    {
      icon: "Landmark",
      title: "Government",
      description: "Secure Wi-Fi for staff, visitors and IoT devices.",
      href: "",
    },
    {
      icon: "MapPinHouse",
      title: "Residential",
      description: "Wi-Fi for multiple residents, IoT and shared amenities.",
      href: "",
    },
    {
      icon: "ShoppingCart",
      title: "Retail",
      description: "Unified network for POS systems, kiosks and displays.",
      href: "",
    },
  ],

  industryCTA: {
    title: "Your Industry",
    description: `${portfolioFormatted.clients}+ clients across all sectors. Let's discuss your needs.`,
    href: "/contact-it-services-dubai",
  },
};
 export const overviewData = {
  tag: "Overview",
  heading: "Wi-Fi Built for \n Business-Grade Connectivity",
  highlightLast: 2 ,
  subhead:
    "Our business Wi-Fi solutions combine local engineers, precise planning and end-to-end support. GS IT designs each network to be secure, scalable and suited to daily business use.",
 items: [
  {
    type: "image",
    image: "/assets/images/wi-fi-solutions/overview1.jpeg",
    alt: "Man smiling at his phone beside a window, with Wi-Fi signal icons over a city view",
    imageClass: "object-left", // he stands at the left edge: keeps him whole at every screen size
    title: "",
  },
  {
    type: "card",
    icon: "Grid2x2",
    title: "Precise Signal Mapping Before Setup",
    description: "Technicians map signal coverage across your building to plan the number and position of access points.",
  },
  {
    type: "card",
    icon: "UserCog",
    title: "One Partner from Survey to Support",
    description: "GS IT coordinates surveys, cabling, mounting, setup and support through one point of contact.",
  },
  {
    type: "card",
    icon: "ThermometerSnowflake",
    title: "Engineered for UAE Conditions",
    description: "Designs account for local concrete, high heat and dust, with equipment that meets TDRA requirements.",
  },
  {
    type: "card",
    icon: "Network",
    title: "Scales Without a Complete Rebuild",
    description: "Centralized policies let new floors or branch offices join your current network as your business grows.",
  },
  {
    type: "image",
    image: "/assets/images/wi-fi-solutions/overview2.jpeg",
    alt: "Man in a light blue shirt on a phone call, holding a tablet beside a large office window",
    imageClass: "object-right", // he stands at the right edge: keeps him whole at every screen size
    title: "",
  },
],
};
 export const serverChoicesData = {
  tag: "IMPACT WE DELIVER ",
  heading: "Advantages of \n Business Wi-Fi Solutions ",
  highlightLast: 3 ,
  subhead:
    "The right Wi-Fi partner delivers more than connectivity. Here is what businesses across Dubai consistently gain after a structured Wi-Fi setup from GS IT. ",
 items: [
  {
    type: "card",
    icon: "Grid2x2X",
    title: "Strengthen Weak Zones",
    description: "Expert RF modeling and professional AP placement help reduce dead spots across your facility.",
  },
  {
    type: "card",
    icon: "Rocket",
    title: "Boost Device Speeds",
    description: "Planned network designs and capacity assessments reduce congestion and support bandwidth-heavy apps.",
  },
  {
    type: "card",
    icon: "Globe",
    title: "Reduce Network Drops",
    description: "Cleaner channels combined with stable roaming and optimal AP power minimize daily device disruptions.",
  },
  {
    type: "card",
    icon: "GlobeLock",
    title: "Better Network Security",
    description: "Multi-layered protection helps reduce the risk of unauthorized access to business data and systems.",
  },
  {
    type: "card",
    icon: "UserCheck",
    title: "Lower IT Workload",
    description: "Managed Wi-Fi services relieve your in-house engineering team by handling manual troubleshooting tasks.",
  },
  {
    type: "card",
    icon: "Split",
    title: "Cross-Building Roaming",
    description: "Unified infrastructure helps users stay connected as they move between floors and buildings.",
  },
],
};
export const usecaseData = {
  tag: "Our Solutions ",
  heading: "Wi-Fi Solutions \n Customized to Your Needs ",
  highlightLast: 4,
  subhead:
    "From lightweight SMB setups to enterprise-grade wireless networks, our Wi-Fi packages in Dubai are designed to match any environment and scale with your business.",

 cardsitem: [
  {
    id: "retail-store-security",
    titleLine1: "Managed Wi-Fi Solutions",
    titleLine2: "",
    description: "Predictable monthly fee covers remote Wi-Fi monitoring and updates under a single SLA.",
    image: "/assets/images/wi-fi-solutions/solution1.jpeg",
    highlighted: false,
    url: "/managed-wifi-solutions-dubai",
  },
  {
    id: "educational-institutions",
    titleLine1: "Enterprise & Campus Wi-Fi Solutions",
    titleLine2: "",
    description: "Unified infrastructure manages high-density traffic across large multi-floor campuses.",
    image: "/assets/images/wi-fi-solutions/solution2.jpeg",
    highlighted: false,
    url: "/enterprise-wifi-solutions",
  },
  {
    id: "residential-buildings",
    titleLine1: "Villa & Large Home Wi-Fi Solutions",
    titleLine2: "",
    description: "Professional AP installation for multi-floor villas, large homes, and outdoor spaces.",
    image: "/assets/images/wi-fi-solutions/solution3.jpeg",
    highlighted: false,
    url: "/villa-wifi-solutions",
  },
  {
    id: "corporate-office-spaces",
    titleLine1: "Hotel & Hospitality Wi-Fi Solutions",
    titleLine2: "",
    description: "High-density coverage for guest rooms, lobbies, and events with branded portal access.",
    image: "/assets/images/wi-fi-solutions/hospitality-wifi.jpeg",
    highlighted: false,
    url: "/hospitality-wifi-solutions",
  },
],
};
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on Business Wi-Fi Solutions",
  highlightLast: 6,
  faqData: [
  {
    question: "Why do organizations in Dubai need advanced Wi-Fi solutions?",
    answer: "Business networks in Dubai often serve many users across concrete buildings and shared towers, where basic routers struggle. Advanced wireless internet in Dubai supports stable coverage, stronger security and consistent performance. GS IT provides Wi-Fi solutions with scalable designs, centralized management and local maintenance, customized to your environment.",
  },
  {
    question: "What is the typical Wi-Fi cost in Dubai for a business network?",
    links: [{ text: "cabling needs", href: "/wifi-cabling" }],
    answer: "The Wi-Fi price in Dubai for a business setup depends on network size, density, cabling needs, and security requirements. GS IT offers flexible, cost-effective Wi-Fi solutions with transparent, itemized pricing after a site survey, so you know the budget before any work begins.",
  },
  {
    question: "How quickly can you install a new Wi-Fi network in the UAE?",
    answer: "The timeline for a Wi-Fi installation depends on the size of the site, cabling and access. A medium-sized building usually takes two to four weeks from survey to handover, while larger facilities need extended RF planning for indoor and outdoor coverage.",
  },
  {
    question: "Is your support available 24/7 across Dubai and the UAE?",
    links: [{ text: "Managed Wi-Fi", href: "/managed-wifi-solutions-dubai" }, { text: "AMC", href: "/it-amc-dubai" }],
    answer: "Yes. Managed Wi-Fi clients receive 24/7 remote monitoring and support, while AMC clients can receive up to 24/7 support, depending on the plan. For AMC clients, remote response begins within 0–10 minutes on all priorities, including wireless internet issues across the UAE.",
  },
  {
    question: "What makes GS IT a reliable Wi-Fi company in Dubai?",
    answer: `GS IT is a Wi-Fi company in Dubai with ${portfolioData.years}+ years of experience and certified technicians. We provide professional Wi-Fi solutions with structured design, centralized management and local on-site maintenance.`,
  },
  {
    question: "How is office Wi-Fi different from standard home setup?",
    links: [{ text: "home setups", href: "/villa-wifi-solutions" }],
    answer: "Office Wi-Fi solutions handle more users, heavier applications, and stricter security needs than home setups. They rely on multiple APs, strategic design and centralized control to support stable connections. This is why businesses need professional wireless internet solutions rather than consumer-grade equipment.",
  },
  {
    question: "How does managed Wi-Fi work?",
    links: [{ text: "managed Wi-Fi services", href: "/managed-wifi-solutions-dubai" }],
    answer: "Under managed Wi-Fi services, GS IT handles configuration, monitoring, updates, and troubleshooting. This reduces IT workload and keeps the network optimized as user numbers change. It is ideal for businesses looking for reliable Wi-Fi solutions in Dubai without the stress of daily maintenance.",
  },
  {
    question: "Do you provide Wi-Fi solutions for multi-floor offices in Dubai?",
    links: [{ text: "commercial Wi-Fi network solutions", href: "/enterprise-wifi-solutions" }],
    answer: "Yes. We provide commercial Wi-Fi network solutions built for multi-floor offices with high device usage. Smart AP placement and advanced RF tuning support dead zone elimination and network continuity. These deployments help businesses achieve a unified wireless network infrastructure that operates consistently across floors, meeting productivity and mobility needs.",
  },
  {
    question: "Is cloud-managed Wi-Fi an option for my business?",
    links: [{ text: "multi-site businesses", href: "/sd-wan-branch-connectivity-dubai" }],
    answer: "Yes. Cloud-managed Wi-Fi enables centralized monitoring, remote configuration, and automated updates. It simplifies management while improving performance in Wi-Fi solutions for multi-site businesses. Your team can manage the network from any location and track device status, updates and replacements in one place.",
  },
  {
    question: "Can your solutions scale as our business expands?",
    answer: "Yes. Our wireless internet deployments in the UAE are designed with scalable architecture that grows with your business. Whether you are adding floors, employees or new devices, the network can expand with limited disruption and without a full rebuild.",
  },
  {
    question: "Can you design Wi-Fi for large facilities with high user density?",
    links: [{ text: "educational campuses", href: "/enterprise-wifi-solutions" }],
    answer: "Yes. We design smart Wi-Fi systems for large facilities like logistics centers, commercial buildings, educational campuses, and event spaces. Careful AP placement, RF planning and load distribution help prevent overloads and support consistent performance under high-demand conditions.",
  },
  {
    question: "Can GS IT fix weak signals and dead zones in an existing building?",
    answer: "Yes. GS IT analyzes floor plans, building materials and sources of interference to find the cause of weak signals and dead zones. Targeted adjustments, such as repositioning or adding access points, then improve coverage.",
  },
],
};

export const BridgingData = {
  tag: "After Handover",
  heading: "What You Receive & \n What We Manage",
  highlightLast: 3,
  subhead: "GS IT hands over a documented Wi-Fi network. Monitoring, support and changes are available through an AMC or managed Wi-Fi plan.",
 headers: {
  scenario: "What You Receive",
  with: "What We Manage (AMC/Managed Services)",
},
table: [
  {
    scenariotitle: "The Hardware",
    scenario: "Installed and tested equipment, with manufacturer warranty details included.",
    withtittle: "Up to 24/7 Remote Support",
    with: "Technical assistance based on your plan, with response and resolution targets set in your SLA.",
  },
  {
    scenariotitle: "Admin Access",
    scenario: "Dashboard access and permissions set according to your platform and agreed scope.",
    withtittle: "Proactive Monitoring",
    with: "Real-time system monitoring to detect and address issues, often before users notice or report them.",
  },
  {
    scenariotitle: "Documentation",
    scenario: "Complete records of AP placement, cabling, configurations, and test results.",
    withtittle: "Firmware & Changes",
    with: "Off-hours updates, maintenance, and network adjustments (moves, adds, changes).",
  },
  {
    scenariotitle: "Freedom to Switch Providers",
    scenario: "Switch providers without needing to rebuild your network infrastructure.",
    withtittle: "On-Site Attendance",
    with: "Across Dubai and the wider UAE, with capacity reviews as you grow.",
  },
],
cta:{
  title: "Prefer to leave network maintenance to the experts?",
  description:"Maintain a fast and secure Wi-Fi network with proactive monitoring and SLA-backed support from GS IT.",
  button:'Get in touch',
  href: "/contact-it-services-dubai",
  background:"bg-[#F5F9FC]",
}
};
 export const  longtermValueData = {
  tag: "Core Features ",
  heading: "Key Capabilities \n for Business Wi-Fi",
  highlightLast: 3,
  image: "/assets/images/server-and-storage/main.jpeg",
  subhead: "The features included in your Wi-Fi solution in Dubai depend on your site, user numbers and chosen platform.",

 cards: [
  {
    id: "high-density-support",
    titleLine1: "High-Density",
    titleLine2: "Support",
    description: "Smart load balancing and radio management support high device numbers, based on the network design.",
  },
  {
    id: "smart-bandwidth-control",
    titleLine1: "Smart",
    titleLine2: "Bandwidth Control",
    description: "Dynamic QoS policies and traffic shaping give business-critical applications priority at busy times.",
  },
  {
    id: "wifi-6-7-ready",
    titleLine1: "Wi-Fi",
    titleLine2: "6/6E/7 Ready",
    description: "Advanced OFDMA and higher data rates support faster connections for current and future devices.",
  },
  {
    id: "segmented-security",
    titleLine1: "Segmented",
    titleLine2: "Security",
    description: "Guest isolation and strict access controls help keep corporate data separate from guest and IoT traffic.",
  },
  {
    id: "cloud-dashboard",
    titleLine1: "Cloud",
    titleLine2: "Dashboard",
    description: "A single centralized interface shows network analytics, device status and usage across your sites.",
  },
  {
    id: "zero-touch-deployment",
    titleLine1: "Zero-Touch",
    titleLine2: "Deployment",
    description: "Pre-configured access points initialize automatically, reducing on-site installation time.",
  },
],
};
export const whyChooseUsData = {
  tag: "Why Choose Us",
  heading: "Certified Technicians, \n Custom UAE Deployments",
  highlightLast: 3,
  subhead: `Companies choose GS IT for regional expertise and structured, standards-driven Wi-Fi deployment across the UAE.`,
  points: [
    {
      title: "UAE Market Expertise",
      description: "Our Wi-Fi solutions in Dubai are designed around local building types and compliance rules.",
    },
    {
      title: "End-to-End Support",
      description: "GS IT manages your complete Wi-Fi services workflow, including site surveys, installation and final reporting.",
    },
    {
      title: "Certified Wi-Fi Technicians",
      description: "Holding top vendor credentials, our Wi-Fi technicians in Dubai manage specialized network setups.",
    },
    {
      title: "Business & IT Aligned",
      description: "We analyze user density and workflow demands with your IT staff before building the network.",
    },
    {
      title: "All-in-One Wi-Fi Partner",
      description: "One Wi-Fi company coordinates routing, switching, security and cabling through dedicated specialists.",
    },
    {
      title: "SLA-Backed Support",
      description: "Managed packages include response and resolution targets, written into your SLA to support uptime.",
    },
  ],
}
export const postdevelopmentData = {
  tag: "How We Deploy ",
  heading: "The Professional \n Wi-Fi Implementation Process in Dubai",
  highlightLast: 5,
  subhead:
    "GS IT follows a structured process for Wi-Fi installation in Dubai, shaped by local building conditions and the performance requirements of your industry.",
data: [
  {
    number: "01",
    title: "Survey",
    description: "On-site floor plan surveys and user density analysis help locate your coverage gaps.",
  },
  {
    number: "02",
    title: "Design",
    description: "We document precise AP counts, security rules, and hardware models for the BOQ.",
  },
  {
    number: "03",
    title: "Deploy",
    description: "Certified team runs structured cabling, installs mounts, and connects core switches.",
  },
  {
    number: "04",
    title: "Validate",
    description: "RF tuning, heat map verification and load tests confirm performance in agreed zones.",
  },
  {
    number: "05",
    title: "Handover",
    description: "We deliver complete network documentation, floor maps, and admin access rights.",
  },
  {
    number: "06",
    title: "Support",
    description: "An AMC or managed Wi-Fi plan adds on-site support and up to 24/7 remote monitoring.",
    url: "/managed-wifi-solutions-dubai"
  },
],
};
export const wstartData = {
  tag: "Where We Start ",
  heading: "Every Wi-Fi Design \n Begins with RF Analysis",
  highlightLast: 4,
  subhead:
    "Wi-Fi uses radio waves that concrete walls, floor slabs and metal racking may block. GS IT studies how your building affects coverage through a predictive or on-site survey and designs the Wi-Fi network around the results.",
  secondtitle:"What Our \n Engineers Measure",
data: [
  {
    number: "01",
    title: "Floor Plan & Usage Study",
    description: "Before the visit, we review your floor plans, walls, ceiling heights, user counts, devices and applications.",
  },
  {
    number: "02",
    title: "An Engineer-Led Site Survey",
    description: "Engineers take live readings room by room with professional equipment, measured at desk height.",
  },
  {
    number: "03",
    title: "RF Layout Preparation",
    description: "The survey readings help determine accurate access point counts, channels, and AP placement locations.",
  },
],
servicesData: [

  {
    icon: "Wifi",
    title: "Signal & Obstacles",
    description: "Signal strength, and the loss caused by walls, glass and other barriers.",
    href: "#",
    featured: true,
  }, {
    icon: "AudioLines",
    title: "Noise & Interference",
    description: "Radio noise and channel overlap from nearby networks or local equipment.",
    href: "#",
    featured: true,
  },
  {
    icon: "Signal",
    title: "Capacity & Infrastructure",
    description: "Bandwidth for peak user density alongside available cabling and PoE limits.",
    href: "#",
    featured: true,
  },
  {
    icon: "ArrowRightLeft",
    title: "Mobility & Roaming",
    description: "Maps signal overlap and handover points to keep moving devices connected.",
    href: "#",
    featured: true,
  },
],
cta:{
  title: "Get your site surveyed with certified Wi-Fi engineers",
  description:"At GS IT, we measure exact RF conditions and deliver customized AP layouts before you buy hardware.",
  button:'Book your site survey',
  href: "/contact-it-services-dubai",
  background:"bg-[#F5F9FC]",

}
};

