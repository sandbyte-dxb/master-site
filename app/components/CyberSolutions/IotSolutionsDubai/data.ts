// Generated word for word from the design handoff (ai49-ganesh-gsit-it-infrastructure-handoff/pages/iot-solutions-dubai.html).
// The hero and overview illustrations are the handoff's inline SVGs (IotArt.tsx).
import type { CyberSolutionPage } from "../types";
import { CANONICAL_SITE as LIVE } from "@/app/components/common/site";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { CONTACTS, ROBOTS } from "../shared/it-infrastructure-shared";
const START = "#enquiry";
const IMG = "/assets/images/iot-solutions-dubai";
const SLUG = "iot-services";
const PAGE_URL = `${LIVE}/${SLUG}`; // schema addresses on the live domain, as in the SEO handoff
const TITLE = "IoT Solutions in Dubai | Smart Building IoT Company | GS IT";
const OG_TITLE = "IoT Smart Building Solutions in Dubai | GS IT";
const DESCRIPTION =
  "GS IT is an IoT company in Dubai that integrates HVAC, lighting, access control and fire monitoring onto one connected smart building platform.";
const OG_DESCRIPTION = "One connected platform for HVAC, lighting, access control and building data, planned and integrated by GS IT across Dubai and the UAE.";
// The six services: shown in #services and listed in the Service schema's offer catalog, so the two always match
const SERVICES = [
  { icon: "<path d=\"M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0z\"/><path d=\"M12 9v7\"/>", title: "HVAC Control & Energy Optimization", text: "Sensors and controls adjust heating and cooling based on real-time occupancy data." },
  { icon: "<path d=\"M9 18h6M10 21h4\"/><path d=\"M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z\"/>", title: "Lighting Automation", text: "Occupancy and daylight sensors dim or switch lighting zones without manual input." },
  { icon: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/><circle cx=\"12\" cy=\"16\" r=\"1.2\"/>", title: "Access Control & Security", text: "Connected readers and credentials manage entry across doors, gates and lifts." },
  { icon: "<path d=\"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z\"/>", title: "Environmental Monitoring", text: "Temperature, humidity and leak sensors report live conditions to a central dashboard." },
  { icon: "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"9\" r=\"2.4\"/><path d=\"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.6c3 0 6 2 6 5.4\"/>", title: "Space Utilization & Analytics", text: "Occupancy counters turn everyday space usage into data for planning decisions." },
  { icon: "<rect x=\"9\" y=\"9\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M12 3v6M12 15v6M3 12h6M15 12h6\"/><circle cx=\"12\" cy=\"3\" r=\"1\"/><circle cx=\"12\" cy=\"21\" r=\"1\"/><circle cx=\"3\" cy=\"12\" r=\"1\"/><circle cx=\"21\" cy=\"12\" r=\"1\"/>", title: "IoT BMS Integration Services", text: "A central platform links separate building systems for shared monitoring and control." },
];
const HERO_ALT = "Illustration of a multi-floor building whose cooling, lighting, access and fire sensors report to one central dashboard";

