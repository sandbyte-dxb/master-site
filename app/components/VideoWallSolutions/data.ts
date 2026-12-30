 import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "VIDEO WALL DISPLAYS · DUBAI & UAE ",
  heading: "Video Wall Solutions: \n Panels That Read as One Screen",
  highlightLast: 6,
  description:
    "GS IT delivers video wall solutions for indoor spaces and outdoor facades across the UAE, handling display sourcing, signal processing, and full installation under a single contract.",
  backgroundImage:
    "/assets/images/videowall-solutions/video-wall-solutions-hero.jpg",
  mobbanner:
    "/assets/images/videowall-solutions/video-wall-solutions-hero-mobile.jpg",
  backgroundImageAlt:
    "Hotel guest checking a phone in front of a lobby video wall showing weather and wayfinding information",
  points: [
    {
      value: `${portfolioData.years}+ years`,
      desc: "Delivering AV and IT projects across the UAE",
    },
    { value: `0.7 mm`, desc: "Fine-pitch LED options for close viewing" },
    { value: `24/7`, desc: "Panels rated for continuous use" },
    { value: `4K/8K`, desc: "Playback through the wall processor" },
  ],
  buttons: [
    {
      text: "See what we offer",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#walls",
      hideUrl: true,
    },

    {
      text: "Book a consultation ",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#contact",
      hideUrl: true,
    },
  ],
};


 export const overviewData = {
  tag: "Overview",
  heading: "Advanced Video Walls \n Precision-Fitted to Your Venue ",
  highlightLast: 4 ,
  subhead:
    "GS IT provides video wall solutions focused on precise planning, complete accountability, and easy maintenance.",
 items: [
  {
    type: "card",
    icon: "Palette",
    title: "Custom Survey-Led Design",
    description: "We measure the room, viewing distances and sources first, then size the wall, pixel pitch and layout to fit.",
  },
  {
    type: "card",
    icon: "/assets/images/icons/usershield.svg",
    title: "One Point of Contact",
    description: "You have one contact for the project, while our AV, cabling and network specialists each do their part.",
  },
  {
    type: "image",
    image: "/assets/images/videowall-solutions/overview1.jpeg",
    alt: "Sports broadcast feeds tiled across a large video wall seen from a viewing gallery",
    title: "",
  },
  {
    type: "image",
    image: "/assets/images/videowall-solutions/overview22.jpeg",
    alt: "Large LED screen on a building facade showing a falcon artwork above a rooftop terrace",
    title: "",
  },
  {
    type: "card",
    icon: "HardDrive",
    title: "Displays & Network Under One Contract",
    description: "GS IT handles the display hardware and the network behind it, which avoids disputes between separate vendors.",
  },
  {
    type: "card",
    icon: "Columns3Cog",
    title: "Maintenance-First Panel Setup",
    description: "Built-in service clearance lets engineers swap individual panels easily without dismantling the whole array.",
  },
],
};


