import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import { enquiryHref, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { ITArchitectureData } from "@/app/components/common/Boxgrid/GridwithImageCard";
import type { PartnerGroupsData } from "@/app/components/common/AvSections/PartnerGroups";
import type { CapabilityOutcomesData } from "@/app/components/common/AvSections/CapabilityOutcomes";
import type { WhyDataType } from "@/app/components/common/AvSections/WhyChooseUs";
import type { DeploymentDataType } from "@/app/components/common/AvSections/DeploymentStages";
import type { CenterTypesData } from "./sections/CenterTypes";
import type { TechComponentsData } from "./sections/TechComponents";
import type { ProblemsDataType } from "@/app/components/common/AvSections/ProblemSolution";
import type { AmcData } from "@/app/components/common/AvSections/AmcSection";
import type { RelatedServicesData } from "@/app/components/common/AvSections/RelatedServicesSection";

// Visible content of /command-and-control-center-solutions, from the approved page design (index.html).
// Head tags and JSON-LD are in ./seo.ts. {years}, {clients_formatted} and the other tokens are filled by fillPortfolio.

// Center types, in the order of the type tabs; also the options of the form's "Center type" field
const CENTER_TYPES = [
  "Emergency Operations",
  "Traffic & Transport",
  "Security Operations",
  "Network Operations",
  "Utilities & Energy",
  "Smart Facilities",
];

// Outline icons from the page design (inner markup of a 24×24 SVG, drawn by LucideIcon)
const ICON = {
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"/>',
  screenCheck: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4M9 10l2 2 4-4"/>',
  gauge: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-5"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  ledWall: '<rect x="2" y="4" width="20" height="13" rx="1"/><path d="M2 8.3h20M2 12.6h20M8.6 4v13M15.3 4v13M9 21h6"/>',
  lcdWall: '<rect x="2" y="4" width="9" height="7" rx="1"/><rect x="13" y="4" width="9" height="7" rx="1"/><rect x="2" y="13" width="9" height="7" rx="1"/><rect x="13" y="13" width="9" height="7" rx="1"/>',
  touchScreen: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/><path d="M11 13V9.5a1 1 0 0 1 2 0V12l2 .5"/>',
  screen: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  network: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-3h14v3"/>',
  kvm: '<rect x="2" y="13" width="14" height="6" rx="1.5"/><path d="M5 16h.01M8 16h.01M11 16h2"/><rect x="18" y="12" width="4" height="7" rx="2"/><path d="M6 9l3-3 3 3M9 6v5"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 10h18M12 10v10"/>',
  console: '<path d="M2 10h20v3H2z"/><path d="M4 13v7M20 13v7M7 10V5h10v5"/>',
  monitors: '<rect x="2" y="5" width="9" height="7" rx="1"/><rect x="13" y="5" width="9" height="7" rx="1"/><path d="M6.5 12v3M17.5 12v3M4 19h16M12 15v4"/>',
  panel: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h6"/><circle cx="17" cy="12" r="1.5"/>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/>',
  cabling: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="10" cy="18" r="1.5"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  rack: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M8 7h8M8 11h8M8 15h8"/>',
  mount: '<rect x="5" y="3" width="14" height="10" rx="1"/><path d="M9 13v4M15 13v4M5 21h14M12 17v4"/>',
  checkbox: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
  alarm: '<path d="M6 18v-6a6 6 0 0 1 12 0v6"/><path d="M4 18h16v3H4zM12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4"/>',
  ruler: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
  pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};

const IMG = "/assets/images/command-and-control-center-solutions";

const bannerData: BannerData = {
  tag: "Command & Control Centers · Dubai & UAE",
  heading: "Command & Control Center \n Solutions in Dubai",
  highlightLast: 3,
  description:
    "Give your operators a clear view of each incident with video walls, consoles and control systems designed, installed and supported by GS IT.",
  backgroundImage: `${IMG}/banner.jpg`,
  // One alt for every screen size (mob-banner.jpg is a crop of banner.jpg); also the share image alt.
  // The design shows the banner as a CSS background with no alt, so this is written from the photo.
  backgroundImageAlt: "Command and control room with a curved video wall of live camera feeds facing operator consoles",
  mobbanner: `${IMG}/mob-banner.jpg`,
  buttons: [
    {
      text: "Explore center types",
      icon: "ArrowRight",
      hoverScroll: true,
      bgButton: "bg-primary",
      dark: true,
      href: "#types",
      hideUrl: true,
    },
    {
      text: "Book an assessment",
      icon: "ArrowRight",
      bgButton: "bg-white",
      dark: false,
      href: enquiryHref("new"),
      hideUrl: true,
    },
  ],
  points: [
    { value: "{years}+ years", desc: "Delivering AV & IT in the UAE" },
    { value: "{clients_formatted}+", desc: "UAE businesses supported" },
    { value: "{av_engineers}+", desc: "Certified AV engineers" },
    { value: "500+", desc: "AV projects delivered" },
  ],
};

const overviewData: ITArchitectureData = {
  tag: "Overview",
  heading: "Shared Situational Awareness \n for Operators & Leaders",
  highlightLast: 3,
  subhead:
    "A command and control center gives operators live video, maps, alarms and system data on a shared video wall, which helps them coordinate a response from their desks. GS IT plans the center around your operators' daily tasks, with simple controls for each shift and space for future growth.",
  // Photo, four cards, photo (common GridwithImageCard)
  items: [
    {
      type: "image",
      image: `${IMG}/operator-consoles.jpg`,
      alt: "Operators at their consoles in front of a wall of live camera feeds and a weather map",
      title: "Operator consoles",
    },
    { type: "card", icon: ICON.people, title: "Workflow-Led Room Layout", description: "Feeds are arranged on the wall to match how operators review and manage incidents." },
    { type: "card", icon: ICON.screenCheck, title: "Designed for 24/7", description: "Front service access lets engineers fix faults without shutting the room down." },
    { type: "card", icon: ICON.gauge, title: "Simple Operator Controls", description: "Touch panels use a clear layout that operators on a new shift can learn with little training." },
    { type: "card", icon: ICON.expand, title: "Capacity to Expand Later", description: "Extra operator desks and video feeds can be added to the system as your coverage grows." },
    {
      type: "image",
      image: `${IMG}/utility-control-desk.jpg`,
      alt: "Utility operator with a radio watching a live grid diagram in a control room",
      title: "Utility control desk",
    },
  ],
};

const typesData: CenterTypesData = {
  tag: "Center Types",
  heading: "Designed for \n the Operations You Run",
  highlightLast: 4,
  subhead: "GS IT designs command centers around what your team monitors and how it responds, for government authorities, transport operators, hospitals and corporate security teams. Explore the common types we support.",
  diagram: {
    title: "Typical wall & desk layout",
    legend: { cam: "Cameras", map: "Maps", data: "Data", vc: "Video calls", alarm: "Alarms" },
    swipe: "Swipe to see the full layout →",
    caption: "Illustrative only. Your wall size, sources and desk count come from the assessment.",
    ariaLabel: "Illustrative video wall layout and operator desks for the selected command center type",
    labels: { wall: "Video wall · front view", supervisor: "Supervisor", control: "Wall control" },
  },
  labels: { wall: "Video wall", ops: "Operator positions", ctl: "Control", int: "Key integrations" },
  button: "Discuss this center type",
  types: [
    {
      tab: CENTER_TYPES[0],
      who: "Emergency & public safety",
      title: "Emergency Operations Center",
      lead: "Coordinate agencies, field teams and live information during emergencies and major events.",
      wall: "Incident map, CCTV and status zones",
      ops: "Dispatch, liaison and supervisor desks",
      ctl: "Incident presets on the supervisor panel",
      int: "CCTV, alerting, dispatch and GIS",
      layout: {
        windows: [
          [0, 0, 2, 2, "map", "Incident map"],
          [2, 0, 2, 1, "cam", "CCTV"],
          [2, 1, 1, 1, "alarm", "Active alerts"],
          [3, 1, 1, 1, "vc", "Field teams"],
          [0, 2, 2, 1, "data", "Resource status"],
          [2, 2, 2, 1, "data", "Weather & news"],
        ],
        desks: ["Dispatch", "Cameras", "Liaison", "Comms"],
        control: 4,
        camera: true,
      },
    },
    {
      tab: CENTER_TYPES[1],
      who: "Roads, rail, ports & aviation",
      title: "Traffic & Transport Control",
      lead: "Watch the network in real time and act on congestion and incidents before they spread.",
      wall: "Network map with live camera tiles",
      ops: "Area operators with KVM access",
      ctl: "Camera call-up and layout recall per desk",
      int: "Traffic cameras, ITS and GIS",
      layout: {
        windows: [
          [0, 0, 3, 2, "map", "Network map"],
          [3, 0, 1, 1, "cam", "Cam 1"],
          [3, 1, 1, 1, "cam", "Cam 2"],
          [0, 2, 1, 1, "cam", "Cam 3"],
          [1, 2, 1, 1, "cam", "Cam 4"],
          [2, 2, 1, 1, "data", "Travel times"],
          [3, 2, 1, 1, "alarm", "Incidents"],
        ],
        desks: ["North", "Central", "South", "Incidents"],
        control: 3,
        camera: false,
      },
    },
    {
      tab: CENTER_TYPES[2],
      who: "Corporate & site security",
      title: "Security Operations Center",
      lead: "Bring cameras, alarms and access control into one view to verify and handle incidents quickly.",
      wall: "24/7-rated LCD wall for continuous viewing",
      ops: "Camera, alarm and access desks",
      ctl: "Alarm-led layouts with operator push",
      int: "CCTV / VMS, access control and alarms",
      layout: {
        windows: [
          [0, 0, 2, 2, "cam", "CCTV mosaic"],
          [2, 0, 2, 2, "cam", "CCTV mosaic"],
          [0, 2, 2, 1, "alarm", "Alarm queue"],
          [2, 2, 1, 1, "data", "Access events"],
          [3, 2, 1, 1, "map", "Site plan"],
        ],
        desks: ["Cameras", "Alarms", "Access", "Patrol"],
        control: 0,
        camera: false,
      },
    },
    {
      tab: CENTER_TYPES[3],
      who: "IT, telecom & service providers",
      title: "Network Operations Center",
      lead: "Make links, servers and services visible to the whole team, which helps engineers find and assign faults early.",
      wall: "Dashboards, alerts and topology views",
      ops: "Tiered engineer desks",
      ctl: "Desk-to-wall push with saved layouts",
      int: "Network monitoring and service dashboards",
      layout: {
        windows: [
          [0, 0, 2, 2, "map", "Network topology"],
          [2, 0, 2, 1, "data", "Service health"],
          [2, 1, 2, 1, "alarm", "Active alerts"],
          [0, 2, 1, 1, "data", "Bandwidth"],
          [1, 2, 1, 1, "data", "Servers"],
          [2, 2, 1, 1, "data", "Tickets"],
          [3, 2, 1, 1, "data", "Security events"],
        ],
        desks: ["Tier 1", "Tier 1", "Tier 2", "Security"],
        control: -1,
        camera: false,
      },
    },
    {
      tab: CENTER_TYPES[4],
      who: "Power, water, oil & gas",
      title: "Utilities & Energy Control",
      lead: "Give control engineers one view of plant and network status, with alarms shown prominently.",
      wall: "Network diagram across the full wall",
      ops: "Control engineer and field liaison desks",
      ctl: "Role-based control of wall layouts",
      int: "SCADA, BMS and alarm systems",
      layout: {
        windows: [
          [0, 0, 4, 2, "data", "Network diagram"],
          [0, 2, 1, 1, "alarm", "Alarms"],
          [1, 2, 1, 1, "cam", "Site CCTV"],
          [2, 2, 1, 1, "data", "Trends"],
          [3, 2, 1, 1, "vc", "Field crews"],
        ],
        desks: ["Control", "Control", "Field liaison", "Shift lead"],
        control: 3,
        camera: true,
      },
    },
    {
      tab: CENTER_TYPES[5],
      who: "Campuses, venues & multi-site estates",
      title: "Smart Facilities Command",
      lead: "Run buildings, events and site services from one room, across every location you manage.",
      wall: "Multi-zone wall for site-wide views",
      ops: "Facilities, security and event desks",
      ctl: "Separate operator and command presets",
      int: "BMS, CCTV, parking and event systems",
      layout: {
        windows: [
          [0, 0, 2, 2, "map", "Site map"],
          [2, 0, 1, 1, "data", "BMS"],
          [3, 0, 1, 1, "data", "Energy"],
          [2, 1, 2, 1, "cam", "CCTV"],
          [0, 2, 1, 1, "data", "Parking"],
          [1, 2, 1, 1, "alarm", "Fire panel"],
          [2, 2, 2, 1, "vc", "Partner sites"],
        ],
        desks: ["Facilities", "Security", "Events", "Services"],
        control: -1,
        camera: true,
      },
    },
  ],
};

const componentsData: TechComponentsData = {
  tag: "Technical Components",
  heading: "What Goes into \n Your Command Center",
  highlightLast: 3,
  subhead: "The right equipment keeps information clear, operators connected and the room running through each shift. GS IT selects and integrates these components to suit your operations.",
  tabs: [
    {
      title: "Visualization",
      image: { src: `${IMG}/tech-visualization.jpg`, alt: "Operators at a curved control room desk in front of a large video wall" },
      items: [
        { icon: ICON.ledWall, title: "Fine-Pitch LED Walls", text: "No bezels between panels, so maps can span the wall." },
        { icon: ICON.lcdWall, title: "LCD Video Walls", text: "Narrow-bezel tiles rated for round-the-clock use." },
        { icon: ICON.touchScreen, title: "Interactive Briefing Displays", text: "Touch screens for briefings and incident planning." },
        { icon: ICON.screen, title: "Supervisor Displays", text: "Side screens for supervisors and breakout teams." },
      ],
    },
    {
      title: "Processing & Distribution",
      image: { src: `${IMG}/tech-processing-and-distribution.jpg`, alt: "Barco AV unit with two HDMI inputs and one HDMI output", contain: true },
      items: [
        { icon: ICON.chip, title: "Video Wall Controllers", text: "Place any source in any window and save it." },
        { icon: ICON.network, title: "Networked AV", text: "IP encoders and decoders share sources across rooms." },
        { icon: ICON.kvm, title: "KVM over IP", text: "One keyboard and mouse reach connected systems." },
        { icon: ICON.layout, title: "Wall Management Software", text: "Drag-and-drop layouts with saved presets." },
      ],
    },
    {
      title: "Operator Workspace",
      image: { src: `${IMG}/tech-operator-workspace.jpg`, alt: "Operators at their consoles in front of multiple displays" },
      items: [
        { icon: ICON.console, title: "Control Room Consoles", text: "Technical furniture with built-in cable management." },
        { icon: ICON.monitors, title: "Operator Monitor Arrays", text: "Two to six screens per desk on articulated arms." },
        { icon: ICON.panel, title: "Touch Panel Control", text: "Wall layouts, audio and calls from one panel." },
        { icon: ICON.headset, title: "Conferencing & Intercom", text: "Calls to agencies and desk-to-desk talk." },
      ],
    },
    {
      title: "Infrastructure",
      image: { src: `${IMG}/tech-infrastructure.jpg`, alt: "Network racks with structured cabling" },
      items: [
        { icon: ICON.cabling, title: "Structured Cabling", text: "ANSI/TIA-standard cabling, Fluke tested." },
        { icon: ICON.shield, title: "Dedicated Wall Network", text: "Wall traffic separated through switching and routing." },
        { icon: ICON.rack, title: "Pre-Built Racks", text: "Wired, labeled and tested before they reach site." },
        { icon: ICON.mount, title: "Mounting & Service Access", text: "Wall structures with front access for maintenance." },
      ],
    },
  ],
};

// Logos: the design's own SVG files; for the brands the design has only as small JPEGs (under 125 px wide),
// the site's own partner logo files, which stay sharp at this size (same files as the crisis room page)
const partnersData: PartnerGroupsData = {
  tag: "Technology Partners",
  heading: "Brands We Install \n in Command Centers",
  highlightLast: 3,
  subhead: "We choose equipment rated for continuous use that works with what you already have. Our certified engineers install it.",
  groups: [
    {
      title: "Video Walls & Wall Control",
      brands: [
        { name: "Barco", logo: `${IMG}/partners/barco.svg` },
        { name: "Polywall", logo: `${IMG}/partners/polywall.svg` },
        { name: "VuWall", logo: `${IMG}/partners/vuwall.svg` },
        { name: "Samsung", logo: "/assets/images/partners/samsung.webp" },
        { name: "LG", logo: "/assets/images/partners/lg.webp" },
      ],
    },
    {
      title: "Conferencing & Cameras",
      brands: [
        { name: "Logitech", logo: `${IMG}/partners/logitech.svg` },
        { name: "HP Poly", logo: `${IMG}/partners/hp-poly.svg` },
        { name: "Cisco", logo: `${IMG}/partners/cisco.svg` },
        { name: "Yealink", logo: `${IMG}/partners/yealink.svg` },
        { name: "AVer", logo: "/assets/images/partners/aver.webp" },
      ],
    },
    {
      title: "Control & Signal Distribution",
      brands: [
        { name: "Crestron", logo: "/assets/images/partners/crestron.svg" },
        { name: "Extron", logo: "/assets/images/partners/extron.webp" },
        { name: "Q-SYS", logo: "/assets/images/partners/q-sys.webp" },
        { name: "AMX", logo: "/assets/images/partners/amx.webp" },
        { name: "Kramer", logo: "/assets/images/partners/kramer.webp" },
      ],
    },
    {
      title: "Audio & DSP",
      brands: [
        { name: "Shure", logo: `${IMG}/partners/shure.svg` },
        { name: "Sennheiser", logo: `${IMG}/partners/sennheiser.svg` },
        { name: "Biamp", logo: "/assets/images/partners/biamp.webp" },
        { name: "QSC", logo: `${IMG}/partners/qsc.svg` },
      ],
    },
  ],
  creds: [
    { icon: ICON.cabling, title: "ANSI/TIA Cabling Standards", text: "Every link Fluke tested and certified at handover." },
    { icon: ICON.people, title: "Certified AV Engineers", text: "AVIXA CTS and ANP, plus AMX, Crestron and Biamp certifications." },
    { icon: ICON.shield, title: "SIRA Requirements", text: "Delivered to SIRA requirements where the facility is regulated." },
    { icon: ICON.checkbox, title: "Partner Status", text: "Crestron Certified Integrated Partner, Yealink Gold Partner and authorized Biamp dealer." },
    { icon: ICON.screenCheck, title: "Tested as One System", text: "The video wall, operator desks, controls and calls are tested together before your operators take over." },
  ],
};

const capabilitiesData: CapabilityOutcomesData = {
  tag: "Capabilities & Outcomes",
  heading: "How the Room Helps \n Operators Act Sooner",
  highlightLast: 3,
  subhead: "Clear views, simple controls and shared information help operators respond with less delay.",
  cards: [
    { cap: "Central display", title: "One View of Connected Systems", text: "Your connected systems appear together on one LED or LCD wall.", outcome: "Operators stop switching screens to see the facts." },
    { cap: "Alarm-led layouts", title: "Faster Incident Detection", text: "Alarms bring the related camera and map forward, where your platforms allow it.", outcome: "The event that matters is seen first." },
    { cap: "Wall calibration", title: "One Consistent Picture", text: "Color and brightness are matched across every panel at commissioning.", outcome: "No patchy tiles to distract operators." },
    { cap: "Wall management", title: "Shared Situational Awareness", text: "Operators push their screens to the wall within permissions you set.", outcome: "The whole room works from one live picture." },
    { cap: "Video conferencing", title: "Coordinated Response", text: "Partner agencies and field teams join on the wall in one touch.", outcome: "Outside teams see what your operators see." },
    { cap: "Touch control", title: "Simpler Shift Handover", text: "Saved layouts for each task recall the room in one press.", outcome: "Any trained operator can run the room on any shift." },
  ],
  platforms: {
    label: "Works with",
    items: [
      "Major video meeting platforms",
      "CCTV & VMS platforms",
      "Access control & alarms",
      "GIS & mapping",
      "BMS & SCADA dashboards",
      "Network monitoring tools",
      "News & broadcast feeds",
      "Your existing network",
    ],
  },
};

const problemsData: ProblemsDataType = {
  tag: "Problem & Our Solution",
  heading: "What Slows a Control Room \n & How We Design It Out",
  highlightLast: 6,
  subhead: "Many control room problems start with decisions made early in a project. GS IT addresses them during design, when changes are easier to make.",
  problemLabel: "Common problems",
  solutionLabel: "How we solve them",
  rows: [
    {
      problem: { title: "Operators miss the alarm that matters", text: "With all feeds shown at the same size, an urgent alarm can be lost among routine camera views." },
      solution: {
        icon: ICON.alarm,
        title: "Layouts that follow the alarm",
        text: "Presets bring an incident's camera and map to the top of the wall, linked to your alarms where your platforms allow it.",
      },
    },
    {
      problem: { title: "Too many systems at one desk", text: "Operators switch between separate keyboards, mice and screens, which slows their response." },
      solution: { icon: ICON.kvm, title: "One keyboard for connected systems", text: "KVM over IP lets each operator control connected systems with one keyboard and mouse." },
    },
    {
      problem: { title: "Operators strain to see details", text: "Small windows and text on a busy wall are difficult to follow from the back row of desks." },
      solution: { icon: ICON.ruler, title: "Display planned for the back row", text: "We choose the wall size and pixel pitch for the farthest console and the most detailed content." },
    },
    {
      problem: { title: "One failure blinds the room", text: "A single controller or panel fault takes the wall down in the middle of a shift." },
      solution: { icon: ICON.shield, title: "Designed for continuous running", text: "24/7-rated panels and redundant processing wherever a single fault would matter." },
    },
    {
      problem: { title: "Wall traffic competes with office data", text: "Live video can slow down, and operational data can be exposed, on a network used by the whole office." },
      solution: {
        icon: ICON.network,
        title: "Dedicated wall network",
        text: "Wall traffic runs on its own network, separated through switching and routing with your IT team.",
      },
    },
    {
      problem: { title: "Nobody owns the fault", text: "When the wall fails, responsibility is unclear between the AV vendor, the IT team and the camera supplier." },
      solution: {
        icon: ICON.people,
        title: "One point of contact for the room",
        text: "GS IT takes responsibility for the AV, cabling, network and CCTV that support the wall.",
      },
    },
  ],
  cta: {
    title: "Plan a more reliable command center",
    description: "Talk with our technical team to find the gaps in your current room and plan the upgrade.",
    button: "Talk to an engineer",
    href: enquiryHref("new", { src: "Talk to an engineer" }),
    hideUrl: true,
  },
};

const reviewsHeader = {
  tag: "Client Reviews",
  heading: "Trusted by \n {clients_formatted}+ UAE Businesses",
  highlightLast: 3,
};

const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "Stay Operational with \n a Command Center Built by GS IT",
  highlightLast: 7, // the whole second line, as before
  subhead:
    "GS IT has delivered more than 500 AV projects. Your wall, desks, network and cameras are handled by specialist teams under one contract.",
  subheadLinks: [{ text: "AV projects", href: "/audio-video-solutions" }],
  feature: {
    title: "Specialist Teams Under One Contract",
    text: "A command center project draws on AV, cabling, network and security expertise. GS IT assigns a dedicated team to each area and coordinates them for you.",
    layers: [
      { label: "Video walls & control", tag: "AV" },
      { label: "Certified structured cabling", tag: "ICT" },
      { label: "Switching & AV over IP", tag: "Network" },
      { label: "CCTV feeds & access control", tag: "Security" },
      { label: "Optional maintenance & support", tag: "AMC" },
    ],
  },
  items: [
    { title: "Shaped by Your Operations", description: "Layouts and controls reflect your shift patterns, desk roles and daily monitoring tasks." },
    { title: "In-House Control Programming", description: "Our programmers write and test the control code, which makes later changes easier." },
    { title: "AVIXA-Certified Engineers", description: "CTS and ANP holders lead the design, including sightlines, displays and audio." },
    { title: "Dubai-Based Project Team", description: "Local engineers lead the site visits, installation and testing at your facility." },
    { title: "Space for Future Expansion", description: "The design includes spare capacity for additional screens, feeds and operator desks." },
    { title: "Existing Systems Integrated", description: "Cameras, consoles and dashboards in good condition can connect to the new wall." },
  ],
};

