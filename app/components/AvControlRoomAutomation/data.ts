import { contactData, portfolioData } from "@/app/components/common/data";
import { enquiryHref, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import type { ContrastTableData } from "@/app/components/common/Sections/ContrastTable";
import type { FactorGroupsData } from "@/app/components/AvConsultingDesign/Sections/FactorGroups";
import type { ControlFlowData } from "@/app/components/common/Sections/ControlFlow";
import type { DayTimelineData } from "@/app/components/common/Sections/DayTimeline";
import type { SpaceCardsData } from "@/app/components/AvConsultingDesign/Sections/SpaceCards";
import type { ProcessOutputsData } from "@/app/components/AvConsultingDesign/Sections/ProcessOutputs";
import type { WhyCertifiedData } from "@/app/components/AvConsultingDesign/Sections/WhyCertified";

// AV control & room automation page (/av-control-room-automation)

const years = portfolioData.years;
const clients = portfolioData.clients;

// A space card: opens the form on the given tab with the space picked
// (pick: the form's space option, when the card's title differs from it)
const space = (title: string, text: string, tab = "new", linkText?: string, pick = title) => ({
  title,
  text,
  href: enquiryHref(tab, { src: `Space: ${pick}`, ...(tab === "multi" ? {} : { fields: { space_type: pick } }) }),
  ...(linkText ? { linkText } : {}),
});

// Head tags and JSON-LD live in ./seo.ts; this file holds only the visible page content.

export const bannerData: BannerData = {
  tag: "AV solutions · Dubai",
  heading: "AV Control & Room Automation \n in Dubai",
  highlightLast: 2,
  description:
    "GS IT designs and delivers AV control systems and room automation for workplaces in Dubai and across the UAE, bringing displays, cameras, audio, lighting and blinds under one control system so meetings can start on time.",
  backgroundImage: "/assets/images/av-control-room-automation/banner.webp",
  mobbanner: "/assets/images/av-control-room-automation/banner.webp",
  backgroundImageAlt: "Boardroom with a tabletop touch control panel and a wall panel with lighting, blinds and climate controls",
  buttons: [
    {
      text: "See what we automate",
      icon: "ArrowRight",
      hoverScroll: true,
      bgButton: "bg-primary",
      dark: true,
      href: "#included",
      hideUrl: true,
    },
    // outline button on the dark photo
    {
      text: "Plan your room control",
      icon: "ArrowRight",
      bgButton: "bg-primary md:bg-transparent md:!border-white/55", // phones: light banner, so a solid blue button
      hoverBg: "bg-white/10",
      dark: true,
      href: enquiryHref("new", { src: "Hero: Plan a controlled room" }),
      hideUrl: true,
    },
  ],
  points: [
    { value: `${clients}+`, desc: "Clients served" },
    { value: `${portfolioData.employees}+`, desc: "In-house experts" },
    { value: `${portfolioData.av_engineers}+`, desc: "Certified AV engineers" },
    { value: "500+", desc: "AV projects delivered" },
  ],
};

export const compareData: ContrastTableData = {
  tag: "The difference control makes",
  heading: "Same equipment,\n a better-run meeting",
  highlightLast: 3,
  subhead:
    "Separate remotes and manual setup slow meetings down. Here is how a typical day changes once conference room automation and control are in place.",
  columns: ["What changes", "Manual meeting room", "Controlled meeting room"],
  rows: [
    {
      label: "Meeting start",
      values: [
        "Cables, inputs and remotes take up the first minutes of each meeting.",
        "One touch brings up the display, audio and camera together.",
      ],
    },
    {
      label: "Room booking",
      values: [
        "Shared calendars alone leave rooms double booked or held by no-shows.",
        "Door panels show live status, stay in sync with the calendar and can release unattended bookings.",
      ],
    },
    {
      label: "Sound and sources",
      values: [
        "Volume and inputs stay however the last user left them.",
        "Saved presets restore sources, volume and camera views for each type of meeting.",
      ],
    },
    {
      label: "Lighting and climate",
      values: [
        "Lights, blinds and AC are adjusted by hand before and during the meeting.",
        "Preset scenes set lights and blinds. Cooling follows occupancy where your building system allows it.",
      ],
    },
    {
      label: "Energy use",
      values: [
        "Displays and lights often stay on after the room empties.",
        "Displays power down and lights switch off once sensors detect an empty room.",
      ],
    },
  ],
};

export const includedData: FactorGroupsData = {
  tag: "What we deliver",
  heading: "Control, automation & integration,\n scoped to each room",
  highlightLast: 4,
  subhead:
    "Meeting room automation systems are planned room by room. A huddle room may need nothing more than automatic power and input switching. A boardroom or divisible training suite needs more. We match each space to what it is used for, so you pay only for the control each room needs.",
  groups: [
    {
      label: "Room Control",
      items: [
        { title: "Touch Panels & Keypads", text: "Table and wall panels with clear, simple layouts matched to each room." },
        { title: "One-Touch Modes", text: "Present, video call and shut down modes configure the whole room in one press." },
        { title: "Any Source to Any Screen", text: "Switching and AV-over-IP send laptops, room PCs and cameras to any display." },
        { title: "Divisible Rooms", text: "Rooms that combine and split from the panel, with audio and video following." },
      ],
    },
    {
      label: "Meetings & Booking",
      items: [
        { title: "Teams, Zoom & Google Meet", text: "Calls join from the calendar invite on the room's certified touch console." },
        { title: "Cameras & Microphones", text: "Tuned beamforming microphones and cameras that track whoever is speaking." },
        { title: "Wireless & BYOD Sharing", text: "Staff and guests share a laptop wirelessly or at the table, and the display switches to it." },
        { title: "Scheduling Panels at the Door", text: "Live room status, walk-up bookings and calendar sync on panels outside each room." },
      ],
    },
    {
      label: "Automation & Environment",
      items: [
        { title: "Occupancy Sensing", text: "Rooms wake when people enter and power down after they leave." },
        { title: "Lighting Scenes", text: "Presentation, video call and meeting scenes recalled with the room mode." },
        { title: "Blinds & Shades", text: "Motorized shades lower to cut screen glare and open when the meeting ends." },
        { title: "Climate & BMS", text: "Air conditioning follows room occupancy through your BMS, where supported." },
      ],
    },
    {
      label: "Management & Monitoring",
      items: [
        { title: "Central Dashboard", text: "Status of every controlled room on one screen for your IT or facilities team." },
        { title: "Remote Help", text: "Your team can reset rooms remotely before calling out an engineer." },
        { title: "Usage Insight", text: "Usage data, where the platform supports it, helps plan meeting space." },
      ],
    },
  ],
  logos: {
    strong: "Control platforms we deliver on.",
    text: "We work with the platform your rooms already use, or recommend one when the design is still open.",
    brands: [
      { name: "Crestron", logo: "/assets/images/partners/crestron.svg" },
      { name: "Q-SYS", logo: "/assets/images/partners/q-sys.webp" },
      { name: "Extron", logo: "/assets/images/partners/extron.webp" },
      { name: "AMX", logo: "/assets/images/partners/amx.webp" },
      { name: "Biamp", logo: "/assets/images/partners/biamp.webp" },
    ],
  },
  note: {
    title: "Rooms already installed but hard to use?",
    text: "Displays, cameras and switchers already in place can usually be connected to a new control system. We recommend replacing only the equipment that cannot be controlled.",
    button: { text: "Ask about upgrading", href: enquiryHref("upgrade", { src: "Included: upgrade existing rooms" }) },
  },
  // Boardroom AV, Wireless presentation and Room scheduling join this row once their pages are built
  related: {
    label: "Related services",
    links: [
      { text: "Meeting room solutions", href: "/meeting-room-solutions" },
      { text: "Video conferencing", href: "/video-conferencing-solutions" },
      { text: "AV programming", href: "/av-programming" },
      { text: "AV installation & integration", href: "/av-installation-and-integration" },
    ],
  },
};

export const flowData: ControlFlowData = {
  tag: "How it fits together",
  heading: "One processor runs the room.\n Everything else follows it.",
  highlightLast: 4,
  subhead:
    "A controlled room links triggers, a control processor that decides what happens and the devices it drives, with a management layer covering all your rooms.",
  label: "Conceptual diagram of a controlled room",
  inputs: {
    title: "Triggers",
    items: ["Touch panel or keypad", "Calendar booking", "Occupancy sensor", "Wireless or cable share", "Time schedule"],
  },
  core: {
    title: "Control Processor",
    text: "Runs the room's logic: the modes, sequences, timers and integrations programmed for that space.",
  },
  outputs: {
    title: "Devices it drives",
    items: ["Displays and projectors", "Cameras and conferencing", "Audio processor and microphones", "Lighting and blinds", "Climate and BMS interface"],
  },
  band: {
    strong: "Management layer.",
    text: "Cloud or on-premise management across all rooms for status, alerts, remote access and updates, through the platform's own management software where licensed.",
  },
  note: "Conceptual diagram. The exact devices, triggers and integrations depend on your rooms and the systems in your building. Control traffic is placed on your network to your IT team's policies, and separated from other traffic where your network requires it.",
};

export const dayData: DayTimelineData = {
  tag: "Automation in practice",
  heading: "A working day\n in an automated boardroom",
  highlightLast: 4,
  subhead:
    "The room responds to bookings, people and devices through a sequence agreed with you before programming begins.",
  steps: [
    {
      time: "Before the first meeting",
      title: "The Room Prepares Itself",
      text: "A few minutes before a booked meeting, the display, camera and audio power up and the panel shows the meeting details.",
    },
    {
      time: "People walk in",
      title: "Lights Set for the Meeting",
      text: "The occupancy sensor confirms the room is in use and recalls the meeting lighting scene.",
    },
    {
      time: "A laptop connects",
      title: "Content on Screen",
      text: "Sharing wirelessly or by cable switches the display to that source. There is no need to search for the right input.",
    },
    {
      time: "The call starts",
      title: "Camera & Audio Ready",
      text: "Joining from the room console brings up the camera, unmutes the microphones and sets volume.",
    },
    {
      time: "Presentation mode",
      title: "Blinds & Lights Adjust",
      text: "One button lowers the blinds and dims the front lights so the screen reads clearly.",
    },
    {
      time: "Room empties",
      title: "Reset to a Known State",
      text: "After the room is vacant, displays power down and every setting returns to default for the next meeting.",
    },
  ],
};

export const spacesData: SpaceCardsData = {
  tag: "Spaces we automate",
  heading: "Room control\n for every kind of space",
  highlightLast: 5,
  subhead: "The level of control follows how the space is used and who runs it. Pick a space to start your request.",
  linkText: "Plan this space",
  columns: 3,
  spaces: [
    space("Boardrooms & Executive Rooms", "Full control of AV, lighting, blinds and climate for leadership meetings.", "new", undefined, "Boardrooms and executive rooms"),
    space("Meeting & Huddle Rooms", "Rooms power up and switch inputs on their own, with calendar wake-up for booked meetings.", "new", undefined, "Meeting and huddle rooms"),
    space("Training & Divisible Rooms", "Partitioned spaces reconfigure in one step as audio, video and lighting follow the layout.", "new", undefined, "Training and divisible rooms"),
    space("Auditoriums & Town Halls", "Event presets for audio, projection, cameras and lighting, run by your events or facilities team.", "new", undefined, "Auditoriums and town halls"),
    space("Experience Centers & Lobbies", "Scheduled content, daily start and shutdown, and show sequences started from a tablet.", "new", undefined, "Experience centers and lobbies"),
    space(
      "Multi-Room & Multi-Site Estates",
      "One control standard and one management view across floors, buildings and locations.",
      "multi",
      "Plan a rollout",
      "Multiple rooms or sites",
    ),
  ],
};

export const processData: ProcessOutputsData = {
  tag: "How we deliver",
  heading: "From room brief\n to rooms your team runs",
  highlightLast: 5,
  subhead:
    "You agree how each room should behave before equipment is ordered. Each stage ends with something you can check and sign off.",
  outputLabel: "Output",
  steps: [
    {
      title: "Site Survey & Room Brief",
      text: "We review each space, its existing equipment and building systems, and agree what every room must do and who will run it.",
      output: "Agreed room functions",
    },
    {
      title: "System Design",
      text: "Our AV designers select the control platform, panels, sensors and integrations, with 2D drawings and 3D on request.",
      output: "Approved design and equipment list",
    },
    {
      title: "Supply & Installation",
      text: "Our installation team fits processors, panels, sensors and cabling, coordinated with your fit-out and IT team.",
      output: "Installed, tested hardware",
    },
    {
      title: "Programming & Integration",
      text: "Our programmers write the room logic and link calendars, lighting, blinds and building systems to it.",
      output: "Rooms behaving as agreed",
    },
    {
      title: "Commissioning & User Testing",
      text: "Modes and automations are tested on site with live Teams, Zoom and Google Meet calls. Your team then runs real meetings and we refine what they find.",
      output: "Rooms signed off by users",
    },
    {
      title: "Training & Handover",
      text: "Your team receives hands-on training and full documentation. Preventive visits and remote health checks are available through an AV AMC.",
      output: "Trained staff and documented rooms",
    },
  ],
  note: {
    text: "Keeping rooms running after handover? See our {link}.",
    link: { text: "AV annual maintenance contracts", href: "/av-annual-maintenance-contract" },
    button: { text: "Already have the hardware? See AV programming", href: "/av-programming" },
  },
};

export const whyData: WhyCertifiedData = {
  tag: "Why GS IT",
  heading: "One partner,\n specialists across AV & IT",
  highlightLast: 5,
  subhead: `Room automation depends on your network, your calendar platform and your building systems as much as on AV. GS IT has delivered across all of them in the UAE for ${years}+ years, so your control system fits the systems around it.`,
  points: [
    {
      title: "Certified",
      kicker: "AVIXA-Certified AV Engineers",
      text: "CTS and ANP certified engineers, with Crestron, AMX and Biamp credentials across our programming team.",
    },
    {
      title: "AV + IT",
      kicker: "Built for Your Network",
      text: "Control devices configured to your IT team's network and security policies.",
    },
    {
      title: "One partner",
      kicker: "One Project Plan, One Contact",
      text: "Design, installation and programming specialists work to one plan, so you are not managing several vendors.",
    },
    { title: "Dubai-based", kicker: "Local Engineers on Site", text: "Our UAE team handles installation, on-site calibration and support visits." },
    { title: "Tested", kicker: "Proven on Live Calls", text: "Rooms are signed off only after live video calls and room modes work as planned." },
    {
      title: "Documented",
      kicker: "Records for Future Upgrades",
      text: "Wiring diagrams and room programming notes make later changes faster.",
    },
  ],
  // Same badges as the AV programming page
  certs: {
    title: "Certifications & Partnerships",
    text: "Partner status held by GS IT, backed by certified engineers in AV design, programming and audio.",
    logos: [
      { src: "/assets/images/av-consulting-design/partner6.svg", alt: "Crestron Certified Integrated Partner" },
      { src: "/assets/images/av-consulting-design/partner1.svg", alt: "Certified Crestron Programmer" },
      { src: "/assets/images/av-consulting-design/partner4.svg", alt: "AMX Certified Expert (ACE)" },
      { src: "/assets/images/av-consulting-design/partner5.svg", alt: "AVIXA Certified Technology Specialist (CTS)" },
      { src: "/assets/images/av-consulting-design/partner3.svg", alt: "AVIXA Audiovisual Network Professional (ANP)" },
      { src: "/assets/images/av-consulting-design/partner2.svg", alt: "Biamp Certified Technician" },
    ],
  },
};

export const faqData = {
  tag: "FAQs",
  heading: "AV control & room automation\n questions answered",
  highlightLast: 2,
  faqData: [
    {
      question: "What is an AV control system?",
      answer: "An AV control system is a processor and user interface, usually a touch panel, that operates all the AV equipment in a room together. Instead of separate remotes for the display, camera and audio, users pick a mode such as present or video call and the system sets every device for it.",
    },
    {
      question: "How is conference room automation different from a video conferencing setup?",
      answer: "A video conferencing setup covers the camera, microphones and platform used to run a call. Conference room automation adds a control system on top, so one panel also manages displays, sources, lighting, blinds and climate, with booking handled on the door panels. The call works the same, but the whole room starts, runs and shuts down without anyone adjusting separate devices.",
      links: [{ text: "video conferencing setup", href: "/video-conferencing-solutions" }],
    },
    {
      question: "Can existing AV hardware be reused with a new control system?",
      answer: "Yes, in most cases. Displays, speakers, cameras and switchers that offer a network, serial or IR control connection can usually be brought under a new control system. We assess existing hardware during the site survey, keep what still meets the room's needs and only recommend replacing equipment that cannot be controlled.",
    },
    {
      question: "Does room control work with Teams, Zoom and Google Meet?",
      answer: "Yes. Certified Teams, Zoom and Google Meet room systems run the call from their own console, while the control system powers the room up and sets it for the meeting. Calls can be joined straight from the calendar invite.",
    },
    {
      question: "Can AV control link to our lighting, blinds and air conditioning?",
      answer: "Yes, where those systems offer a compatible control interface. We check what your lighting, blinds and building management systems support during the site survey, then agree which functions are linked to the room's control panel and automation.",
    },
    {
      question: "Which control platforms do you work with?",
      answer: "We deliver control and automation on Crestron, Q-SYS, Extron, AMX and Biamp. If your rooms already use one of these, we usually build on it. For new rooms, we recommend a platform based on room size, integrations and how you want to manage rooms centrally.",
    },
    {
      question: "Do automated meeting rooms need a dedicated IT team?",
      answer: "No. Once tested and handed over, automated meeting rooms run day to day from the control panel and scheduling system. GS IT trains your staff at handover, and an AV annual maintenance contract is available for ongoing support.",
      links: [{ text: "automated meeting rooms", href: "/meeting-room-solutions" }, { text: "AV annual maintenance contract", href: "/av-annual-maintenance-contract" }],
    },
    {
      question: "Can we monitor all our rooms from one place?",
      answer: "Yes, on platforms that offer central management. Your IT or facilities team can see room status, receive alerts and reset rooms remotely. We set this up during commissioning and hand it over to your team.",
    },
    {
      question: "How long does it take to install and program a meeting room control system?",
      answer: "It depends on the number of rooms and how much each one integrates. A single standard room is the quickest. Boardrooms and multi-room projects take longer because they involve more cabling, signal distribution, camera positioning and integration testing. You receive a project timeline once room count and scope are confirmed at the design stage.",
    },
    {
      question: "What affects the cost of AV control and room automation?",
      answer: "Cost depends mainly on room size, the devices the control system runs, how much hardware can be reused, the building systems integrated and the number of rooms. A huddle room needs far less than a full boardroom, and each room is scoped after a site survey.",
    },
  ],
};

const spaces = [
  "Boardrooms and executive rooms",
  "Meeting and huddle rooms",
  "Training and divisible rooms",
  "Auditoriums and town halls",
  "Experience centers and lobbies",
];

export const ctaData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Bring control & automation\n to your meeting rooms",
  highlightLast: 4,
  steps: [
    "Share details of your rooms and how they are used.",
    "Our AV team reviews your spaces, equipment and building systems.",
    "You receive a proposal with the control scope, design and timeline.",
  ],
  ticks: ["On-site room assessment", "Room-by-room rollout plan", "Clear scope before installation"],
  ticksAfterSteps: true,
  glance: {
    strong: "AV control and room automation in Dubai",
    text: `· ${clients}+ UAE clients · ${years}+ years. Design, installation, programming and support from one accountable partner.`,
  },
  legend: "What do you need?",
  tabs: [
    { value: "new", label: "New rooms", title: "Plan Control for New Rooms", pickName: "New rooms", doneName: "room control" },
    { value: "upgrade", label: "Upgrade existing rooms", title: "Upgrade Control in Existing Rooms", pickName: "Upgrade existing rooms", doneName: "upgrade" },
    { value: "multi", label: "Multiple rooms or sites", title: "Plan Control Across Rooms or Sites", pickName: "Multiple rooms or sites", doneName: "multi-room" },
    { value: "expert", label: "Talk to an AV engineer", title: "Talk to an AV Engineer", pickName: "Talk to an AV engineer", doneName: "consultation" },
  ],
  fields: [
    { name: "space_type", label: "Type of space", type: "select", show: ["new", "upgrade", "multi"], full: true, halfIn: ["multi"], empty: "Not sure yet", options: spaces },
    { name: "project_type", label: "Project type", type: "select", show: ["multi"], noEmpty: true, options: ["New rooms", "Upgrade existing rooms"] },
    {
      name: "control_scope",
      label: "What should the system control?",
      type: "checks",
      show: ["new", "upgrade", "multi"],
      full: true,
      options: ["AV equipment", "Lighting", "Blinds", "Climate or BMS", "Room booking", "Central monitoring"],
    },
    {
      name: "rooms",
      label: "Number of rooms",
      type: "select",
      show: ["new", "upgrade", "multi"],
      empty: "Select",
      options: ["1", "2 to 5", "6 to 15", "16 to 50", "Over 50"],
    },
    {
      name: "control_platform",
      label: "Current control platform",
      type: "select",
      show: ["upgrade", "multi"],
      empty: "None or not sure",
      options: ["Crestron", "Q-SYS", "Extron", "AMX", "Biamp", "Other or mixed"],
    },
    { name: "sites", label: "Number of locations", type: "number", show: ["multi"], placeholder: "2" },
    {
      name: "timeline",
      label: "Target completion",
      type: "select",
      show: ["new", "upgrade", "multi"],
      empty: "Not fixed yet",
      options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Over 6 months"],
    },
    {
      name: "current_setup",
      label: "What frustrates people in these rooms today?",
      type: "textarea",
      show: ["upgrade"],
      full: true,
      placeholder: "e.g. Three remotes per room, displays left on overnight, calls slow to start",
    },
  ],
  initial: { control_scope: "AV equipment", project_type: "New rooms" },
  linkFields: ["space_type"],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Location, building systems, meeting platform",
  page: "av-control-room-automation",
  formKey: "service_tabbed_enquiry",
  endpoint: "/api/lets-talk",
  submitText: "Submit request",
  sendingText: "Sending…",
  smallText: "A GS IT AV specialist will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "AV specialist",
  againText: "Send another request",
};