// "Video Wall Types": tabs for each wall technology, photo beside its spec cards
export const wallTypesData = {
  tag: "Video Wall Types",
  heading: "The Right Technology \nfor How the Wall Is Used",
  highlightLast: 6,
  subhead: "LED and LCD each win in different rooms. We recommend on viewing distance, hours of use and content, not on what is easiest to supply.",
  specLabels: { wall: "Best for", vc: "Viewing distance", ctl: "Seams", int: "Watch for" },
  button: { text: "Discuss this wall type", href: "#contact", hideUrl: true },
  rooms: [
    {
      tab: "Fine-Pitch LED",
      image: "/assets/images/videowall-solutions/wall-fine-pitch-led.jpg",
      who: "LED video wall",
      title: "Fine-Pitch LED",
      lead: "Tiles join into one large, bright canvas with very small gaps. The strongest choice for big walls, mixed lighting and wide seating.",
      wall: "Large walls in control rooms, lobbies and boardrooms",
      vc: "Close to far; set by pixel pitch",
      ctl: "Near gap-free across the wall",
      int: "Higher upfront cost than LCD at small sizes",
    },
    {
      tab: "LCD Video Wall",
      image: "/assets/images/videowall-solutions/wall-lcd.jpg",
      who: "LCD video wall",
      title: "Narrow-Bezel LCD",
      lead: "Rated tiles built for long hours. A practical choice for smaller walls and rooms where operators sit closer.",
      wall: "Monitoring rooms and smaller walls",
      vc: "Mid to close range",
      ctl: "Thin bezel lines between tiles",
      int: "Bezel lines cut through small text and faces",
    },
    {
      tab: "Curved & Custom LED",
      image: "/assets/images/videowall-solutions/wall-curved-led.jpg",
      who: "Custom LED",
      title: "Curved & Custom LED",
      lead: "LED cabinets shaped around columns, curves and unusual rooms. Built when the wall is part of the architecture.",
      wall: "Experience centers, showrooms and feature walls",
      vc: "Set by design and content",
      ctl: "Near gap-free, with shaped edges",
      int: "Needs early coordination with the fit-out team",
    },
    {
      tab: "Outdoor LED",
      image: "/assets/images/videowall-solutions/wall-outdoor-led.jpg",
      who: "Outdoor LED",
      title: "Outdoor LED",
      lead: "Weather-rated LED for facades, entrances and open venues, built bright enough to be read in daylight.",
      wall: "Building facades, entrances and venue exteriors",
      vc: "Often longer, set by pixel pitch",
      ctl: "Near gap-free across the wall",
      int: "Needs a weather rating plus structure and power planning",
    },
  ],
};

const VW = "/assets/images/videowall-solutions";

// "Where Video Walls Work": photo cards for each kind of room
export const usesData = {
  tag: "Where Video Walls Work",
  heading: "Built for the Room, \nNot the Brochure",
  highlightLast: 3,
  subhead: "The same wall behaves very differently in a 24/7 control room and a hotel lobby. Here is where we install them.",
  items: [
    { id: "control", image: `${VW}/use-command.jpg`, title: "Control & Command Rooms", description: "NOC, facilities and utility monitoring rooms that watch many sources at once." },
    { id: "security", image: `${VW}/use-security.jpg`, title: "Security Operations", description: "CCTV and VMS feeds on a wall that the whole team can read." },
    { id: "crisis", image: `${VW}/use-crisis.jpeg`, title: "Crisis & Emergency Rooms", description: "Live feeds, maps and conferencing on one wall for response teams." },
    { id: "boardroom", image: `${VW}/use-boardroom.jpg`, title: "Boardrooms & Executive Conferencing", description: "Large-format displays for meetings and calls with remote leadership, with content that is easy to share." },
    { id: "outdoor", image: `${VW}/wall-outdoor-led.jpg`, title: "Outdoor Billboards & Facades", description: "Weather-rated LED for billboards, building facades and open venues, bright enough to read in daylight." },
    { id: "heritage", image: `${VW}/use-heritage.jpg`, title: "Cultural Tourism & Exhibition Displays", description: "Large and curved LED for museums, heritage sites and exhibitions, so visitors see the story at scale." },
    { id: "broadcast", image: `${VW}/use-newsroom.jpg`, title: "Broadcasting", description: "Studio backdrops, control rooms and live event stages, where picture quality shows on camera." },
    { id: "religious", image: `${VW}/use-mosque.jpg`, title: "Religious Sites", description: "Large displays for places of worship, showing prayer times, community notices and wayfinding for visitors." },
  ],
};

const card = (n: string, title: string, description: string) => ({
  id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  titleLine1: title,
  titleLine2: "",
  description,
  image: `${VW}/component-${n}.jpg`,
  highlighted: false,
});