const deploymentData: DeploymentDataType = {
  tag: "Deployment Procedure",
  heading: "Step-by-Step \n Building Your Command Center",
  highlightLast: 4,
  subhead: "Your team approves the design early and runs a live drill before the room is signed off.",
  labels: { list: "What happens", you: "Your involvement", out: "Output of this stage", time: "Typical duration" },
  nav: { prev: "← Previous", next: "Next stage →" },
  stages: [
    {
      title: "Assess",
      summary: "Your room, sources and workflow",
      lead: "Our engineers study your room, your sources and the way your operators work, along with the systems already on site.",
      list: [
        "Room dimensions, ceiling height and wall structure measured",
        "Every source the wall must show listed, with its format and owner",
        "Operator roles, shifts and escalation paths reviewed",
        "Existing CCTV, displays and cabling reviewed for reuse",
        "Network capacity checked with your IT team",
      ],
      you: "Operations, security and IT leads",
      out: "Assessment report and scope",
      time: "Scheduled with you after the first call",
    },
    {
      title: "Design & Drawings",
      gate: "Your approval",
      summary: "Wall, consoles and signal flow",
      lead: "You see what will be built, and how the wall will look for each task, before anything is ordered.",
      list: [
        "Wall size and pixel pitch set from the viewing distance",
        "Window layouts drafted for each operating task",
        "Console layout and sightlines drawn to your room plan",
        "System schematic and signal flow issued",
        "2D or 3D drawings of the room provided on request",
        "Product demo arranged on request, before anything is ordered",
      ],
      you: "Review and approve the design. Nothing is ordered until you approve it.",
      out: "Approved design pack and final bill of materials",
      time: "Moves at the pace of design approvals",
    },
    {
      title: "Build & Program",
      summary: "Racks and presets tested off site",
      lead: "Racks are built, wired and programmed in our workshop, so faults are found there, not in your control room.",
      list: [
        "Equipment ordered against the approved bill of materials",
        "Racks assembled, wired and labeled off site",
        "Wall controller and KVM configured",
        "Layouts and touch panel presets programmed in house",
        "Bench test of every source and output",
      ],
      you: "None needed. We share progress and delivery dates.",
      out: "Tested racks and presets, ready for site",
      time: "Depends on equipment lead times",
    },
    {
      title: "Integrate",
      summary: "Installed and connected on site",
      lead: "We install alongside your interior, MEP and furniture contractors and connect the room to the systems you already run.",
      list: [
        "Cabling run and certified to ANSI/TIA standards, Fluke tested",
        "Wall structure built and panels mounted and aligned",
        "Consoles placed and cable-managed",
        "Pre-built racks installed and connected",
        "CCTV, SCADA, BMS and other sources connected",
      ],
      you: "Site access and coordination with your IT team",
      out: "All hardware installed and connected",
      time: "Depends on wall size and console count",
    },
    {
      title: "Commission",
      summary: "Sources, layouts and calls tested",
      lead: "We tune and test the room one source and one layout at a time, against the approved design.",
      list: [
        "Every layout checked against the approved design",
        "Wall color and brightness calibrated across panels",
        "Presets and touch panel functions tested",
        "Conferencing tested on your chosen platforms",
        "Wall network kept separate from office traffic through switching and routing",
      ],
      you: "Operators and system owners available for testing",
      out: "A fully working, integrated command center",
      time: "Depends on the number of systems integrated",
    },
    {
      title: "Drill & Handover",
      gate: "Your sign-off",
      summary: "Live scenario and handover",
      lead: "Your operators run a live scenario in the room before we call the project complete.",
      list: [
        "Scenario drill run with operators and supervisors",
        "Every preset and call path checked on a signed list",
        "Operators, supervisors and IT trained on site",
        "Snagging items closed out",
        "Full handover pack delivered",
      ],
      you: "Run the drill and sign off the room",
      out: "Signed handover and complete documentation",
      time: "Agreed with you at the design stage",
    },
  ],
};

