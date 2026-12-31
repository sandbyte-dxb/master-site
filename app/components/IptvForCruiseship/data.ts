 import { portfolioData } from "../common/data";

import type { ITArchitectureData } from "../common/Boxgrid/GridwithImageCard";

export const bannerData = {
  tag: "IPTV FOR CRUISES · DUBAI & UAE · SINCE 2013",
  heading: "Maritime IPTV Solutions for \n Cruise Ship Fleets in the UAE",
  highlightLast: 6,
  description: "GS IT designs and installs maritime IPTV systems for cruise operators sailing Gulf itineraries. Cabin screens and public displays run from a single onboard headend.",
  backgroundImage: "/assets/images/iptv-cruiseship/banner.jpeg",
  mobbanner: "/assets/images/iptv-cruiseship/mob-banner.jpeg",
  // One alt for every screen size; also the share image alt (seo.ts, via bannerShareImage)
  backgroundImageAlt: "Guest relaxing on a sofa in a cruise ship lounge with a wall-mounted TV and sea view",
  points:[
   { value: `${portfolioData.years}+ years`, desc:"Of IT & AV delivery across the UAE"},
   { value: `Multicast`, desc:"One live stream shared by many screens"},
   { value: `Hybrid`, desc:"Satellite & shore links in one system"},
   { value: `Turnkey`, desc:"Survey, installation & handover"}
  ],
  buttons: [
    {
      text: "Our solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      // Scrolls to the "Connecting Vessels for Live Content & Media Access" section (id set in Index.tsx); no address on hover
      href: "#solutions",
      hideUrl: true,
    } ,

    {
      text: "Talk to experts ",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      // Opens the enquiry popup on this page (no address shown on hover)
      href: "#popup-quote",
      hideUrl: true,
    }
  ],
};   
 
 export const makingswichData = {
  tag: "FEATURES & BENEFITS ",
  heading: "What to Expect from \n Our Maritime IPTV Solutions",
  highlightLast: 4,  
  subhead: "Cruise IPTV systems give guests easier access to entertainment and help crew share information across the ship.",
headers: {
  scenario: "Ship IPTV Features",
  with: "Outcome",
},
table: [
  {
    scenariotitle:"Live Channel Bouquet",
    scenario: "Satellite TV channels available along the ship's route play in cabins and public lounges.",
    withtittle:"Higher Guest Satisfaction",
    with: "In-cabin entertainment customized to passenger preferences makes each stay more comfortable and enjoyable.",
  },
  {
    scenariotitle:"Interactive Menus & Portals",
    scenario: "Cabin screens show interactive menus for spa services and excursion bookings.",
    withtittle:"Onboard Revenue Support",
    with: "On-screen promotions bring dining, tours and other paid experiences to guests' attention.",
  },
  {
    scenariotitle:"Program Guide",
    scenario: "Viewers browse upcoming lineups and live program details via responsive menus.",
    withtittle:"Lower Crew Workload",
    with: "Guests ask fewer questions and crew print less when information is on screen.",
  },
  {
    scenariotitle:"Signage Publishing",
    scenario: "Crew update wayfinding, daily schedules and event boards from one admin interface.",
    withtittle:"Operational Efficiency",
    with: "Schedules and event details stay consistent across decks through central updates.",
  },
  {
    scenariotitle:"Multi-Language Interface",
    scenario: "Portal text appears in passengers' languages, with audio tracks where the content includes them.",
    withtittle:"Improved Crew Welfare",
    with: "Home-language content in crew cabins offers familiar entertainment and a way to relax during long rotations.",
  },
  {
    scenariotitle:"Targeted Notifications",
    scenario: "Notices, excursion alerts and schedule updates reach only the cabin decks they concern.",
    withtittle:"Precision Communication",
    with: "Targeted messages reach the right passenger groups without interrupting guests elsewhere on the vessel.",
  },
],
};
  
  