// "Technical Components": four tabs of photo cards (no links)
export const componentsData = {
  tag: "Technical Components",
  heading: "Displays, Processing & Control \nUnder One Contract",
  highlightLast: 3,
  subhead: "GS IT supplies and connects the whole system, which saves you from coordinating separate AV, cabling and network suppliers.",
  cardData: [
    { id: "displays", label: "Displays", cards: [
      card("01", "Fine-Pitch LED", "Near gap-free picture with high brightness and wide viewing angles."),
      card("02", "Narrow-Bezel LCD", "Rated tiles for continuous monitoring rooms."),
      card("03", "Curved & Custom Builds", "Walls shaped to the architecture of the room."),
      card("04", "Operator Displays", "Desk screens for the people who drive the wall."),
    ] },
    { id: "processing", label: "Processing", cards: [
      card("05", "Wall Controllers", "Any source, any window, saved as layouts."),
      card("06", "AV over IP Encoding & Decoding", "Sources encoded onto the network and decoded to the wall, without a matrix per source."),
      card("07", "Media Servers", "Playback of large, high-resolution content across the wall."),
      card("08", "Content Management", "Schedules and playlists for walls that show content all day."),
    ] },
    { id: "control", label: "Control & Distribution", cards: [
      card("09", "Touch Panel Control", "Wall, sources, audio and calls from one panel."),
      card("10", "Matrix Switching", "Route any input to any display instantly."),
      card("11", "Conferencing", "Teams, Zoom or Webex joined in one touch."),
      card("12", "Saved Scenes", "One press sets the wall for each use."),
    ] },
    { id: "infrastructure", label: "Infrastructure", cards: [
      card("13", "Structured Cabling", "ANSI/TIA-standard cabling, Fluke tested."),
      card("14", "Separate Wall Network", "Wall traffic kept off the office network through switching and routing."),
      card("15", "Power & UPS", "Clean, protected power for the wall and its rack."),
      card("16", "Mounting", "Rigid frames and brackets with front or rear service access."),
    ] },
  ],
};

// "How It Works": verbs beside the signal-flow diagram
export const howItWorksData = {
  tag: "How It Works",
  heading: "From Source to Screen. \nOne Signal Path.",
  highlightLast: 3,
  subhead: "Every source reaches the wall through one processor and one control system, over cabling and a network built for video.",
  verbs: [
    { title: "Sources", text: "Cameras, dashboards, maps, media, video calls and laptops." },
    { title: "Processing", text: "A wall processor places any source in any window and saves the layout." },
    { title: "Outputs", text: "The video wall, operator screens and conferencing, run from one touch panel." },
    { title: "Underneath", text: "Fluke-tested cabling and a wall network kept separate from the office network." },
  ],
  flow: {
    title: "How a video wall is wired",
    label: "Signal flow",
    sources: ["CCTV / VMS feeds", "Dashboards & apps", "Maps & GIS", "Media & signage", "Video calls", "Laptops & PCs"],
    outputs: { wall: "Video wall", operator: "Operator screens", vc: "Video conferencing", vcSub: ["Remote teams and", "presenters"] },
    network: ["Separate wall network", "Fluke-tested cabling"],
  },
};