const amcData: AmcData = {
  tag: "AV AMC",
  heading: "Ongoing Support \n Keeping the Room Running",
  highlightLast: 4,
  subhead:
    "A command center works every day. AMC coverage finds equipment faults early and keeps the wall, presets and calls working.",
  lead: {
    title: "Proof of readiness for your management.",
    text: "Every preventive maintenance visit ends with an inspection report covering tested hardware, resolved issues and current system health. You can use it as evidence in audits and management reviews.",
    kpis: [
      { value: "0–10 min", label: "Remote response on all priorities" },
      { value: "4 hours", label: "On-site attendance target when the whole AV system is down" },
    ],
  },
  items: [
    { icon: ICON.checkbox, title: "Readiness Checks", text: "Signal paths, wall layouts and codecs tested on schedule." },
    { icon: ICON.pulse, title: "Remote Health Checks", text: "Device status reviewed on schedule to find faults early." },
    { icon: ICON.refresh, title: "Software & Firmware Updates", text: "Processors and codecs updated only after stability testing." },
    { icon: ICON.clock, title: "SLA-Backed Response", text: "Engineers respond within contracted timeframes." },
    { icon: ICON.layout, title: "Preset & Layout Changes", text: "New sources and layouts added as operations change." },
    { icon: ICON.people, title: "Operator Refresher Training", text: "New operators trained on the room as your team changes." },
  ],
  cta: {
    title: "Already running a command center?",
    text: "We take over support of existing command and control centers in Dubai, starting with an audit of current performance.",
    button: "Explore AV AMC",
    href: "/av-annual-maintenance-contract",
  },
};