export const ConnectivityData = {
  tag: "CONNECTIVITY",
  heading: "Hybrid Network \n Management at Sea",
  highlightLast: 3,
  subhead:
    "Our ship IPTV architecture combines satellite and shore links with onboard storage, which limits disruption when the connection changes.",
 columns: [
  { key: "layer", label: "Connectivity Layer" },
  { key: "function", label: "Primary Function on Board" },
  { key: "setup", label: "What We Set Up" },
],
rows: [
  {
    layer: "Satellite TV Reception",
    function: "Live satellite TV within the satellite's coverage area.",
    setup: "Antenna settings and channel lists are prepared ahead of the route.",
  },
  {
    layer: "Guest Internet Link",
    function: "Web browsing and guest internet access over satellite.",
    setup: "Automatic link failover rules and web traffic priority.",
  },
  {
    layer: "MEO Capacity",
    function: "Main or additional bandwidth, depending on the vessel's satellite service.",
    setup: "Managed session steering during satellite constellation handovers.",
  },
  {
    layer: "Shore 5G & LTE",
    function: "Port-side bandwidth for content downloads and guest internet access while the vessel is alongside.",
    setup: "Scheduled off-peak download windows and automated media syncing.",
  },
  {
    layer: "Onboard Local Cache",
    function: "Stored media access directly from ship servers without satellite data.",
    setup: "Local server storage limits matched to cruise itineraries.",
  },
  {
    layer: "Multicast Core",
    function: "Single live video streams shared across cabin screens at once.",
    setup: "Bandwidth limits are agreed with the vessel IT team.",
  },
],
}; 
 
 
export const howweworkData = {
  tag: "DELIVERY",
  heading: "Marine IPTV Delivery \n Planned Around Your Yard Schedule",
  highlightLast: 5,
  subhead:
    "Docking windows are fixed, so cruise ship IPTV work is planned against the yard schedule well ahead.",
  data: [
    {
      number: "01",
      title: "Requirement Review",
      description:
        "Cabin manifest, network topology and satellite service details are collected from the operator.",
    },
    {
      number: "02",
      title: "Onboard Technical Survey",
      description: "Rack space, cable routes and existing display positions are recorded during a ship visit.",
    },
    {
      number: "03",
      title: "System Design & Approval",
      description: "The operator's technical team approves the headend layout and channel plan before procurement.",},
    {
      number: "04",
      title: "Procurement & Staging",
      description: "Hardware is sourced and pre-configured ashore to shorten the working time spent at the berth.",},
    {
      number: "05",
      title: "Onboard Installation",
      description: "Our technicians complete cabling, mounting and rack assembly within the agreed docking or port time.", },
    {
      number: "06",
      title: "Commissioning & Handover",
      description: "Testing across sea and port conditions is followed by training for the crew administrators.", },
  ],
};

export const servicesData = {
  tag: "OUR SOLUTIONS",
  heading: "Connecting Vessels for \n Live Content & Media Access",
  highlightLast: 5,
  subhead: "We deliver complete ship IPTV installations, combining middleware setup, satellite tuning and hardware integration.",
servicesData: [
  {
    icon: "ShieldUser",
    title: "Onboard Headend & Middleware Deployment",
    description: "Server-side platforms give administrators central control of channel lists and rights.",
    href: "#",
    featured: true,
  },
  {
    icon: "Satellite",
    title: "Bandwidth & Satellite Optimization",
    description: "Caching and compression reduce video traffic on the satellite link during peak hours.",
    href: "#",
    featured: true,
  },
  {
    icon: "MonitorCloud",
    title: "Interactive Guest Portal & PMS Integration",
    description: "Connecting to your property management system (PMS) lets cabin screens show custom itineraries and folio balances.",
    href: "#",
    featured: true,
  },
  {
    icon: "/assets/images/icons/squaretext-2.svg",
    title: "Channel & Content Library Curation",
    description: "We assemble live feeds and film titles to match the operator's content rights.",
    href: "#",
    featured: true,
  },
  {
    icon: "/assets/images/icons/shipcargo.svg",
    title: "Marine-Grade Hardware Supply & Integration",
    description: "Onboard vibration and humidity guide our choice of encoders, decoders and displays.",
    href: "#",
    featured: true,
  },
  {
    icon: "Server",
    title: "On-Site Rack Build & Installation",
    description: "Racks, servers and encoders are properly assembled during the scheduled dock visits.",
    href: "#",
    featured: true,
  },
],
};
 
 
   