const P = "/assets/images/partners";
const C = "/assets/images/crisis-room-av-solutions";
// "Technology Partners & Certifications": brand groups, then the engineers' certification badges
export const partnersData = {
  tag: "Technology Partners & Certifications",
  heading: "Proven Platforms. \nCertified Hands.",
  highlightLast: 2,
  subhead: "We specify from brands built for long hours and large formats, chosen for your room and your existing systems, and installed by trained engineers.",
  groups: [
    { title: "Displays & LED", brands: [
      { name: "Absen", logo: `${P}/absen.png` }, { name: "Barco", logo: `${C}/partner3.svg` }, { name: "Samsung", logo: `${P}/samsung.webp` },
      { name: "LG", logo: `${P}/lg.webp` }, { name: "Sharp NEC", logo: `${P}/sharp-nec.webp` }, { name: "Sony", logo: `${P}/sony.webp` },
    ] },
    { title: "Wall Processing & Management", brands: [
      { name: "Barco", logo: `${C}/partner3.svg` }, { name: "Polywall", logo: `${C}/partner1.svg` }, { name: "VuWall by Panoptec", logo: `${C}/partner5.svg` },
    ] },
    { title: "Control & Signal Distribution", brands: [
      { name: "Crestron", logo: `${P}/crestron.svg` }, { name: "Extron", logo: `${P}/extron.webp` }, { name: "Q-SYS", logo: `${P}/q-sys.webp` },
      { name: "AMX", logo: `${P}/amx.webp` }, { name: "Kramer", logo: `${P}/kramer.webp` },
    ] },
    { title: "Audio & Conferencing", brands: [
      { name: "Shure", logo: `${P}/shure.svg` }, { name: "Biamp", logo: `${P}/biamp.webp` }, { name: "Cisco", logo: `${P}/cisco.svg` }
    ] },
  ],
  certs: {
    title: "Certified Engineers",
    text: "The certifications our engineers hold, across AV design, control programming and audio.",
    items: [
      { name: "AMX Certified Expert (ACE)", image: `${VW}/cert-amx.jpg` },
      { name: "AVIXA ANP", image: `${VW}/cert-avixa-anp.png` },
      { name: "AVIXA Certified Technology Specialist", image: `${VW}/cert-avixa-cts.png` },
      { name: "Biamp Certified Technician", image: `${VW}/cert-biamp.jpg` },
      { name: "Certified Crestron Programmer", image: `${VW}/cert-crestron.jpg` },
    ],
  },
};

// "Deployment Procedure": six stages, two of them gated on your approval
export const deploymentData = {
  tag: "Deployment Procedure",
  heading: "Your Approval Before Ordering \n& Again at Handover",
  highlightLast: 4,
  subhead: "You approve the design and see the display before anything is ordered, and you approve the wall after commissioning.",
  hideStageTotal: true, // "Stage 01" instead of "Stage 01 of 06"
  labels: { list: "What happens", you: "Your involvement", out: "Output of this stage", time: "Typical duration" },
  nav: { prev: "← Previous", next: "Next stage →" },
  stages: [
    { title: "Assess", summary: "Room, sources and content", lead: "We start with the room, the content and the people who watch the wall. Everything that follows is sized to what we find here.",
      list: ["Room dimensions, seating and viewing distances measured", "Sources that must reach the wall listed", "Existing displays, cabling and network reviewed", "Power and wall structure conditions checked", "Operators and remote participants identified"],
      you: "A walkthrough with your operations, facilities and IT contacts", out: "Assessment report and a scoped recommendation", time: "Usually one or two site visits" },
    { title: "Design & Demo", gate: "Your approval", summary: "Layouts, signal flow, on-site demo", lead: "We turn the assessment into a design and show you the display at your site.",
      list: ["Wall size and pixel pitch set from the viewing distance", "Layouts drafted for each use", "Signal flow and system schematic issued", "On-site device demo at your premises", "Network, power and mounting agreed with IT and fit-out teams"],
      you: "Review the design, see the demo and approve both.", out: "Approved design pack and final bill of materials", time: "Moves at the pace of design approvals" },
    { title: "Build & Program", summary: "Rack built and tested off site", lead: "The rack is built, wired and programmed in our workshop, so faults are found there, not in your room.",
      list: ["Equipment ordered against the approved bill of materials", "Rack assembled, wired and labeled off site", "Devices powered up and firmware updated", "Control code and saved scenes written", "Bench test of every source and output"],
      you: "None needed. We share progress and delivery dates.", out: "Tested rack, ready for site", time: "Depends on equipment lead times" },
    { title: "Integrate", summary: "Install the wall, connect sources", lead: "We install alongside your fit-out contractors and connect the wall to the systems you already run.",
      list: ["Cabling run and certified to ANSI/TIA standards", "Wall frame and display tiles mounted and aligned", "Pre-built rack and control positions installed", "Cameras, dashboards and other sources connected", "Wall network separated from the office network through switching and routing"],
      you: "Site access and coordination with your IT team", out: "All hardware installed and connected", time: "Depends on wall size" },
    { title: "Commission", summary: "Calibrate, tune and test", lead: "This is where the wall is tuned and proven, source by source and layout by layout.",
      list: ["Brightness and color calibrated across tiles", "Every layout checked against the approved design", "Conferencing tested on your chosen platforms", "Failover and power behavior tested", "Scenes refined with your operators"],
      you: "Operators and IT available for testing", out: "A calibrated, fully working wall", time: "Usually several days on site" },
    { title: "Handover", gate: "Your approval", summary: "Training, then approval", lead: "Your team is trained and signs off the wall before we call the project complete.",
      list: ["Operators trained on layouts and the touch panel", "IT team trained on admin and first-line checks", "Every layout and source checked on an approved checklist", "Snagging items closed out", "Full handover pack delivered"],
      you: "Attend training and approve the wall", out: "Approved handover and complete documentation", time: "Usually one to two days" },
  ],
};