const faqData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions \n on Command & Control Centers",
  highlightLast: 5,
  items: [
    {
      question: "How much does a command center cost in Dubai?",
      answer:
        "Cost depends on the wall size and technology, the number of operator positions, the systems to integrate and how much existing equipment can be reused. We give an initial estimate after the assessment and confirm final pricing once the design is approved.",
    },
    {
      question: "How long does a command center project take?",
      answer:
        "It depends on the wall size, the number of consoles and how many systems need to be integrated, so we give you a program once the assessment is done. Design moves at the pace of drawing approvals, and procurement depends on equipment lead times.",
    },
    {
      question: "Should we choose an LED or LCD video wall?",
      answer:
        "LCD walls are a proven, cost-effective choice for most control rooms, with very narrow bezels between panels. LED walls have no bezels between panels, which suits maps and data that cross the whole wall, and are chosen by pixel pitch for your viewing distance. We recommend one once we know your room and your content, and can arrange a product demo if you want to see both before deciding.",
      links: [{ text: "LED walls", href: "/video-wall-solutions" }],
    },
    {
      question: "Can you start while our building is still under fit-out?",
      answer:
        "Yes, and it is the best time to start. We coordinate power, structural, containment and cabling requirements with your main contractor, so the wall structure and console positions are ready before walls and ceilings are closed.",
      links: [{ text: "cabling requirements", href: "/structured-cabling-company" }],
    },
    {
      question: "Can the wall show our existing CCTV, SCADA and BMS?",
      answer:
        "Usually, yes. Most platforms can be brought onto the wall through a workstation feed, a network stream or a direct integration. The assessment lists each source, its format and who owns it, so the design shows how every system reaches the wall before anything is ordered.",
    },
    {
      question: "Can operators send content to the wall from their own desk?",
      answer:
        "Yes. With a video wall controller and KVM over IP, operators can push their screens or a camera to the wall, within permissions you set. Supervisors can recall saved layouts from a touch panel.",
      links: [{ text: "touch panel", href: "/av-control-room-automation" }],
    },
    {
      question: "How is the room kept running 24/7?",
      answer:
        "We specify panels and processing rated for continuous use and plan redundancy wherever a single failure would affect the wall. Mounts are chosen for front service access, so panels can be maintained without shutting the room down.",
    },
    {
      question: "Does a command center need SIRA approval?",
      answer:
        "SIRA rules apply to the security and CCTV systems at regulated sites in Dubai. If your command center monitors CCTV under SIRA, the camera system must meet SIRA requirements, and the monitoring displays may need to as well. GS IT designs and installs SIRA-approved CCTV and confirms which rules apply during the assessment.",
      links: [{ text: "SIRA-approved CCTV", href: "/sira-approved-cctv-company-dubai" }],
    },
    {
      question: "Can you upgrade an existing control room?",
      answer:
        "Yes. The assessment identifies what can stay, such as consoles, cabling or recent displays, and what limits the room today, often the processing or the desk workflow. Upgrades can be phased to keep the room operating during the work.",
    },
    {
      question: "Who supports the room after handover?",
      answer:
        "Your team runs the room day to day using the training and documentation provided at handover. For ongoing cover, an AV AMC adds scheduled preventive visits, remote troubleshooting and SLA-backed response times.",
      links: [{ text: "AV AMC", href: "/av-annual-maintenance-contract" }],
    },
  ],
};

