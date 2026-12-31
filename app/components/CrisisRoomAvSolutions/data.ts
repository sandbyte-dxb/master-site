import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import type { RelatedCardsData } from "@/app/components/common/Sections/RelatedCards";
import { enquiryHref, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { ITArchitectureData } from "@/app/components/common/Boxgrid/GridwithImageCard";
import type { RoomSystemsData } from "@/app/components/common/AvSections/RoomSystems";
import type { ComponentTabsData } from "./sections/ComponentTabs";
import type { PartnerGroupsData } from "@/app/components/common/AvSections/PartnerGroups";
import type { CapabilityOutcomesData } from "@/app/components/common/AvSections/CapabilityOutcomes";
import type { ProblemsData } from "./sections/ProblemSolution";
import type { WhyDataType } from "@/app/components/common/AvSections/WhyChooseUs";
import type { DeploymentDataType } from "@/app/components/common/AvSections/DeploymentStages";
import type { AmcData } from "@/app/components/common/AvSections/AmcSection";
import type { FaqGroupsData } from "./sections/FaqGroups";

// Visible content of /crisis-room-av-solutions, from the approved page design (index.html + script.js).
// Head tags and JSON-LD are in ./seo.ts. {years}, {clients_formatted} and the other tokens are filled by fillPortfolio.

// Room types, in the order of the room tabs; also the options of the form's "Room type" field
const ROOM_TYPES = [
  "Emergency Response",
  "Disaster Management",
  "Security Incidents",
  "Business Continuity",
  "Critical Infrastructure",
  "Government & Public Safety",
];

// Outline icons from the page design (inner markup of a 24×24 SVG, drawn by LucideIcon)
const ICON = {
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"/>',
  wall: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4M3 10h18M12 4v12"/>',
  bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  panel: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M11 17h2"/>',
  lines: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  award: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5L15 13.5"/>',
  shield: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',
  doc: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  checkbox: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
  pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  list: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h3"/>',
  team: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M16 4a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"/>',
};

const IMG = "/assets/images/crisis-room-av-solutions";

const bannerData: BannerData = {
  tag: "Emergency & Crisis Room Design · Dubai & UAE",
  heading: "Crisis Room AV Solutions \n in Dubai & the UAE",
  highlightLast: 5,
  description:
    "When an incident happens, your team needs current information and direct contact with decision makers. GS IT designs crisis rooms with shared video walls, conferencing and simple controls to support a fast, informed response.",
  backgroundImage: `${IMG}/banner.jpeg`,
  // One alt for every screen size (mob-banner.jpeg is a crop of banner.jpeg); also the share image alt
  backgroundImageAlt: "Crisis team at a meeting table while a presenter points to a live map on a video wall",
  mobbanner: `${IMG}/mob-banner.jpeg`,
  buttons: [
    {
      text: "Explore room types",
      icon: "ArrowRight",
      hoverScroll: true,
      bgButton: "bg-primary",
      dark: true,
      href: "#rooms",
      hideUrl: true,
    },
    {
      text: "Book your consultation",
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
  heading: "Connect. Monitor. \n Respond.",
  highlightLast: 1,
  subhead:
    "A crisis room gives decision makers and responders the same view of an incident as it develops. GS IT designs crisis room management solutions for organizations that need to assess the situation, agree on a response and act quickly.",
  // Photo, four cards, photo (common GridwithImageCard)
  items: [
    {
      type: "image",
      image: `${IMG}/overview-video-wall.jpeg`,
      alt: "Curved video wall of live camera feeds and status boards in front of an operator desk",
      title: "Crisis room video wall",
    },
    { type: "card", icon: ICON.people, title: "Connect", description: "Leadership, response teams and remote stakeholders on one call." },
    { type: "card", icon: ICON.wall, title: "Monitor", description: "Your live sources on one wall, in layouts built for each incident type." },
    { type: "card", icon: ICON.bolt, title: "Respond", description: "Decisions based on live information the whole room can see." },
    { type: "card", icon: ICON.panel, title: "One Panel Runs It All", description: "Trained staff can run the room without an AV technician present." },
    { type: "image", image: `${IMG}/usecase4.jpeg`, alt: "Leadership team reviewing data on a shared screen", title: "Leadership team" },
  ],
};

const roomsData: RoomSystemsData = {
  tag: "Room Systems",
  heading: "Built Around \n the Incidents You Plan For",
  highlightLast: 5,
  subhead:
    "An emergency operations room and a business continuity room need different walls, layouts and people. Pick the one closest to yours.",
  specLabels: { wall: "Video wall", vc: "Conferencing", ctl: "Control", int: "Key integrations" },
  // Opens the enquiry form on its "New crisis room" tab with the room type picked
  button: { text: "Discuss this room type", href: "#contact", enquiry: "new" },
  rooms: [
    {
      tab: ROOM_TYPES[0],
      image: `${IMG}/room-emergency-operations.jpeg`,
      alt: "Emergency operators at their desks in front of a wall of live feeds",
      who: "Emergency operations",
      title: "Emergency Response Room",
      lead: "Coordinate information, people and response teams during emergencies, accidents and major incidents.",
      wall: "LED wall with incident, map and CCTV zones",
      vc: "Multi-party calls with agencies and field teams",
      ctl: "Incident presets on a wall-mounted panel",
      int: "CCTV, alerting and dispatch dashboards",
    },
    {
      tab: ROOM_TYPES[1],
      image: `${IMG}/usecase2.jpeg`,
      alt: "Operators tracking a weather system on a wall of screens",
      who: "Disaster & emergency management",
      title: "Disaster Management Room",
      lead: "Bring live operational information and response teams together to assess the situation and coordinate disaster response.",
      wall: "Large LED wall with GIS and weather layers",
      vc: "Bridged calls across sites and authorities",
      ctl: "Operator desks with KVM and source routing",
      int: "GIS mapping, weather and broadcast feeds",
    },
    {
      tab: ROOM_TYPES[2],
      image: `${IMG}/room-security-incident.jpeg`,
      alt: "Security officers checking a wall of CCTV feeds",
      who: "Security operations",
      title: "Security Incident Room",
      lead: "Give security teams one environment to assess incidents, review footage and coordinate the right action.",
      wall: "24/7-rated LCD wall for continuous monitoring",
      vc: "Secure calls with leadership and responders",
      ctl: "Camera call-up and layout control per operator",
      int: "CCTV / VMS, access control and alarms",
    },
    {
      tab: ROOM_TYPES[3],
      image: `${IMG}/room-business-continuity.jpeg`,
      alt: "Leadership team on a video call shown on a large display",
      who: "Leadership & continuity teams",
      title: "Business Continuity Room",
      lead: "Help leadership monitor major disruptions, brief stakeholders and coordinate continuity decisions.",
      wall: "Boardroom-style wall that doubles for daily use",
      vc: "One-touch Teams, Zoom or Webex for executives",
      ctl: "Simple scenes any manager can run",
      int: "Operations dashboards and news feeds",
    },
    {
      tab: ROOM_TYPES[4],
      image: `${IMG}/usecase5.jpeg`,
      alt: "Utility engineer on the radio beside a live grid diagram",
      who: "Utilities, transport & facilities",
      title: "Critical Infrastructure Room",
      lead: "Support teams that monitor and respond to incidents affecting essential infrastructure and services.",
      wall: "Redundant wall processing for always-on use",
      vc: "Links to field crews and partner control rooms",
      ctl: "Role-based control with failover",
      int: "SCADA, BMS and network monitoring views",
    },
    {
      tab: ROOM_TYPES[5],
      image: `${IMG}/usecase6.jpeg`,
      alt: "Command team briefing in front of integrated data feeds",
      who: "Government & public sector",
      title: "Government & Public Safety Room",
      lead: "Support coordinated decisions during public safety incidents, large events and other critical situations.",
      wall: "Multi-zone wall for city-wide situational views",
      vc: "Inter-agency conferencing with access control",
      ctl: "Separate operator and command positions",
      int: "CCTV, GIS, broadcast and event systems",
    },
  ],
  note: {
    text: "Need a room staffed around the clock? See our",
    link: { text: "Command and Control Center Solutions", href: "/command-and-control-center-solutions" },
  },
};

const componentsData: ComponentTabsData = {
  tag: "Technical Components",
  heading: "The Systems That Connect \n Your Crisis Team",
  highlightLast: 3,
  subhead:
    "GS IT plans the displays, conferencing, control and infrastructure together, which reduces gaps between suppliers during an incident.",
  tabs: [
    {
      title: "Visualization",
      items: [
        { img: `${IMG}/comp-led-wall.jpeg`, alt: "Seamless fine-pitch LED wall in a meeting space", title: "Fine-Pitch LED Walls", text: "Bezel-free, bright and readable at operator distance." },
        { img: `${IMG}/comp-lcd-wall.jpeg`, alt: "Six-panel LCD video wall showing camera feeds", title: "LCD Video Walls", text: "Narrow-bezel tiles for 24/7 monitoring rooms." },
        { img: `${IMG}/comp-wall-processor.jpeg`, alt: "Video wall processor in a rack beside its setup screen", title: "Wall Processors", text: "Arranges live sources on the wall and saves each layout." },
        { img: `${IMG}/comp-operator-displays.jpeg`, alt: "Operator desk with two monitors showing camera feeds and a floor plan", title: "Operator Displays", text: "Desk screens and KVM for each response role." },
      ],
    },
    {
      title: "Communication",
      items: [
        { img: `${IMG}/comp-conferencing.jpeg`, alt: "Video call on a room display with a tabletop controller", title: "Conferencing Codecs", text: "Teams, Zoom or Webex joined in one touch." },
        { img: `${IMG}/comp-ptz-camera.jpeg`, alt: "White PTZ conference camera", title: "PTZ Cameras", text: "Speakers framed for remote participants." },
        { img: `${IMG}/comp-table-mics.jpeg`, alt: "Gooseneck microphones on a meeting table", title: "Table & Ceiling Mics", text: "Placed to pick up voices around the table clearly." },
        { img: `${IMG}/comp-audio-dsp.jpeg`, alt: "Rack-mounted audio processor with level meters", title: "Audio & DSP", text: "Echo control for in-room and remote teams." },
      ],
    },
    {
      title: "Control & Distribution",
      items: [
        { img: `${IMG}/comp-touch-panel.jpeg`, alt: "Tabletop touch panel for room control", title: "Touch Panel Control", text: "Wall, sources, audio and calls from one panel." },
        { img: `${IMG}/comp-matrix-switch.jpeg`, alt: "Rack-mounted matrix switcher with video cables connected", title: "Matrix Switching", text: "Route connected sources to the screens you choose." },
        { img: `${IMG}/comp-av-over-ip.jpeg`, alt: "AV over IP receiver mounted behind a display", title: "AV over IP & KVM", text: "Sources shared across rooms and desks." },
        { img: `${IMG}/comp-incident-presets.jpeg`, alt: "Laptop with saved wall layouts in front of a video wall", title: "Incident Presets", text: "One press sets the wall for each scenario." },
      ],
    },
    {
      title: "Infrastructure",
      items: [
        { img: `${IMG}/comp-structured-cabling.jpeg`, alt: "Patch panel with neat cabling and a cable tester", title: "Structured Cabling", text: "ANSI/TIA-standard cabling, Fluke tested." },
        { img: `${IMG}/comp-av-network.jpeg`, alt: "Network switch and firewall in an equipment rack", title: "Segmented AV Network", text: "Sensitive feeds kept off shared networks." },
        { img: `${IMG}/comp-ups.jpeg`, alt: "Rack-mounted UPS units", title: "UPS & Redundancy", text: "Backup power for key equipment during an outage." },
        { img: `${IMG}/comp-racks-mounting.jpeg`, alt: "Video wall mounting frame with an equipment rack beside it", title: "Racks & Mounting", text: "Labeled, tidy and easy to service." },
      ],
    },
  ],
  wiring: {
    title: "How a Crisis Room Is Wired",
    text: "We bring CCTV, dashboards, maps, news and field video onto one video wall. Leadership and remote teams join on the same call, and one touch panel runs it all.",
    verbs: [
      { title: "Sources", text: "The feeds and systems you already run." },
      { title: "Control", text: "The wall processor and touch panel that route them." },
      { title: "Outputs", text: "The wall, operator screens and calls your team acts on." },
    ],
    flowLabel: "Signal flow",
  },
};

// Logos: the site's own partner logo files (sharper than the small JPEGs that came with the design)
const partnersData: PartnerGroupsData = {
  tag: "Technology Partners & Certifications",
  heading: "Crisis Room Technology \n from Trusted Brands",
  highlightLast: 3,
  subhead:
    "We specify from brands built for always-on rooms, chosen for your incidents and your existing systems, and installed by our certified AV engineers.",
  groups: [
    {
      title: "Video Walls & Wall Control",
      brands: [
        { name: "Barco", logo: `${IMG}/partner3.svg` },
        { name: "Polywall", logo: `${IMG}/partner1.svg` },
        { name: "VuWall by Panoptec", logo: `${IMG}/partner5.svg` },
        { name: "Samsung", logo: "/assets/images/partners/samsung.webp" },
        { name: "LG", logo: "/assets/images/partners/lg.webp" },
      ],
    },
    {
      title: "Conferencing & Cameras",
      brands: [
        { name: "Logitech", logo: `${IMG}/partner2.svg` },
        { name: "HP Poly", logo: `${IMG}/partner4.svg` },
        { name: "Cisco", logo: "/assets/images/partners/cisco.svg" },
        { name: "Yealink", logo: "/assets/images/partners/yealink.svg" },
        { name: "AVer", logo: "/assets/images/technology-partners/logos/aver.webp" },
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
        { name: "Shure", logo: "/assets/images/partners/shure.svg" },
        { name: "Sennheiser", logo: "/assets/images/partners/sennheiser.svg" },
        { name: "Biamp", logo: "/assets/images/partners/biamp.webp" },
        { name: "QSC", logo: "/assets/images/partners/qsc.svg" },
      ],
    },
  ],
  creds: [
    { icon: ICON.lines, title: "Certified Cabling", text: "Links tested with Fluke equipment to ANSI/TIA standards." },
    { icon: ICON.award, title: "AV Engineer Credentials", text: "Our engineers hold AVIXA CTS and ANP, AMX, Crestron and Biamp certifications." },
    { icon: ICON.shield, title: "SIRA-Regulated Sites", text: "Security systems follow SIRA requirements where they apply." },
    { icon: ICON.doc, title: "Manufacturer Partnerships", text: "Authorized Biamp dealer, Yealink Gold Partner and Crestron Certified Integrated Partner." },
  ],
};

const capabilitiesData: CapabilityOutcomesData = {
  tag: "Capabilities & Outcomes",
  heading: "What Your Team Gains \n During an Incident",
  highlightLast: 3,
  subhead:
    "A well-planned crisis room helps leaders understand the situation, reach the right people and coordinate a unified response.",
  cards: [
    { cap: "Video wall integration", title: "Faster Decisions", text: "Live feeds, maps and dashboards on one fine-pitch LED or LCD wall.", outcome: "Leaders stop switching between systems to see the facts." },
    { cap: "Real-time information display", title: "Shared Situational Awareness", text: "CCTV, alerts and operational data presented side by side.", outcome: "Everyone in the room works from the same picture." },
    { cap: "Multi-source management", title: "Quicker Incident Response", text: "Compare feeds and track developments from one environment.", outcome: "Teams spot what changed and act on it sooner." },
    { cap: "Video conferencing", title: "Centralized Communication", text: "Executives, field teams and agencies join in one touch.", outcome: "Remote stakeholders join without dial-in codes." },
    { cap: "Integrated communication systems", title: "Better Collaboration", text: "Audio, video and content sharing built to work together.", outcome: "Several teams analyze and decide together, clearly." },
    { cap: "Centralized AV control", title: "Business Continuity", text: "Displays, sources, layouts and audio from one interface.", outcome: "Trained staff can run the room when your AV specialist is off site." },
  ],
  platforms: {
    label: "Works with",
    items: [
      "Microsoft Teams",
      "Zoom",
      "Cisco Webex",
      "CCTV / VMS platforms",
      "GIS & mapping",
      "BMS & SCADA dashboards",
      "News & broadcast feeds",
      "Your existing network",
    ],
  },
};

const problemsData: ProblemsData = {
  tag: "Problem & Our Solution",
  heading: "Where Crisis Rooms \n Can Fall Short",
  highlightLast: 3,
  subhead:
    "A crisis room can look good in a demo and still struggle in a drill. Here is what can go wrong, and how we design for it.",
  problemsLabel: "Common problems",
  solutionsLabel: "How we solve them",
  problemTag: "Problem",
  solutionTag: "Our solution",
  rows: [
    {
      problem: { title: "Key information is spread out", text: "Teams check CCTV, dashboards and maps on separate screens, and few people see the whole situation." },
      solution: { title: "All key sources on one wall", text: "CCTV, dashboards and maps appear side by side on the video wall for everyone in the room." },
    },
    {
      problem: { title: "Remote leaders struggle to join", text: "Executives and agency contacts who are off site lose valuable minutes to dial-in codes and call setup." },
      solution: { title: "Remote teams connected in one touch", text: "The room joins a Teams, Zoom or Webex call from the panel, with cameras and microphones already set up." },
    },
    {
      problem: { title: "Only one person can operate the room", text: "The response is delayed when the technician who knows the system is not available during an incident." },
      solution: { title: "Simple presets for trained staff", text: "Trained staff can prepare the room for an incident from saved layouts on the touch panel." },
    },
    {
      problem: { title: "Faults stay hidden between incidents", text: "A room left unused for months can develop faults or run outdated firmware without anyone noticing." },
      solution: { title: "Faults found through regular testing", text: "An AV AMC checks sources, layouts, firmware and call paths on schedule, leaving time for repairs before an incident." },
    },
    {
      problem: { title: "Sensitive feeds on a shared network", text: "Security footage and incident data can be exposed when they share a network with guest devices." },
      solution: { title: "Segmented, secured AV network", text: "AV traffic runs on a separate network segment, with access rules agreed on with your IT and security teams." },
    },
    {
      problem: { title: "Wall content is hard to read", text: "People in the farthest seats miss important details when windows and text on the wall are too small." },
      solution: { title: "Sized to the viewing distance", text: "We set the screen size, pixel pitch and layouts according to where your team sits and what it needs to read." },
    },
  ],
};

const reviewsHeader = {
  tag: "Client Reviews",
  heading: "Trusted by \n {clients_formatted}+ UAE Businesses",
  highlightLast: 3,
};

const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "Crisis Room AV Backed by \n Network & Security Specialists",
  highlightLast: 4,
  subhead:
    "A crisis room depends on the network, cabling and security systems behind it. GS IT has specialists in each of these areas who plan the room together, which makes faults easier to trace and resolve.",
  feature: {
    title: "AV, Network & Security in One Project",
    text: "A typical crisis room project involves an AV vendor, a cabling contractor, a network team and a security integrator. With GS IT, it is one contract and one point of accountability.",
    layers: [
      { label: "Video walls, conferencing & control", tag: "AV" },
      { label: "Cabling, Fluke tested", tag: "ICT" },
      { label: "Switching & AV over IP", tag: "Network" },
      { label: "CCTV feeds & access", tag: "Security" },
      { label: "AMC & SLA-backed support", tag: "Managed" },
    ],
  },
  items: [
    { title: "Engineered Around Your Protocols", description: "Layouts and presets follow your response plan and the incident types you prepare for." },
    { title: "Existing Systems Integrated", description: "CCTV and dashboards that still perform well stay in use, reducing replacement costs." },
    { title: "Programming Kept In House", description: "Our engineers write, test and update the control code for your panels and presets." },
    { title: "Drilled Before Sign-Off", description: "Your team practices a live scenario with our engineers before the project closes." },
    { title: "Built to Expand", description: "Spare capacity leaves room for more screens, sources and operator desks later." },
    { title: "AVIXA-Certified AV Engineers", description: "CTS and ANP certified specialists from our AV team design and commission the room.", links: [{ text: "AV team", href: "/audio-video-solutions" }] },
  ],
};

const deploymentData: DeploymentDataType = {
  tag: "Deployment Procedure",
  heading: "From First Assessment \n to a Tested Crisis Room",
  highlightLast: 5,
  subhead:
    "The project follows your response protocols, with your approval needed before ordering and again after a live drill.",
  labels: { list: "What happens", you: "Your involvement", out: "Output of this stage", time: "Typical duration" },
  nav: { prev: "← Previous", next: "Next stage →" },
  stages: [
    {
      title: "Assess",
      summary: "Room, sources and protocols",
      lead: "This stage shows how your team responds today and what the room must support.",
      list: [
        "Room dimensions, seating and viewing distances measured",
        "Sources that must reach the wall listed and tested",
        "Response protocols and incident types walked through",
        "Existing CCTV, displays, cabling and network reviewed",
        "Operators and remote participants identified",
      ],
      you: "A walkthrough with your security, operations and IT contacts",
      out: "Assessment report and a scoped recommendation",
      time: "Usually one or two site visits",
    },
    {
      title: "Design",
      gate: "Your approval",
      summary: "Wall layouts and signal flow",
      lead: "We turn your response plan into wall layouts, drawings and an equipment list for your approval.",
      list: [
        "Screen size and pixel pitch matched to the farthest seat",
        "Wall layout prepared for each incident type",
        "Signal paths and system schematic drawn up",
        "Network, security and backup needs agreed on with IT",
        "Power and containment details sent to your fit-out team",
      ],
      you: "Review and approve the design. Nothing is ordered until you approve.",
      out: "Approved design pack and final bill of materials",
      time: "Moves at the pace of design approvals",
    },
    {
      title: "Build & Program",
      summary: "Rack built and tested off site",
      lead: "Equipment is assembled and programmed off site, which gives us time to correct faults before delivery.",
      list: [
        "Approved equipment ordered",
        "Rack wired and labeled in our workshop",
        "Firmware updated on each device",
        "Incident presets and control code written",
        "Sources and outputs tested on the bench",
      ],
      you: "None needed. We share progress and delivery dates.",
      out: "Tested rack, ready for site",
      time: "Depends on equipment lead times",
    },
    {
      title: "Integrate",
      summary: "Install and connect your systems",
      lead: "Our team installs the room around your fit-out schedule and links it to your existing systems.",
      list: [
        "Cabling run, tested and certified to ANSI/TIA standards",
        "Displays, cameras and audio fitted",
        "Tested rack and operator controls installed",
        "CCTV, dashboards and other feeds linked",
        "AV traffic placed on its own secured network segment",
      ],
      you: "Site access and coordination with your IT team",
      out: "All hardware installed and connected",
      time: "Depends on room size",
    },
    {
      title: "Commission",
      summary: "Presets, calls and failover tested",
      lead: "We tune the picture, sound and calls until the room performs as designed.",
      list: [
        "Wall layouts compared with the approved design",
        "Audio tuned for clear in-room and remote speech",
        "Test calls made on your meeting platforms",
        "Backup power and failover tested",
        "Presets refined with your operators",
      ],
      you: "Operators and IT available for testing",
      out: "A fully working, tuned crisis room",
      time: "Confirmed in your project schedule",
    },
    {
      title: "Drill & Handover",
      gate: "Your sign-off",
      summary: "Live scenario, then sign-off",
      lead: "Your team responds to a simulated incident before the project closes.",
      list: [
        "Simulated incident run with operators and leadership",
        "Presets and call paths signed off one by one",
        "Remote participants joined and tested",
        "Remaining snags corrected",
        "Handover documents delivered",
      ],
      you: "Run the drill and sign off the room",
      out: "Signed handover and complete documentation",
      time: "Confirmed in your project schedule",
    },
  ],
};

const amcData: AmcData = {
  tag: "AV AMC",
  heading: "Regular Testing That Keeps \n Your Crisis Room Ready",
  highlightLast: 4,
  subhead:
    "A crisis room can sit idle for months. An AV AMC keeps it tested, updated and supported, so it is ready when you need it.",
  lead: {
    title: "Readiness you can show to your board.",
    text: "Every visit ends with a written readiness report: what was tested, what was fixed and what needs a decision. Useful evidence for business continuity audits.",
    kpis: [
      { value: "0–10 min", label: "Remote response on all priorities" },
      { value: "4 hours", label: "On-site attendance target when the whole AV system is down" },
    ],
  },
  items: [
    { icon: ICON.checkbox, title: "Scheduled Room Tests", text: "Every source, layout and call path tested on schedule." },
    { icon: ICON.pulse, title: "Remote Health Checks", text: "Device status reviewed on schedule to catch faults early." },
    { icon: ICON.refresh, title: "Firmware & Updates", text: "Codecs, processors and panels kept current and stable." },
    { icon: ICON.clock, title: "SLA-Backed Response", text: "Response times are set out in your AMC plan." },
    { icon: ICON.list, title: "Preset Changes", text: "New layouts and sources added as plans change." },
    { icon: ICON.team, title: "Refresher Training", text: "New operators trained as your team changes." },
  ],
  cta: {
    title: "Already have a crisis room?",
    text: "We can take over support of an existing installation, starting with a readiness audit of what is there today.",
    link: { text: "See what AV AMC covers", href: "/av-annual-maintenance-contract" },
    button: "Ask about AV AMC",
    href: enquiryHref("amc"), // opens the enquiry form on its AV AMC tab
    hideUrl: true,
  },
};

const faqData: FaqGroupsData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions \n on Crisis Room AV Solutions",
  highlightLast: 5,
  // Two columns as in the design: groups 1–5 on the left, 6–10 on the right (a group can carry on into the next column)
  leftCount: 5,
  groups: [
    {
      title: "The Basics",
      items: [
        {
          question: "What is a crisis room solution?",
          answer:
            "It combines video walls, audio, conferencing, control systems and live information in one room, so your team can monitor a situation, communicate clearly and decide quickly during a critical event.",
        },
        {
          question: "What systems are included in a crisis room?",
          answer:
            "Typically a video wall and processor, operator displays, cameras, microphones and speakers, video conferencing, a touch panel control system, and links to your existing monitoring and communication systems.",
          links: [
            { text: "video wall", href: "/video-wall-solutions" },
            { text: "touch panel control system", href: "/av-control-room-automation" },
          ],
        },
        {
          question: "How does a crisis room improve decision-making?",
          answer:
            "Decision makers see live feeds, data and the people they need in one place. That removes the time lost switching between systems and chasing updates by phone.",
        },
        {
          question: "Is a crisis room suitable for our sector?",
          answer:
            "Yes, if you need centralized monitoring and coordinated decisions under pressure. Government, security, healthcare, finance, utilities, transport and large corporates can all benefit.",
        },
      ],
    },
    {
      title: "Integration",
      items: [
        {
          question: "Can you integrate our existing systems?",
          answer:
            "In most cases, yes. We check compatibility during the assessment, then connect your CCTV, monitoring, communication and network systems, so you centralize critical information without replacing everything you already own.",
        },
        {
          question: "Can the wall show many sources at once?",
          answer:
            "Yes. A video wall processor shows CCTV, dashboards, maps, alerts and video calls together, in layouts you save for each type of incident.",
        },
        {
          question: "Can remote teams join the crisis room?",
          answer:
            "Yes. Integrated conferencing lets authorized remote participants join, share content and talk to the room on Teams, Zoom or Webex.",
        },
      ],
    },
    {
      title: "Delivery & Support",
      items: [
        {
          question: "Can the room be expanded later?",
          answer:
            "Yes. We design spare capacity into processing, cabling and control, so you can add displays, sources and features later without starting again.",
        },
        {
          question: "Does GS IT handle installation end to end?",
          answer:
            "Yes. We assess, design, install, integrate, commission and train, with one point of contact throughout the project. Ongoing support is available through an AV AMC.",
        },
        {
          question: "How do we start?",
          answer:
            "Book an assessment. Share your response protocols, the sources you need on the wall and your existing infrastructure, and our engineers will recommend a design sized to your room.",
        },
      ],
    },
  ],
};

// Ticks beside the enquiry form, shown with the "Prefer to talk first?" line (Index.tsx passes both to EnquiryTabs)
const ctaChecks = [
  "On-site assessment",
  "Existing CCTV and systems reviewed for reuse",
  "Wall sized to your viewing distance",
  "One point of contact throughout the project",
];

// Closing CTA and enquiry form (common EnquiryTabs), with the design's form fields and tab names
const ctaData: EnquiryTabsData = {
  tag: "Planning a Crisis Room?",
  heading: "Prepare Your Crisis Room \n Before You Need It",
  highlightLast: 4,
  intro:
    "Tell us the incidents you plan for, the sources you need to see and who needs to be on the call. An engineer will assess your space and prepare a design based on your response plan.",
  image: `${IMG}/ctabanner.jpeg`,
  steps: [],
  legend: "What do you need?",
  tabs: [
    { value: "new", label: "New crisis room", title: "Plan a New Crisis Room", pickName: "New crisis room", doneName: "crisis room", modelField: "room_type" },
    { value: "upgrade", label: "Upgrade existing", title: "Upgrade Your Crisis Room", pickName: "Upgrade existing", doneName: "crisis room upgrade", modelField: "room_type" },
    { value: "amc", label: "AV AMC", title: "Get AV AMC Cover", pickName: "AV AMC", doneName: "AV AMC", modelField: "room_type" },
    { value: "expert", label: "Talk to an expert", title: "Talk to an AV Specialist", pickName: "Talk to an expert", doneName: "consultation" },
  ],
  fields: [
    { name: "room_type", label: "Room type", type: "select", show: ["new", "upgrade", "amc"], full: true, empty: "Not sure yet", options: ROOM_TYPES },
    { name: "people", label: "People in the room", type: "select", show: ["new", "upgrade"], empty: "Select", options: ["Up to 10", "11 to 20", "21 to 40", "Over 40"] },
    { name: "project_stage", label: "Project stage", type: "select", show: ["new"], empty: "Select", options: ["Early planning", "Interior design underway", "Fit-out underway", "Space ready"] },
    { name: "platform", label: "Meeting platform", type: "select", show: ["new", "upgrade"], empty: "Not sure yet", options: ["Microsoft Teams", "Zoom", "Webex", "More than one"] },
    { name: "timeline", label: "Target completion", type: "select", show: ["new", "upgrade"], empty: "Not fixed yet", options: ["Within 3 months", "3 to 6 months", "6 to 12 months", "Over 12 months"] },
    { name: "existing_system", label: "What is installed today?", type: "textarea", show: ["upgrade", "amc"], full: true, placeholder: "Screens, conferencing, control, and anything not working" },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Incidents you plan for, sources you need on the wall, location",
  page: "crisis-room-av-solutions",
  formKey: "service_tabbed_enquiry",
  endpoint: "/api/form-submissions",
  submitText: "Submit request",
  sendingText: "Sending…",
  smallText: "A GS IT AV specialist will review your request and reply with next steps.",
  errorText: "Your request did not send, and your details are still in the form. Try again in a moment.",
  doneTitle: "Thank You. Your Request Is In.",
  engineer: "AV specialist",
  againText: "Send another request",
};

const relatedData: RelatedCardsData = {
  tag: "Related Services",
  heading: "More Rooms & Systems \n That Support Your Response",
  highlightLast: 4,
  subhead: "GS IT also equips the meeting spaces, security systems and networks your teams rely on during an incident.",
  linkLabel: "Explore",
  items: [
    { image: `${IMG}/usecase1.jpeg`, title: "Video Conferencing", text: "Reliable calls across all your meeting rooms, with clear audio and video.", href: "/video-conferencing-solutions" },
    { image: `${IMG}/usecase4.jpeg`, title: "Meeting Room Solutions", text: "The same one-touch control across your meeting rooms.", href: "/meeting-room-solutions" },
    { image: `${IMG}/related-boardroom.jpeg`, title: "Boardroom AV", text: "Executive rooms that double as a fallback crisis space.", href: "/boardroom-av-solutions" },
    { image: `${IMG}/usecase3.jpeg`, title: "CCTV & Surveillance", text: "Camera systems that feed the wall and meet SIRA requirements in Dubai.", href: "/cctv-solutions" },
    { image: `${IMG}/usecase5.jpeg`, title: "Structured Cabling", text: "ANSI/TIA-standard, Fluke-tested cabling to the rack.", href: "/structured-cabling-company" },
    { image: `${IMG}/usecase2.jpeg`, title: "IT AMC", text: "SLA-backed support for the network the room depends on.", href: "/it-amc-dubai" },
  ],
};

export const data = fillPortfolio({
  bannerData,
  overviewData,
  roomsData,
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
export const faqItems = data.faqData.groups.flatMap((g) => g.items);