const row = (pt: string, px: string, icon: string, st: string, sx: string) => ({ problem: { title: pt, text: px }, solution: { icon, title: st, text: sx } });
// "Problem & Our Solution"
export const problemsData = {
  tag: "Problem & Our Solution",
  heading: "Where Video Walls \nDisappoint",
  highlightLast: 1,
  subhead: "Most video wall problems show up after installation, not on the quote. Here is what goes wrong, and how we plan for it.",
  problemLabel: "Common problems",
  solutionLabel: "How we solve them",
  rows: [
    row("Poor visibility from certain angles", "Some seats see washed-out color, glare or a dim picture because of the viewing angle, room lighting or wall height.", "Eye", "Viewing angles checked first", "We review seating positions, lighting and wall height at design stage, then show you the display on site before you commit."),
    row("Visible seams and mismatched tiles", "Tiles differ in color or brightness, or bezel lines cut across faces and small text.", "LayoutGrid", "Calibrated across tiles", "Brightness and color are calibrated across the wall at commissioning, and the right display type is chosen for your content."),
    row("Sources do not show up", "The wall works with a laptop, but not the cameras, dashboards or video calls the team actually needs.", "Cable", "Every source planned in", "We list every source in the assessment, test it on the processor and integrate it before handover."),
    row("Video traffic slows the network", "Streams from many sources load the office network and slow down other systems.", "Network", "Separate wall network", "The wall runs on its own network segment, kept apart from your office network and agreed with your IT team."),
    row("Difficult for end users to operate", "Routing sources and changing layouts needs a technician, so the wall sits unused when the specialist is away.", "TabletSmartphone", "Simple control for your team", "A touch panel with saved scenes, and where needed custom software from our Digital team integrated with the wall system, so staff use buttons they understand."),
    row("Weak mounting and power", "A wall hung on the wrong frame, or fed by unprotected power, fails early or drifts out of alignment.", "PlugZap", "Infrastructure designed first", "Power, containment, mounting structure and service access are agreed with your fit-out team before install."),
    row("No support after handover", "A fault appears, and the vendor who installed the wall is hard to reach.", "LifeBuoy", "AV AMC with an SLA", "Preventive visits, remote health checks and SLA-backed response from GS IT."),
  ],
};

export const reviewsHeader = { tag: "Client Reviews", heading: "Trusted by \n1,500+ UAE Businesses", highlightLast: 3 };