// Ticks beside the enquiry form, shown with the "Prefer to talk first?" line (Index.tsx passes both to EnquiryTabs)
const ctaChecks = [
  "On-site assessment of your room",
  "Existing systems reviewed for reuse",
  "2D and 3D drawings and product demos on request",
  "Specialist teams for each system",
];

// Closing CTA and enquiry form (common EnquiryTabs), with the design's form fields and options
const ALL_TABS = ["new", "upgrade", "support"];
const ctaData: EnquiryTabsData = {
  tag: "Get in Touch",
  heading: "Plan the Room \n with Our Engineers",
  highlightLast: 3,
  intro: "Tell us what your team monitors and how it responds, and our engineers will tell you what the room needs.",
  image: `${IMG}/cta-banner.jpg`,
  steps: [],
  legend: "What do you need?",
  tabs: [
    { value: "new", label: "New command center", title: "Tell Us About Your Command Center", pickName: "New command center", doneName: "command center", modelField: "center_type" },
    { value: "upgrade", label: "Upgrade an existing room", title: "Tell Us About Your Command Center", pickName: "Upgrade an existing room", doneName: "command center upgrade", modelField: "center_type" },
    { value: "support", label: "Support or AMC", title: "Tell Us About Your Command Center", pickName: "Support or AMC", doneName: "support", modelField: "center_type" },
  ],
  fields: [
    { name: "center_type", label: "Center type", type: "select", show: ALL_TABS, full: true, empty: "Not sure yet", options: [...CENTER_TYPES, "Other"] },
    { name: "operator_positions", label: "Operator positions", type: "select", show: ALL_TABS, empty: "Not sure yet", options: ["1 to 4", "5 to 10", "11 to 20", "More than 20"] },
    { name: "timeline", label: "Timeline", type: "select", show: ALL_TABS, empty: "Not sure yet", options: ["Within 3 months", "3 to 6 months", "6 to 12 months", "Just exploring"] },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Sources on the wall, current setup, site location",
  page: "command-and-control-center-solutions",
  formKey: "service_tabbed_enquiry",
  endpoint: "/api/form-submissions",
  submitText: "Submit request",
  sendingText: "Sending…",
  smallText: "A GS IT engineer will review your request and reply with next steps.",
  errorText: "Your request did not send, and your details are still in the form. Try again in a moment.",
  doneTitle: "Thanks, We Have Your Request.",
  engineer: "engineer",
  againText: "Send another request",
};

const relatedData: RelatedServicesData = {
  tag: "Related Services",
  heading: "Connected Systems \n Beyond the Command Center",
  highlightLast: 4,
  subhead: "GS IT's specialist teams also support the rooms, networks and security systems that work with your command center.",
  data: [
    { title: "Crisis Room AV", description: "Decision rooms for leadership during an incident", href: "/crisis-room-av-solutions" },
    { title: "Video Conferencing", description: "Cameras, audio and calling for meeting rooms", href: "/video-conferencing-solutions" },
    { title: "CCTV Solutions", description: "Camera systems that feed your video wall", href: "/cctv-solutions" },
    { title: "AV Installation & Integration", description: "Mounting, fit-out and system integration", href: "/av-installation-and-integration" },
    { title: "Network Infrastructure", description: "Networks, servers and communications", href: "/network-solutions" },
    { title: "AV AMC", description: "Contract-based support after handover", href: "/av-annual-maintenance-contract" },
  ],
};

export const data = fillPortfolio({
  bannerData,
  overviewData,
  typesData,
  componentsData,
  partnersData,
  capabilitiesData,
  problemsData,
  reviewsHeader,
  whyData,
  deploymentData,
  amcData,
  faqData,
  ctaData,
  ctaChecks,
  relatedData,
});

/** Every FAQ in page order, for the FAQPage schema (built from the visible FAQ). */
export const faqItems = data.faqData.items;