export const whyChooseUsData = {
  tag: "WHY CHOOSE US",
  heading: "Why Operators Rely on \n Our Marine IPTV Solutions",
  highlightLast: 4,
  subhead: `Working with an accountable regional integration team like GS IT helps keep your onboard entertainment project on budget and on schedule.`,
  points: [
    {
      title: "Yard & Port Access in the UAE",
      description: "On-site technical teams reach major UAE ports without extended travel delays.",
    },  
    {
      title: "Cross-Discipline In-House Teams",
      description: "Network, AV and cabling specialists coordinate your project, reducing supplier handoffs.",
    }, 
    {
      title: "UAE Regulatory Familiarity",
      description: `${portfolioData.years}+ years of UAE projects have built our knowledge of local media and telecom rules.`,
    }, 
    {
      title: "Vendor-Neutral Specification",
      description: "Hardware and platform choice follows the vessel's requirements, with no supplier tie-in.",
    }, 
    {
      title: "Documented Handover",
      description: "As-built drawings and configuration records go to the operator at project completion.",
    }, 
    {
      title: "Ongoing AMC Support",
      description: "Remote diagnostics and regular updates under an annual maintenance contract (AMC) keep IPTV operations running smoothly.",
    },  
  ],
}  
export const recomData = {
    backgroundImage: "/assets/images/iptv-cruiseship/ctabanner.jpeg", 
  mobbanner: "/assets/images/iptv-cruiseship/mobctabanner-v2.jpg", 
  tag: "Get Started",
  heading: "Planning a Cabin Entertainment Refit \n for Your Next Docking Window?",
    highlightLast: 11,
  description: "Share your vessel particulars and cabin count with our onboard systems team. Our specialists will suggest a practical plan for your refit.",
 cta: "Talk to experts",
  // Opens the enquiry popup on this page (no address shown on hover)
  ctaHref: "#popup-quote",
  ctaHideUrl: true,
 };
 export const overviewData: ITArchitectureData = {
  tag: "Overview",
  heading: "Marine IPTV Network \n Infrastructure in the UAE",
  highlightLast: 4 ,
  subhead:
    "A unified maritime IPTV platform connects to the core network already on your vessel. Marine IPTV delivers live TV, video on demand, an interactive guest portal and digital signage to cabin screens and public areas from servers on board. Stored content and the guest portal stay available when the satellite link is slow or down.",
 items: [
  {
    type: "card",
    icon: "Palette",
    title: "Single Point of Accountability",
    description: "One point of contact covers the headend and cabin devices, which helps close scope gaps before commissioning.",
  },
  {
    type: "card",
    icon: "/assets/images/icons/usershield.svg",
    title: "Fleet Consistency Across Hulls",
    description: "The same portal layout and channel logic can be replicated on sister ships without rebuilding the design.",
  },
  {
    type: "image",
    image: "/assets/images/iptv-cruiseship/overview1.jpeg",
    alt: "Guest holding a remote control in front of a cabin TV showing an on-screen IPTV menu",
    title: "",
    smallScreenOrder: "first", // phones and tablets: this photo opens the grid
  },
  {
    type: "image",
    image: "/assets/images/iptv-cruiseship/overview2.jpeg",
    alt: "Cruise ship lounge with a large wall TV showing a ship at sea",
    title: "",
    smallScreenOrder: "last", // phones and tablets: this photo closes the grid
  },
  {
    type: "card",
    icon: "HardDrive",
    title: "Content Suited to Gulf Sailings",
    description: "Channel lineups reflect the languages and viewing habits typical of passengers on Arabian Gulf itineraries.",
  },
  {
    type: "card",
    icon: "Columns3Cog",
    title: "Rollout That Fits Yard Schedules",
    description: "Installation phases are sequenced against docking windows, so cabins can return to service on the planned date.",
  },
],
};
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions About Marine IPTV Solutions",
  highlightLast: 3, // "Marine IPTV Solutions"
  faqData: [
  {
    question: "Can a new IPTV system be installed without taking the ship out of service?",
    answer: "In many cases, yes, if the installation is phased. We complete headend configuration and portal design ashore, which leaves cabling, device mounting and rack assembly for the time on board. For tight sailing schedules, this can be planned deck by deck across docking periods or port calls.",
  },
  {
    question: "What happens to the system when the vessel loses satellite signal?",
    answer: "Films and series continue to play from onboard servers, and guests can still use the portal. Live channels stop during a satellite outage and resume once coverage returns. IPTV for marine applications relies on this local storage to keep entertainment running at sea.",
  },
  {
    question: "Can we keep our existing cabin televisions?",
    answer: "Yes, in many cases. Most screens with a working HDMI port can receive feeds via a compact set-top box, subject to content protection support. During our initial technical survey, we test display age and input compatibility, recommending replacement only if a screen cannot render the portal interface properly.",
  },
  {
    question: "How is guest streaming prevented from slowing operational systems?",
    answer: "Strict network segmentation keeps guest streaming apart from operational systems. Guest viewing runs on its own VLAN with a set bandwidth limit, while bridge navigation stays on a separate protected network. We agree these rules with your IT team during design.",
    links: [{ text: "Strict network segmentation", href: "/network-solutions" }],
  },
  {
    question: "Does the same platform serve passenger cabins and crew accommodation?",
    answer: "Yes. Operating a single ship IPTV infrastructure allows you to run distinct content profiles and permissions for different user groups. Crew quarters receive expanded language feeds and training assets, whereas passenger cabins access the branded portal, itinerary details and billing screens.",
  },
  {
    question: "How is content handled when the vessel is in UAE waters?",
    answer: "Channel lineups follow the licensing permissions and approvals that apply to your vessel. Platform rules automatically toggle specific feeds based on GPS coordinates, and media libraries are checked against the UAE's media content standards, set by the National Media Authority, before loading. The vessel operator usually holds the content rights, and we can arrange licensing through authorized distributors if required.",
  },
  {
    question: "What do you need from us before design work can begin?",
    answer: "We start with your general arrangement drawings and a current cabin manifest. Providing details on existing network cabling, satellite bandwidth and yard schedules accelerates the design phase of IPTV for cruises.",
    links: [{ text: "Providing details on existing network cabling", href: "/structured-cabling-company" }],
  },
  {
    question: "Can onboard spending and booking options appear on the cabin screen?",
    answer: "Yes, through PMS integration. Guests can check folio balances and view loyalty status on the cabin screen. The same interactive menu can support direct booking for shore excursions and spa appointments where those booking systems are compatible.",
  },
  {
    question: "Do you work across a fleet or only on single vessels?",
    answer: "We work with single vessels and full fleets. Once a core platform layout is proven on an initial hull, we replicate that setup across sister vessels to speed up engineering. Most cruise IPTV deployments follow a staggered schedule across consecutive yard visits.",
  },
  {
    question: "What ongoing support is available after handover?",
    answer: "We offer long-term support through AMC agreements. These packages deliver proactive remote diagnostics, software patches and agreed response times for maritime IPTV solutions while underway. Requests outside an AV AMC are handled on an ad hoc basis.",
    links: [{ text: "through AMC agreements", href: "/av-annual-maintenance-contract" }],
  },
],
};

 