export const iotSolutionsDubai: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: page.tsx swaps in the mobile banner (bannerShareImage), with its real size, type and the banner alt
    image: `${IMG}/iot-solutions-dubai-mob-banner.jpeg`, // share image = mobile banner (was iot-solutions-dubai-og.jpg, 1200 x 630)
    imageWidth: 920,
    imageHeight: 765,
    imageAlt: "Hand tapping a tablet with glowing IoT network icons for Wi-Fi, security, location and devices",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  hero: {

    tag: "IoT solutions · Dubai & UAE · Since 2013",
    heading: "Scalable IoT Solutions for\nSmart Building Operations",
    highlightLast: 3,
    description:
      "GS IT designs and integrates IoT systems that bring HVAC, lighting and access control onto one connected platform for facilities across Dubai and the UAE.",
    buttons: [
      { text: "Explore our services", href: "#services", outline: false, hideUrl: true },
      { text: "Book a consultation", href: START, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "Delivering technology in the UAE" },
      { value: "BMS-ready", desc: "Works with most existing controls" },
      { value: "Real-time", desc: "Energy, occupancy & access data" },
      { value: `${portfolioFormatted.clients}+`, desc: "UAE businesses served" },
    ],
    // Photo banner (was not shown: the inline building SVG, IotArt.tsx, replaced it; alt was HERO_ALT)
    image: { src: `${IMG}/iot-solutions-dubai-banner.webp`, alt: "Hand tapping a tablet with glowing IoT network icons for Wi-Fi, security, location and devices", width: 1856, height: 765 },
    mobbanner: `${IMG}/iot-solutions-dubai-mob-banner.jpeg`,
  },
  sections: [
    {
      id: "overview",
      type: "intro",
      layout: "split",
      head: {
        tag: "Overview",
        heading: "Smart Building Automation:\nOptimizing Site Efficiency",
        highlightLast: 3,
        subhead: "GS IT is an IoT company in Dubai providing smart building IoT services to facilities across the UAE, from offices, hotels and retail sites to hospitals, schools, government buildings, real estate developments and industrial sites.",
      },
      image: {
        src: `${IMG}/iot-cloud-connected-devices.webp`, // photo (was not shown: the inline diagram, IotArt.tsx, replaced iot-solutions-dubai-og.jpg)
        alt: "Finger touching a cloud icon linked to icons for Wi-Fi, streaming, data transfer, security, users and settings",
        width: 692,
        height: 461,
      },
      paragraphs: [
        "We start each engagement by reviewing the equipment already installed, including HVAC controllers and access panels. The findings guide how temperature and lighting controls are brought onto one platform.",
        "Environmental monitoring and occupancy analytics extend the same platform, connected through a BMS (building management system) integration layer for centralized control. The setup stays easy to expand as a facility adds new sensors or zones over time.",
      ],
    },
    {
      id: "services",
      type: "roles",
      head: {
        tag: "Our IoT services",
        heading: "IoT Smart Building Services\nThat Connect Your Building Systems",
        highlightLast: 5,
        subhead: "Centralize essential building services to cut energy waste, streamline routines and simplify oversight.",
      },
      items: SERVICES,
    },
    {
      id: "signs",
      type: "cards",
      variant: "risks",
      head: {
        tag: "When to upgrade",
        heading: "Recognizing the Need\nfor Smart Building IoT",
        highlightLast: 4,
        subhead: "If any of the following signs look familiar, your facility is likely ready for IoT smart building solutions.",
      },
      items: [
        { icon: "<path d=\"M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0z\"/><path d=\"M17 6h3M17 10h3\"/>", title: "Manual Temperature Adjustments", text: "Staff manually adjust thermostats throughout the day because zones run too hot or cold." },
        { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"3\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/><path d=\"M12 14v3\"/>", title: "Lights Left Running in Empty Rooms", text: "Lighting has no occupancy control, so it stays on until someone switches it off." },
        { icon: "<circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"m11 12 9-9M16 7l3 3M14 9l2 2\"/>", title: "Access Without a Central Log", text: "Physical keys or cards are issued with no shared record of who entered which area." },
        { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M8 7h8M8 11h3\"/><circle cx=\"15\" cy=\"15\" r=\"2\"/>", title: "Room Conditions Checked on Site", text: "Temperature, humidity and leaks are only noticed when someone inspects the area." },
        { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/><path d=\"M9 15h6\"/>", title: "No Visibility into Room Usage", text: "Meeting rooms and desks are booked with no data on how often they are actually used." },
        { icon: "<rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>", title: "Disconnected Building Systems", text: "Every building system runs on its own panel with no shared operating dashboard." }
      ],
    },
    {
      id: "insights",
      type: "grid",
      tint: true,
      head: {
        tag: "Data & insights",
        heading: "Turning Building Sensor\nData into Decisions",
        highlightLast: 3,
        subhead: "Sensor data from IoT buildings helps facility teams track energy use, equipment condition and space usage. IoT-connected buildings also keep past readings available for audits and seasonal comparisons.",
      },
      items: [
        { icon: "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>", title: "Energy Benchmarking", description: "Energy use is compared over time to identify unusual consumption early." },
        { icon: "<path d=\"M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 1-2-2z\"/>", title: "Predictive Maintenance Alerts", description: "Equipment data helps teams spot early signs of wear before a breakdown affects operations." },
        { icon: "<path d=\"M3 17l6-6 4 4 8-8\"/><path d=\"M15 7h6v6\"/>", title: "Occupancy Trend Reports", description: "Space usage data shows which floors or rooms stay underused over time." },
        { icon: "<path d=\"M6 3h9l4 4v14H6z\"/><path d=\"M14 3v5h5M9 13l2 2 4-4\"/>", title: "Compliance-Ready Records", description: "Access and environmental logs are stored to support audits and reporting needs." },
        { icon: "<path d=\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>", title: "Custom Alerts & Notifications", description: "Threshold-based alerts flag unusual temperature, access or equipment activity." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", title: "Historical Performance Data", description: "Past sensor readings help teams compare performance across different seasons." }
      ],
    },
    {
      id: "approach",
      type: "steps",
      plain: true,
      head: {
        tag: "Our approach",
        heading: "How We Handle\nIoT Integration Projects",
        highlightLast: 3,
        subhead: "Our rollout adds smart sensors to existing equipment, with work scheduled to limit interruptions to your operations.",
      },
      items: [
        { number: "01", title: "Consultation & Assessment", description: "We review business goals and site infrastructure before recommending an approach." },
        { number: "02", title: "Solution Design", description: "A secure IoT architecture is mapped around the specific needs of your building." },
        { number: "03", title: "Implementation & Deployment", description: "Devices and gateways are installed with minimal disruption to ongoing operations." },
        { number: "04", title: "Quality Assurance & Optimization", description: "Each system is tested and fine-tuned before it goes live." },
        { number: "05", title: "Training & Handover", description: "The facilities team is trained to operate and manage the new IoT setup with ease." },
        { number: "06", title: "Ongoing Support (AMC)", description: "Monitoring and support are available after handover under an optional AMC plan.", links: [{ text: "optional AMC plan", href: "/it-amc-dubai" }] }
      ],
    },
    {
      id: "before-after",
      type: "table",
      head: {
        tag: "Before & after IoT",
        heading: "How IoT Changes\nDaily Building Operations",
        highlightLast: 3,
        subhead: "A side-by-side look at daily operations before and after a move to IoT integrated automated building systems.",
      },
      label: "Building operations before and after IoT",
      columns: ["Area of Operation", "Traditional", "IoT-Enabled"],
      rows: [
        { label: "Temperature control", cells: ["Adjusted manually room by room", "Adjusts automatically as rooms fill or empty"] },
        { label: "Lighting", cells: ["Often stays on after people leave", "Responds to movement and natural light levels"] },
        { label: "Access records", cells: ["Logged on paper or spreadsheets", "Logged automatically in one digital system"] },
        { label: "Environmental monitoring", cells: ["Checked in person during site rounds", "Live conditions and alerts available remotely"] },
        { label: "Space usage", cells: ["Estimated from informal observation", "Measured continuously through occupancy sensors"] },
        { label: "System oversight", cells: ["Separate controls for each system", "Connected systems share data on a common platform"] },
        { label: "Maintenance planning", cells: ["Scheduled on a fixed calendar regardless of need", "Flagged based on actual equipment condition"] },
        { label: "Energy reporting", cells: ["Compiled manually at the end of each month", "Tracked continuously through connected meters"] }
      ],
      plainLast: true,
      accentLast: true,
    },
    {
      id: "why",
      type: "cards",
      variant: "caps",
      head: {
        tag: "Why choose us",
        heading: "IoT Systems Engineered\nto Perform at Every Scale",
        highlightLast: 4,
        subhead: "We design and install IoT systems that work with your current building infrastructure.",
      },
      items: [
        { icon: "<path d=\"M4 21V6l8-3 8 3v15\"/><path d=\"M9 21v-4h6v4M8 9h2M14 9h2M8 13h2M14 13h2\"/>", title: "Retrofit Adaptability in Existing Sites", text: "Installation methods work around legacy wiring routes and solid walls to protect finished interiors." },
        { icon: "<path d=\"M3 12l4-4 4 2 3-2 7 5-3 3-3-2-3 3-3-1z\"/>", title: "One Point of Contact Throughout", text: "One accountable partner coordinates the project and keeps responsibilities clear at each stage." },
        { icon: "<path d=\"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z\"/><path d=\"M9 3v15M15 6v15\"/>", title: "Familiar with Local Site Requirements", text: "Work schedules, site clearance and building guidelines are agreed with site management before work begins." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.5\"/>", title: "Focused on Daily Operational Value", text: "IoT for smart buildings gives clear control over energy usage and operations." },
        { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M8 8h8M8 12h8M8 16h5\"/>", title: "Documented Handover", text: "Every device, zone and setting is recorded, so your team has a full record of what is installed." },
        { icon: "<path d=\"M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0z\"/><path d=\"M12 17v5\"/>", title: "Expand Without Supplier Lock-In", text: "Open protocols let you work with other smart building solution providers later." }
      ],
    },
    {
      id: "related-services",
      type: "blocks",
      head: {
        tag: "Related services",
        heading: "Security & Network Services\nfor Connected Buildings",
        highlightLast: 3,
        subhead: "Reliable cabling, networks and security systems give IoT devices the connectivity and data they depend on.",
      },
      after: [
        {
          kind: "links",
          columns: 4,
          items: [
            { title: "Access Control Systems", text: "Limit entry to sensitive areas and keep a clear record.", href: "/access-control-systems" },
            { title: "CCTV Solutions", text: "Verify what triggered an alert before sending staff on site.", href: "/cctv-solutions" },
            { title: "Structured Cabling", text: "Connect gateways, panels and cameras over stable wiring.", href: "/structured-cabling-company" },
            { title: "Switching & Routing", text: "Separate device traffic from your main office network.", href: "/switching-and-routing-solutions" },
          ],
        },
      ],
    },
    {
      id: "faqs",
      type: "faq",
      head: { tag: "FAQs", heading: "Common Questions\non IoT Solutions", highlightLast: 3, subhead: "" },
      left: 5,
      items: [
        { question: "Can IoT sensors be added to a building without replacing the existing BMS?", answer: "Yes, most legacy BMS setups can stay in place. Protocol gateways let IoT devices communicate with BACnet- or Modbus-based controllers already installed. This keeps BMS and IoT working together without a full system replacement." },
        { question: "How long does a typical smart building IoT solutions project take?", answer: "Timelines vary by building size and system count. A single floor with HVAC and lighting automation often takes two to three weeks once equipment is on site. Larger projects that add environmental monitoring and access control can extend to a few months." },
        { question: "Does adding IoT sensors create new cybersecurity risks?", answer: "It can if devices are added without planning. In IoT-based smart buildings, sensor and controller traffic should run on a separate network segment away from general office systems. This limits exposure and controls which business systems can reach the sensor data.", links: [{ text: "a separate network segment", href: "/switching-and-routing-solutions" }] },
        { question: "Who owns the data collected by an IoT building management system?", answer: "The client retains ownership of the data collected. GS IT sets up the platform and access, but sensor readings and analytics remain the client’s property. Ownership and export options are confirmed in the project agreement before work begins." },
        { question: "Can occupancy sensors work with an existing access control system?", answer: "In most cases, yes. Occupancy sensors can feed data into an existing access control platform through a shared integration layer. With both systems connected, IoT for building management can adjust cooling and lighting to match the areas in use." },
        { question: "Is there any downtime during installation of IoT devices?", answer: "Short, planned interruptions are sometimes needed for wiring or panel work. Most sensor and gateway installations happen without shutting down HVAC or access systems entirely. Any required downtime is scheduled outside business hours where possible." },
        { question: "What is the difference between a BMS and an IoT-based building management system?", answer: "A traditional BMS controls existing equipment through wired panels and local logic. An IoT-based building management system adds wireless sensors, cloud dashboards and remote access on top of that base. The two often work together, although an IoT system can also run in buildings without a BMS." },
        { question: "Can IoT systems integrate with access control hardware from different manufacturers?", answer: "Integration depends on whether the hardware supports open protocols or an API. Many access control panels support standard protocols that allow IoT-integrated automated building systems to read status and alerts. Older proprietary panels sometimes need an additional gateway." },
        { question: "How is space utilization data collected without using cameras?", answer: "Passive infrared and desk sensors detect presence, while door-mounted infrared counters record how many people enter and leave. None of them capture images or video footage. This approach suits offices that want usage data while keeping privacy concerns to a minimum." },
        { question: "Is ongoing monitoring included after an IoT system is installed?", answer: "Standard installation projects include testing, training and handover. Ongoing monitoring and support are available separately under an AMC arrangement, with coverage based on the plan. Businesses that want this can add it after go-live.", links: [{ text: "an AMC arrangement", href: "/it-amc-dubai" }] }
      ],
    },
  ],
  contact: {
    tag: "Next step",
    heading: "Ready for a Smarter,\nMore Efficient Building?",
    text: "A brief consultation shows where IoT can improve comfort, energy use and oversight at your site.",
    steps: [
      { title: "Sensors matched to your building type", text: "" },
      { title: "Integration with existing BMS and hardware", text: "" },
      { title: "Network segmented for device security", text: "" },
      { title: "Every device logged at project close", text: "" },
    ],
    links: [
      { text: "Prefer to talk? Call " },
      { text: contactData.phone, href: contactData.phoneHref },
      { text: " or email " },
      { text: contactData.email, href: `mailto:${contactData.email}` },
      { text: "." },
    ],
    messageLabel: "What do you need to solve?",
    messagePlaceholder: "For example: we want one dashboard for cooling, lighting and access across three floors.",
    contacts: CONTACTS,
    formId: "enquiry",
    formTitle: "Book a Consultation",
    formSub: "A GS IT specialist will get in touch to discuss your building’s needs.",
    select: {
      name: "building",
      label: "Building type",
      empty: "Select",
      options: ["Office or commercial", "Hotel or hospitality", "Healthcare", "Education", "Retail", "Government", "Industrial or warehouse", "Residential community", "Other"],
    },
    fields: [
      {
        name: "interest",
        label: "Main area of interest",
        type: "select",
        show: ["consultation"],
        empty: "Select",
        options: ["HVAC and energy", "Lighting automation", "Access control", "Environmental monitoring", "Space utilization", "Full BMS integration"],
      },
    ],
    engineer: "IoT specialist",
    smallText: "We will review your request and reply with next steps.",
    submit: "Submit request",
  },
  // Schema from the SEO handoff. The GS IT ProfessionalService block is printed once by the shared layout (businessRef),
  // the WebPage image is filled in from the mobile banner by Index.tsx, and the FAQPage answers come from the visible FAQ.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${LIVE}/` },
        { "@type": "ListItem", position: 2, name: "IoT Smart Building Solutions", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: [], // filled from the visible FAQ (solutionJsonLd)
    },
  ],
};