// "Why GS IT": the one-partner feature card beside six reasons
export const whyData = {
  tag: "Why GS IT",
  heading: "An AV Integrator \nThat Also Runs Your IT",
  highlightLast: 5,
  subhead: "A video wall is only as reliable as the network, cabling and power behind it. When those sit with different vendors, faults fall between them. We own every layer.",
  feature: {
    title: "One partner. Every layer of the wall.",
    text: "A typical video wall project involves a display supplier, an AV integrator, a cabling contractor and a network team. With GS IT, it is one contract and one point of accountability.",
    layers: [
      { label: "Video wall, processing & control", tag: "AV" },
      { label: "Cabling, Fluke tested", tag: "ICT" },
      { label: "Switching & AV over IP", tag: "Network" },
      { label: "Content & software development", tag: "Digital" },
      { label: "AMC & SLA-backed support", tag: "Managed" },
    ],
  },
  items: [
    { title: "Sized to Your Room", description: "Pitch and wall size follow your viewing distance." },
    { title: "Existing Systems Integrated", description: "Your cameras and dashboards join without replacement." },
    { title: "Control Programmed by Us", description: "Our team writes your control code. Changes are fast." },
    { title: "Demo Before You Commit", description: "See the display in your own space before you approve the design." },
    { title: "Content Support", description: "Our Digital team can build content for the wall." },
    { title: "0–10 Minute Remote Response", description: "SLA-backed support for AMC clients during their support hours." },
  ],
};

// "AV AMC"
export const amcData = {
  tag: "AV AMC",
  heading: "Looking Sharp on Day One. \nStill Looking Sharp in Year Five.",
  highlightLast: 6,
  subhead: "LED and LCD walls drift in brightness and color, and firmware ages. An AV AMC keeps the wall calibrated, updated and supported.",
  lead: {
    title: "Care that keeps the wall consistent.",
    text: "Standard and Premium plans include a written report after each on-site visit. Clients on an AMC get a remote response within 10 minutes during support hours.",
    kpis: [{ value: "0–10 min", label: "Remote response, AMC clients" }],
  },
  items: [
    { icon: "ListChecks", title: "Preventive Visits", text: "Tiles, power supplies and connections checked on schedule." },
    { icon: "Activity", title: "Remote Health Checks", text: "Regular remote checks help us find device faults early." },
    { icon: "SunMedium", title: "Recalibration", text: "Brightness and color brought back into line across tiles." },
    { icon: "RefreshCw", title: "Firmware & Updates", text: "Controllers and panels kept current and stable." },
    { icon: "LayoutDashboard", title: "Layout Changes", text: "Saved layouts adjusted as your needs change. New equipment is quoted separately." },
    { icon: "Clock", title: "SLA-Backed Response", text: "On-site visits follow the priority of the fault and the response times in your plan." },
  ],
  cta: { title: "Already have a video wall?", text: "We can take over support of an existing installation, starting with a health check of what is there today.", button: "Ask about AV AMC", href: "/av-annual-maintenance-contract" },
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions \non Video Wall Solutions",
  highlightLast: 4,
  faqData: [
    { question: "What is a video wall solution?", answer: "It combines a tiled display (LED or LCD), a processor that places sources on it, and a control system that runs it. Cabling, network and power sit underneath.", links: [{ text: "Cabling", href: "/structured-cabling-company" }] },
    { question: "LED or LCD: which should we choose?", answer: "Fine-pitch LED gives a near gap-free picture and suits larger walls and wide seating. It also works at close range with a fine enough pixel pitch, but costs more than LCD at small sizes. Narrow-bezel LCD suits smaller walls, long hours and operators who sit close, with thin lines between the tiles. We recommend one after checking your viewing distance, content and budget." },
    { question: "How big should the wall be?", answer: "It depends on how far the furthest viewer sits and how small the smallest detail is. We measure the room during the assessment and show the options in the design." },
    { question: "Can the wall show many sources at once?", answer: "Yes. A wall processor shows cameras, dashboards, maps and video calls together, in layouts you save for each use." },
    { question: "Can you integrate our existing systems?", answer: "Yes. We connect existing cameras, dashboards and conferencing platforms, so you do not replace what already works." },
    { question: "Can it be used for video calls?", answer: "Yes. Teams, Zoom or Webex can run on the wall, with cameras and microphones set up for the room.", links: [{ text: "Teams, Zoom or Webex", href: "/video-conferencing-solutions" }] },
    { question: "Can we see the display before we buy?", answer: "Yes. We arrange a display demo at your premises. Equipment is ordered only after you agree." },
    { question: "Can the wall be expanded later?", answer: "Often, yes. We plan spare capacity into processing, cabling and control. Expansion depends on the display system chosen." },
    { question: "Does GS IT handle installation end to end?", answer: "Yes. We assess, design, install, integrate, commission and train, then support the wall after handover under an AV AMC.", links: [{ text: "AV AMC", href: "/av-annual-maintenance-contract" }] },
    { question: "How do we start?", answer: "Book an assessment. Share your room, the sources you need on the wall and your existing infrastructure, and our team will recommend a design sized to your space." },
  ],
};

// Closing call to action (anchor #contact)
export const contactCtaData = {
  backgroundImage: `${VW}/cta-planning.jpeg`,
  mobbanner: `${VW}/mob-cta-planning-fade.jpg`,
  tag: "Planning a Video Wall?",
  heading: "Start With the Room and the Content. \nWe'll Size the Wall Around Them.",
  highlightLast: 0,
  description: "Tell us where the wall goes, what it needs to show and who watches it. An engineer will assess your space and come back with a design, not a catalog quote.",
  points: ["Free on-site assessment", "Existing displays and systems reviewed for reuse", "Wall sized to your viewing distance", "One contact from design to support"],
  cta: "+971 4 578 6518",
  ctaHref: "tel:+97145786518",
  ctaOutline: true, // white button, as the phone number had before
  ctaIcon: "Phone",
  // Enquiry form beside the text; same fields as the ending forms on /wireless-presentation and /bgm-solutions
  form: {
    title: "Request a Consultation",
    submitText: "Submit request",
    fields: [
      { name: "name", label: "Name", type: "text" as const, required: true, autoComplete: "name", half: true },
      { name: "company", label: "Company name", type: "text" as const, autoComplete: "organization", half: true },
      { name: "email", label: "Email", type: "email" as const, required: true, autoComplete: "email", half: true },
      { name: "phone", label: "Phone number", type: "tel" as const, required: true, autoComplete: "tel", half: true },
      { name: "message", label: "Message", type: "textarea" as const, rows: 3 },
    ],
  },
};

// "Related Services"
export const relatedData = {
  tag: "Related Services",
  heading: "Every Layer Behind the Wall. \nSame Team.",
  highlightLast: 2,
  subhead: "The services that connect to a video wall, delivered and supported by the people who built it.",
  linkLabel: "Explore",
  items: [
    { image: `${C}/usecase2.jpeg`, title: "Crisis Room AV Solutions", text: "Video walls, conferencing and control for response teams.", href: "/crisis-room-av-solutions" },
    { image: `${C}/usecase6.jpeg`, title: "Boardroom AV", text: "Executive rooms with large-format displays and one-touch control.", href: "/boardroom-av-solutions" },
    { image: `${C}/usecase4.jpeg`, title: "Meeting Room Solutions", text: "The same simple control across your meeting rooms.", href: "/meeting-room-solutions" },
    { image: `${C}/usecase1.jpeg`, title: "Video Conferencing", text: "Reliable calls in every room that has a screen.", href: "/video-conferencing-solutions" },
    { image: `${C}/usecase5.jpeg`, title: "Structured Cabling", text: "ANSI/TIA-standard, Fluke-tested cabling to the rack.", href: "/structured-cabling-company" },
    { image: `${C}/usecase3.jpeg`, title: "IT AMC", text: "SLA-backed support for the network the wall depends on.", href: "/it-amc-dubai" },
  ],
};
