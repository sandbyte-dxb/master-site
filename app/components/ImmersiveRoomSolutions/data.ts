import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import type { ITArchitectureData } from "@/app/components/common/Boxgrid/GridwithImageCard";
import type { FeatureItem as TabsData } from "@/app/components/common/TabCard/TabCards";
import type { FeatureItem as IconGridData } from "@/app/components/common/IconCardGrid";
import type { ChallengesTableData } from "@/app/components/common/AvSections/ChallengesTable";
import type { WhyDataType } from "@/app/components/common/AvSections/WhyChooseUs";
import type { CategoryLogos } from "@/app/components/common/AvSections/AuthorisedPartners";
import type { DeploymentDataType } from "@/app/components/common/AvSections/DeploymentStages";
import type { FeatureItem as CtaData, CallbackFormData } from "@/app/components/common/Banner/FooterCtaWithForm";
import type { RelatedServicesData } from "@/app/components/common/AvSections/RelatedServicesSection";
import type { RunOfShowData } from "./Sections/RunOfShow";
import type { JourneyTabsData } from "./Sections/JourneyTabs";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";

// Immersive room solutions page (/immersive-room-av-solutions).
// Visible page content only: the head tags and JSON-LD are in ./seo.ts (AGENTS.md "SEO files: one per page").

export const bannerData: BannerData = {
  tag: "Immersive Room AV · Dubai & UAE",
  heading: "Immersive Room Solutions in Dubai",
  highlightLast: 2,
  description: "GS IT designs and installs immersive room solutions that turn walls and floors into one responsive space. Guests step into your story while your staff runs each visit via intuitive controls.",
  backgroundImage: "/assets/images/immersive-room/banner.jpeg",
  mobbanner: "/assets/images/immersive-room/20.jpeg",
  backgroundImageAlt: "Visitors standing before a purple waterfall-style projection in an immersive room",
  buttons: [
    { text: "Explore room types", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#walkthrough", hideUrl: true },
    { text: "Book a consultation", icon: "ArrowRight", hoverScroll: true, bgButton: "bg-white", dark: false, href: "#contact", hideUrl: true },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "Delivering AV & IT projects in the UAE" },
    { value: "15+", desc: "Certified AV engineers" },
    { value: "One partner", desc: "For AV, cabling, network & creative" },
    { value: "AMC support", desc: "Optional SLA-backed plans" },
  ],
};

export const overviewData: ITArchitectureData = {
  tag: "Overview",
  heading: "Rooms That Respond \n to Your Guests",
  highlightLast: 3,
  subhead: "GS IT's immersive room solutions account for the dimensions, lighting, and sound behavior of your space. Audio carries cleanly, visuals stay sharp, and staff can run the room with simple controls.",
  items: [
    {
      type: "card",
      icon: "Spotlight",
      title: "Precision-Blended Displays",
      description: "On-site color matching and edge blending unite multiple projectors into one image.",
    },
    {
      type: "card",
      icon: "Hand",
      title: "Multi-Surface Gesture & Touch Tracking",
      description: "Calibrated sensors and cameras respond quickly when visitors touch walls or cross the floor.",
    },
    { type: "image", image: "/assets/images/immersive-room/overview1.jpeg", title: "Visitors exploring an immersive room with wall projections" },
    { type: "image", image: "/assets/images/immersive-room/overview2.jpeg", title: "Visitors viewing colorful projections in an immersive room" },
    {
      type: "card",
      icon: "UserStar",
      title: "Room-Tuned Spatial Sound",
      description: "We select and position speakers around your room's exact dimensions and finishes.",
    },
    {
      type: "card",
      icon: "HardDrive",
      title: "One-Tablet Room Control",
      description: "Staff can launch sessions, switch scenes, and adjust lighting from a single control tablet.",
    },
  ],
};

export const runOfShowData: RunOfShowData = {
  tag: "Room Types",
  heading: "Pick a Starting Point \n for Your Immersive Space",
  highlightLast: 4,
  subhead: "Select a surface layout to compare its display, sensing and audio setup.",
  planLabel: "Illustrative view",
  legend: [{ label: "Live mic", color: "#114A9F" }, { label: "Live camera", color: "#4C8BE8" }, { label: "Standby", color: "#B8BFCC" }],
  specs: [
    { key: "disp", icon: "Image", title: "Image Surfaces" },
    { key: "proj", icon: "Spotlight", title: "Projection or LED" },
    { key: "sens", icon: "Radar", title: "Sensing" },
    { key: "aud", icon: "Volume2", title: "Audio & Control" },
  ],
  fitLabel: "Typical Fit",
  segments: [
    {
      label: "Feature Wall",
      sub: "1 surface",
      image: "/assets/images/immersive-room/one.jpeg",
      alt: "Single feature wall immersive room: one large projected image in front of the visitor",
      disp: "A single wall in wide format",
      proj: "Blended projection or a <a href='/video-wall-solutions' class='font-semibold no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>fine-pitch LED wall</a>",
      sens: "Touch sensing on the wall as an option",
      aud: "Stereo sound with one-touch tablet control",
      fit: "Lobbies and brand walls in sales galleries. It adds an immersive moment to an existing space with little disruption.",
    },
    {
      label: "Corner",
      sub: "2 walls + floor",
      image: "/assets/images/immersive-room/two.jpeg",
      alt: "Corner immersive room: two projected walls and a projected floor",
      disp: "Two walls meeting at a corner plus the floor",
      proj: "Blended projectors per wall, plus overhead projection for the floor",
      sens: "Floor motion tracking with wall touch as needed",
      aud: "Four audio zones with tablet and lighting control",
      fit: "Showrooms and retail spaces that can give up only part of a room. The corner adds depth with fewer surfaces to manage.",
    },
    {
      label: "Three-Wall",
      sub: "3 walls + floor",
      image: "/assets/images/immersive-room/three.jpeg",
      alt: "Three-wall immersive room: three projected walls and a projected floor",
      disp: "Three walls and the floor",
      proj: "Blended projection, or LED walls with floor projection",
      sens: "Wall touch and floor motion from overhead sensors and cameras",
      aud: "Spatial audio across the walls with show control",
      fit: "Sales galleries and experience centers. The open fourth side makes groups easy to host and guide.",
    },
    {
      label: "Full 360°",
      sub: "4 walls + floor",
      image: "/assets/images/immersive-room/four.jpeg",
      alt: "Full 360° immersive room seen from above: four projected walls, projected floor and a concealed entry",
      disp: "All four walls and the floor with a hidden door",
      proj: "A larger blended array with camera-based alignment",
      sens: "Full-room motion tracking and multiple sensors",
      aud: "A ring of speakers with subwoofer and show control",
      fit: "Museums and flagship brand spaces. It gives the most complete effect and needs the most planning for access and cooling.",
    },
  ],
  features: [
    { title: "Real estate", text: "Sales galleries" },
    { title: "Brands", text: "Experience centers" },
    { title: "Culture", text: "Museums & visitor centers" },
    { title: "Education", text: "Immersive classrooms" },
    { title: "Healthcare", text: "Sensory & wellness rooms" },
    { title: "Corporate", text: "Executive briefing centers" },
  ],
  rules: [
    { title: "Ambient Light", text: "Daylight and bright spaces reduce projection contrast, favoring LED or blackout control." },
    { title: "Throw Distance", text: "Room depth and image width set the lens choice. Short-throw lenses help reduce visitor shadows." },
    { title: "Ceiling Height", text: "Overhead sensors, cameras and floor projection need verified clearance heights prior to design." },
  ],
  cta: {
    title: "Not sure which layout suits your space?",
    description: "Share your floor plan and intended visitor experience, and we will outline the best layout options.",
    button: "Talk to an AV specialist",
    href: "#contact",
    hideUrl: true,
  },
};

export const equipmentData: TabsData = {
  tag: "What We Deliver",
  heading: "Image, Sound & Sensing \n Brought Together by Specialists",
  highlightLast: 4,
  subhead: "Our immersive room solutions combine visuals, sound and interaction with the control and network systems that keep the room running.",
  cardData: [
    {
      id: "audio-qa",
      label: "Image & Projection",
      cards: [
        {
          titleLine1: "Laser Projection",
          titleLine2: "",
          description: "Bright and low-maintenance projectors sized per wall.",
          image: "/assets/images/immersive-room/ip1.jpeg",
        },
        {
          titleLine1: "Fine-Pitch LED",
          titleLine2: "",
          description: "Direct-view panels that stay clear in daylit spaces.",
          image: "/assets/images/immersive-room/ip2.jpeg",
        },
        {
          titleLine1: "Blending & Warping",
          titleLine2: "",
          description: "Overlaps and curved surfaces merged into one picture.",
          image: "/assets/images/immersive-room/ip3.jpeg",
        },
        {
          titleLine1: "Floor Projection",
          titleLine2: "",
          description: "Overhead projectors turn the floor into a canvas.",
          image: "/assets/images/immersive-room/ip4.jpeg",
        },
      ],
    },
    {
      id: "cameras-streaming",
      label: "Interaction & Sound",
      cards: [
        {
          titleLine1: "Touch & Motion Sensing",
          titleLine2: "",
          description: "Depth cameras and LiDAR sensors read touch and movement as input.",
          image: "/assets/images/immersive-room/is1.jpeg",
        },
        {
          titleLine1: "Spatial Audio",
          titleLine2: "",
          description: "Zoned speakers that move sound along with the image.",
          image: "/assets/images/immersive-room/is2.jpeg",
        },
        {
          titleLine1: "Media Servers",
          titleLine2: "",
          description: "Synchronized playback across the outputs in a room.",
          image: "/assets/images/immersive-room/is3.jpeg",
        },
        {
          titleLine1: "Content Creation & Mapping",
          titleLine2: "",
          description: "Content produced and mapped to the exact room canvas.",
          image: "/assets/images/immersive-room/is4.jpeg",
        },
      ],
    },
    {
      id: "screens-control",
      label: "Control & Infrastructure",
      cards: [
        {
          titleLine1: "Show Control",
          titleLine2: "",
          description: "One tablet starts, switches and ends every scene.",
          image: "/assets/images/immersive-room/ci1.jpeg",
        },
        {
          titleLine1: "Lighting & Blinds",
          titleLine2: "",
          description: "Room light set automatically for each scene.",
          image: "/assets/images/immersive-room/ci2.jpeg",
        },
        {
          titleLine1: "Cabling & AVoIP",
          titleLine2: "",
          description: "ANSI/TIA-standard cabling, Fluke tested and ready for AV-over-IP signals.",
          image: "/assets/images/immersive-room/ci3.jpeg",
        },
        {
          titleLine1: "Network, Power & Cooling",
          titleLine2: "",
          description: "Segmented AV network with UPS backup and coordinated cooling.",
          image: "/assets/images/immersive-room/ci4.jpeg",
        },
      ],
    },
  ],
};

export const formatsData: IconGridData = {
  tag: "Core Capabilities",
  heading: "Everyday Control & \n Visitor Engagement",
  highlightLast: 2,
  subhead: "Our immersive room technology keeps content aligned and lets your staff run visits without calling in a technician.",
  servicesData: [
    { icon: "Box", title: "Real-Time 3D Tours", description: "Visitors explore a live 3D model guided from the tablet.", featured: false, href: "" },
    { icon: "WifiSync", title: "Low-Latency Tracking", description: "Visitor movement registers with minimal delay.", featured: false, href: "" },
    { icon: "Hand", title: "One-Tap Scene Control", description: "Sync video, audio, and lighting from a single tap.", featured: false, href: "" },
    {
      icon: "CalendarCheck",
      title: "Scheduled Playback",
      description: "Playlists switch automatically by schedule or campaign.",
      featured: false,
      href: "",
    },
    {
      icon: "Volume2",
      title: "Directional Audio Zoning",
      description: "Localized sound zones follow visuals across the room.",
      featured: false,
      href: "",
    },
    {
      icon: "Armchair",
      title: "Occupancy Automation",
      description: "Sensors trigger welcome loops or idle standby modes.",
      featured: false,
      href: "",
    },
    {
      icon: "MonitorCog",
      title: "Real-Time Diagnostics",
      description: "Supported devices flag faults and thermal warnings.",
      featured: false,
      href: "",
    },
    {
      icon: "ChartNoAxesCombined",
      title: "Visitor Engagement Logs",
      description: "Session counts and dwell time are logged where supported.",
      featured: false,
      href: "",
    },
  ],
  worksWith: {
    title: "Works with",
    logos: [
      { src: "/assets/images/immersive-room/ww1.svg", alt: "Unreal Engine" },
      { src: "/assets/images/immersive-room/ww2.svg", alt: "Unity" },
      { src: "/assets/images/immersive-room/ww3.svg", alt: "TouchDesigner by Derivative" },
      { src: "/assets/images/immersive-room/ww4.svg", alt: "NDI" },
      { src: "/assets/images/immersive-room/ww5.svg", alt: "Q-SYS" },
      { src: "/assets/images/immersive-room/ww6.svg", alt: "Crestron" },
    ],
  },
  footerdata: "*Our engineers calibrate touch and motion tracking on site during commissioning. Scheduling and reporting tools depend on the media server chosen for your room.",
};

export const challengesData: ChallengesTableData = {
  tag: "The Problem & Our Solution",
  heading: "Common Pitfalls & \n How We Plan for Them",
  highlightLast: 5,
  subhead: "Most issues guests notice in an immersive room trace back to early design choices that are simpler to fix before buildout.",
  problemLabel: "The Problem",
  solutionLabel: "Our Solution",
  rows: [
    {
      problem: {
        title: "Visible seams between projectors",
        text: "Overlapping projections create visible bright bands and color shifts where edges meet.",
        tagline: "Guests notice the seams first",
      },
      solution: {
        title: "Matched projectors with on-site edge blending",
        text: "We deploy identical projector models and calibrate color and blend zones on site.",
        tagline: "Guests see one continuous image",
      },
    },
    {
      problem: {
        title: "Images washed out by room light",
        text: "Uncontrolled ambient light lowers projection contrast and makes dark tones look gray.",
        tagline: "Visuals lose their impact",
      },
      solution: {
        title: "Light readings before display selection",
        text: "Site light readings guide projector brightness, blackout blinds, or LED selection.",
        tagline: "Colors stay clear in room light",
      },
    },
    {
      problem: {
        title: "Interaction lags or misfires",
        text: "Blind spots cause wall touches and floor steps to register late or in the wrong spot.",
        tagline: "Guests lose interest quickly",
      },
      solution: {
        title: "Sensor coverage mapped to each surface",
        text: "We map sensor and camera zones on your plan and tune tracking with people of varied heights.",
        tagline: "Touches register where expected",
      },
    },
    {
      problem: {
        title: "Only the installer can change content",
        text: "Simple media updates require a technician visit, leaving displays outdated for months.",
        tagline: "Visitors see old content",
      },
      solution: {
        title: "Scene & playlist control for your team",
        text: "We install simple scheduling tools and train your team to swap media at handover.",
        tagline: "Content updates on your schedule",
      },
    },
    {
      problem: {
        title: "Heat, noise & dropouts",
        text: "Enclosed projectors and servers trap heat and fan noise, risking mid-show shutdowns.",
        tagline: "Shows risk shutting down mid-visit",
      },
      solution: {
        title: "Heat load & power planned with your MEP team",
        text: "We calculate cooling and power loads early and house noisy racks outside the room.",
        tagline: "Quiet, reliable daily operation",
      },
    },
    {
      problem: {
        title: "No single owner when AV, IT or content fails",
        text: "When playback fails, each vendor blames another team's hardware or network setup.",
        tagline: "Faults stay unresolved for weeks",
      },
      solution: {
        title: "One contract covering AV, IT & content",
        text: "GS IT delivers the AV, <a href='/structured-cabling-company' class='font-semibold no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>network cabling</a>, and content integration under one agreement.",
        tagline: "One point of contact for support",
      },
    },
  ],
};

export const supportData = {
  tag: "Support After Handover",
  heading: "Ongoing Care & \n Long-Term Reliability",
  highlightLast: 2,
  subhead: "Routine maintenance addresses daily wear across your immersive AV setup and keeps performance consistent over time.",
  plan: {
    title: "Immersive AV AMC",
    description: "Get scheduled preventive visits and remote health checks under one SLA-backed contract, managed by the team who built your room.",
    rows: [
      { label: "Critical response", value: "As agreed in your SLA" },
      { label: "Preventive visits", value: "Scheduled per contract" },
      { label: "Reporting", value: "Monthly ticket summary" },
      { label: "Spares", value: "Critical spares plan agreed" },
    ],
    cta: { text: "Ask about AV AMC", href: "#contact", hideUrl: true },
  },
  items: [
    {
      icon: "/assets/images/icons/margin-vertical.svg",
      title: "Blend & Color Checks",
      description: "Alignment and color are rechecked on each visit to keep seams hidden.",
    },
    { icon: "Spotlight", title: "Light-Source Tracking", description: "Projector hours are logged to plan replacements in advance." },
    {
      icon: "Database",
      title: "Configuration Backups",
      description: "Control and audio settings are saved, which speeds up recovery after a fault.",
    },
    { icon: "FileText", title: "Content Support", description: "Our team helps load new content and checks that it plays as intended." },
    { icon: "UserStar", title: "Refresher Training", description: "New operators receive hands-on training whenever your staff changes." },
    { icon: "Scaling", title: "Room Expansion", description: "Extra surfaces or a second room can be added on the same platform." },
  ],
};

export const reviewsHeader = {
  tag: "Client Reviews",
  heading: `Trusted by \n ${portfolioFormatted.clients}+ UAE Businesses`,
  highlightLast: 3,
};

export const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "AV & IT Delivered by \n One Accountable Partner",
  highlightLast: 3,
  subhead: `With ${portfolioData.years}+ years serving UAE clients, GS IT brings proven AV and IT integration to your immersive room technology projects.`,
  feature: {
    title: "One Partner & One Contract",
    text: "An immersive project usually calls for an AV integrator and a content studio along with cabling and network contractors. GS IT covers all of them under one contract with creative production included.",
    layers: [
      { label: "Projection, LED, sensing & audio", tag: "AV" },
      { label: "Content & software development", tag: "Digital" },
      { label: "Cabling, Fluke tested", tag: "ICT" },
      { label: "Switching & segmentation", tag: "Network" },
      { label: "Optional AMC support", tag: "Managed" },
    ],
  },
  items: [
    { title: "Survey Before Pricing", description: "On-site room measurements and light tests guide every quotation." },
    { title: "Content Built or Integrated", description: "We produce the creatives in-house or integrate work from your agency." },
    { title: "Fit-Out Coordination", description: "Early planning aligns mounts and cooling with your MEP contractors." },
    { title: "Workshop-Tested Racks", description: "We stress-test all servers and playback gear in-house before delivery." },
    { title: "Engineers Based in Dubai", description: "Our engineers are dispatched from Dubai to sites across the UAE." },
    { title: "Documented Handover", description: "You receive complete show files and system drawings at handover." },
  ],
};

export const partnersHeader = {
  tag: "Our Partners",
  heading: "Proven Technology \n Behind Each Room We Deliver",
  highlightLast: 3,
  imageSrc: "/assets/images/video-conf/GS.AV.svg",
  imageAlt: "GS AV",
  rightDescription: "Our hardware choices bring together established AV brands suited to each immersive room's environment and ongoing operational needs.",
};

export const partnersCategories: CategoryLogos[] = [
  {
    id: "cameras-streaming",
    title: "Projection",
    logos: [
      { src: "/assets/images/immersive-room/p1.svg", alt: "Barco" },
      { src: "/assets/images/immersive-room/p2.svg", alt: "Epson" },
      { src: "/assets/images/immersive-room/p3.svg", alt: "BenQ" },
      { src: "/assets/images/immersive-room/p4.svg", alt: "Sony" },
      { src: "/assets/images/immersive-room/p5.svg", alt: "Sharp/NEC" },
    ],
  },
  {
    id: "audio-dsp",
    title: "LED & Display",
    logos: [
      { src: "/assets/images/video-conf/tech-partner/samsung.svg", alt: "Samsung" },
      { src: "/assets/images/video-conf/tech-partner/lg.svg", alt: "LG" },
      { src: "/assets/images/immersive-room/tp3.svg", alt: "Absen" },
      { src: "/assets/images/immersive-room/tp4.svg", alt: "Unilumin" },
    ],
  },
  {
    id: "displays-led",
    title: "Audio & DSP",
    logos: [
      { src: "/assets/images/meetingroom/tecpartner2.svg", alt: "QSC" },
      { src: "/assets/images/meetingroom/tecpartner7.svg", alt: "Biamp" },
      { src: "/assets/images/video-conf/tech-partner/yamaha.svg", alt: "Yamaha" },
      { src: "/assets/images/video-conf/tech-partner/jbl.svg", alt: "JBL by Harman" },
      { src: "/assets/images/video-conf/tech-partner/bose.svg", alt: "Bose" },
      { src: "/assets/images/immersive-room/tp6.svg", alt: "L-Acoustics" },
      { src: "/assets/images/immersive-room/tp7.svg", alt: "Audio-Technica" },
      { src: "/assets/images/immersive-room/tp8.svg", alt: "Meyer Sound" },
    ],
  },
  {
    id: "control",
    title: "Control & Signal",
    logos: [
      { src: "/assets/images/video-conf/tech-partner/crestron.svg", alt: "Crestron" },
      { src: "/assets/images/video-conf/tech-partner/q-sys.svg", alt: "Q-SYS" },
      { src: "/assets/images/video-conf/tech-partner/extron.svg", alt: "Extron" },
      { src: "/assets/images/video-conf/tech-partner/amx.svg", alt: "AMX" },
      { src: "/assets/images/video-conf/tech-partner/kramer.svg", alt: "Kramer" },
    ],
  },
  {
    id: "media-sensing",
    title: "Media Servers & Sensing",
    logos: [
      { src: "/assets/images/video-conf/tech-partner/mss1.svg", alt: "7thSense" },
      { src: "/assets/images/video-conf/tech-partner/mss2.svg", alt: "Dataton" },
      { src: "/assets/images/video-conf/tech-partner/mss3.svg", alt: "Disguise" },
      { src: "/assets/images/video-conf/tech-partner/mss4.svg", alt: "Pixera" },
      { src: "/assets/images/video-conf/tech-partner/mss5.svg", alt: "Modulo Pi" },
      { src: "/assets/images/video-conf/tech-partner/mss6.svg", alt: "Hokuyo" },
    ],
  },
];

export const certificateData = {
  title: "Certified Engineers",
  description: "The engineers who design, program and support your room hold industry and manufacturer certifications.",
};

export const deploymentData: DeploymentDataType = {
  tag: "How We Work",
  heading: "A Clear Process with \n Your Approval Built In",
  highlightLast: 4,
  subhead: "Each stage produces a defined output you can review. This keeps decisions traceable and progress visible throughout the project.",
  labels: { list: "What happens", you: "Your involvement", out: "Output of this stage", time: "Why it matters" },
  stages: [
    {
      title: "Discovery & Survey",
      summary: "Goals, space and light reviewed",
      lead: "We learn what your visitors should experience and assess how well the space can support it.",
      list: [
        "Goals, audience and visitor flow agreed",
        "Wall sizes and ceiling height measured",
        "Light readings taken at different times of the day",
        "Acoustic readings taken across the space",
        "Power and network capacity checked on site",
        "Access routes for equipment and service noted on plan",
        "Existing AV and IT equipment reviewed for reuse",
      ],
      you: "A walkthrough with your project and facilities leads",
      out: "Survey report with a recommended room type",
      time: "Design choices are based on your actual room",
    },
    {
      title: "Design & Drawings",
      summary: "Layouts, with 2D or 3D drawings as needed",
      lead: "You review and approve the room layout before we order equipment. 2D drawings come as standard, with 3D available on request.",
      list: [
        "Room layout prepared to your requirements",
        "2D drawings issued, with 3D on request",
        "Surface layout and projector throws drawn to your plan",
        "Blend zones and resolution set per surface",
        "Sensor, camera and speaker coverage plotted",
        "Fit-out, power and heat load requirements issued to your MEP and fit-out teams",
        "Rack locations and cable routes marked on drawings",
        "Final bill of materials prepared",
      ],
      you: "Share feedback on the layout and confirm the equipment list",
      out: "Approved design pack, bill of materials and quotation",
      time: "Layout issues are resolved before ordering",
      gate: "Your approval",
    },
    {
      title: "Interior Fit-Out",
      summary: "The space made ready",
      lead: "Your fit-out contractor prepares surfaces, lighting and building services to the approved design before content and hardware go in.",
      list: [
        "Fit-out requirements issued from the approved drawings",
        "Wall and floor surfaces finished for projection or LED",
        "Ceiling, blackout and acoustic treatment completed",
        "Containment, power points and mounting backing installed",
        "Ventilation provided for racks and projector positions",
        "Space checked against the requirements and confirmed ready",
      ],
      you: "Coordinate the fit-out works with us",
      out: "A space ready for content testing and installation",
      time: "Finishes suit the display and audio plan",
    },
    {
      title: "Content & Software",
      summary: "By our team, or with yours",
      lead: "Our content team develops media and software for your room's exact surfaces or works with the agency you already use.",
      list: [
        "Story, audience, and key messages are clarified upfront",
        "Storyboards shared for your review before production",
        "Canvas size and frame rate fixed in a brief",
        "Output map shared to line up content on each surface",
        "Interactive applications and custom software built and tested",
        "Agency content checked against the canvas specification",
        "Test clips checked on our playback system before install",
      ],
      you: "Review storyboards and approve the final content. Your own content team can work directly with ours.",
      out: "Approved content and software built for your room",
      time: "Media and software match the room's real canvas",
      gate: "Your approval",
    },
    {
      title: "Build & Installation",
      summary: "Workshop tests, then site work",
      lead: "Equipment is prepared and tested off site, then installed in the finished room.",
      list: [
        "Media servers and control tested in our workshop first",
        "Cabling run through the containment prepared during fit-out",
        "Projectors and LED panels mounted to approved drawings",
        "Sensors, cameras and speakers mounted as planned",
        "Racks installed with ventilation and UPS",
        "Cabling tested to ANSI/TIA standards",
      ],
      you: "Site access and a fit-out coordination contact",
      out: "All hardware installed and connected",
      time: "Issues are found in our workshop before site work",
    },
    {
      title: "Calibration & Tuning",
      summary: "Image blending and sensor tuning",
      lead: "We align, tune and test the installed equipment until the whole room performs as designed.",
      list: [
        "Projectors aligned and warped to each surface",
        "Color and brightness matched across all the outputs",
        "Sensors and cameras calibrated with people of different heights",
        "Spatial audio tuned to the room",
        "Playback checked for sync across all outputs",
        "Network settings tested under full AV load",
        "Scenes programmed with lighting and blinds",
      ],
      you: "IT team on hand for network and security settings",
      out: "A fully calibrated and working room",
      time: "Picture, sound and sensing respond as one setup",
    },
    {
      title: "Rehearsal & Handover",
      summary: "Live runs before final sign-off",
      lead: "Your staff run real visits in the finished room before the project is signed off.",
      list: [
        "Final content loaded and reviewed on each surface",
        "Full visitor runs with your staff",
        "Each scene and sensor checked on a signed list",
        "Open punch-list items closed before sign-off",
        "Operators, marketing, and IT trained on site",
        "Show files and drawings handed over as one full pack",
      ],
      you: "Run rehearsal visits and sign off the room",
      out: "Signed handover and complete documentation",
      time: "Your staff can run visits confidently at launch",
      gate: "Your approval",
    },
  ],
  after: {
    title: "After handover",
    text: "Immersive rooms integrate edge-blended projectors, playback servers, and interactive sensors that may drift over time. An <a href='/av-annual-maintenance-contract' class='font-semibold no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>AV AMC</a> is strongly recommended to maintain optical accuracy and protect your investment.",
    button: "Learn more about AV AMC",
    href: "/av-annual-maintenance-contract",
  },
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on \n Immersive Room AV",
  highlightLast: 3,
  faqData: [
    {
      question: "How long does an immersive room in Dubai take to build?",
      answer: "The timeline for an immersive room in Dubai depends on the number of surfaces, content production, fit-out and hardware lead times. Once the design is approved, you receive a dated schedule covering each stage through to handover.",
    },
    {
      question: "Do you create the content for immersive room technology as well?",
      answer: "Yes, our in-house team produces the visual media, custom software, and interactive applications tailored to your immersive room technology. When you already have a creative agency or internal team, we coordinate directly with them from the initial brief through final testing to verify smooth playback across all room surfaces.",
    },
    {
      question: "What do you need from us before the site survey?",
      answer: "Please share a floor plan showing ceiling heights, site photos, and the goals for your immersive room. Knowing your target launch window and maximum visitor capacity also helps our engineers plan the site visit and the room layout.",
    },
    {
      question: "Projection or LED: which suits our immersive room?",
      answer: "The right choice between projection and LED comes down to ambient light and viewing distance. Projection works well in dark spaces and across floors, while fine-pitch LED handles bright rooms and close viewing. Light readings taken at your survey guide the final mix of display technology.",
      links: [{ text: "fine-pitch LED", href: "/video-wall-solutions" }],
    },
    {
      question: "What decides the hardware needed for an immersive room?",
      answer: "Surface dimensions, viewing distance and target image clarity determine the hardware specification for an immersive room. Larger walls need higher-lumen projectors, while detailed visuals seen up close call for a finer LED pixel pitch. We finalize both during design, based on your site survey and content goals.",
    },
    {
      question: "Can you add touch or motion interaction to an immersive room?",
      answer: "Yes, depth cameras and LiDAR sensors turn walls and floors into responsive touch or motion surfaces. Our engineers map sensor coverage during design and fine-tune tracking accuracy on site during commissioning.",
    },
    {
      question: "Do we need a technician to run an immersive room?",
      answer: "No, daily operation needs no specialist technical skills. We program named presets that launch media, audio, and lighting from one screen, enabling your sales or front-desk staff to host sessions confidently after brief handover training.",
    },
    {
      question: "How often does an immersive room need maintenance?",
      answer: "An immersive room needs preventive maintenance at least once a quarter, with more frequent visits for rooms in daily use. Even with long-lasting laser projectors, scheduled AMC visits help maintain image blends and color accuracy while catching hardware wear early.",
      links: [{ text: "scheduled AMC visits", href: "/av-annual-maintenance-contract" }],
    },
    {
      question: "Can our team update content in the immersive room ourselves?",
      answer: "Yes, you can upload and schedule new media independently inside your immersive room. We configure an intuitive content management workflow and train your staff during handover, allowing your marketing or operations team to launch fresh campaigns without booking a support visit.",
    },
    {
      question: "Can we expand our immersive room surfaces later?",
      answer: "Yes, future expansion is straightforward when it is planned into the initial infrastructure design. Telling us early allows our engineers to size your media servers, power circuits, and cabling with spare capacity to add extra walls or floor projection later.",
    },
  ],
};

export const ctaData: CtaData & { form: CallbackFormData } = {
  backgroundImage: "/assets/images/immersive-room/ctabanner.jpeg",
  mobbanner: "/assets/images/immersive-room/mob-cta-full.jpg",
  imageAlt: "Visitor and host in an immersive room lit by flowing aurora-style projections",
  altOnDesktop: true,
  tag: "Start Your Project",
  heading: "Ready to Make Your Space \n the Talk of the Town?",
  highlightLast: 10,
  description: "Speak with our AV specialists and start planning an immersive room experience for your visitors.",
  points: [
    "Free site survey and light readings",
    "Layout advice for your space",
    "Combined creative and technical plan",
    "Itemized proposal for your sign-off",
  ],
  cta: "hello@gs-it.ae",
  ctaHref: "mailto:hello@gs-it.ae",
  secondaryCta: contactData.phone,
  secondaryCtaHref: contactData.phoneHref,
  form: {
    title: "Request a Call Back",
    subtitle: "Share your immersive room requirements",
    submitText: "Submit request",
    fields: [
      { name: "name", label: "Name", type: "text", required: true, autoComplete: "name", half: true },
      { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization", half: true },
      { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
      { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
      {
        name: "roomType",
        label: "Room type",
        type: "select",
        required: true,
        placeholder: "Select room type",
        options: ["Feature Wall", "Corner", "Three-Wall", "Full 360°", "Not sure yet"],
        half: true,
      },
      {
        name: "Timeline",
        label: "Timeline",
        type: "select",
        required: true,
        placeholder: "Select timeline",
        options: ["Within 3 months", "3 to 6 months", "6 months or more", "Exploring options"],
        half: true,
      },
    ],
  },
};

export const relatedServicesData: RelatedServicesData = {
  tag: "Related Services",
  heading: "Services That Pair with \n Immersive Rooms",
  highlightLast: 2,
  subhead: "These services cover the wider AV and IT environment connected to an immersive room or experience space.",
  data: [
    { title: "Boardroom AV", description: "Executive rooms with clear audio at each seat.", href: "/boardroom-av-solutions" },
    { title: "Video Conferencing", description: "Meeting rooms that join calls with a single tap.", href: "/video-conferencing-solutions" },
    { title: "Structured Cabling", description: "Copper and fiber cabling tested to standards.", href: "/structured-cabling-company" },
    { title: "Network Infrastructure", description: "Switching and Wi-Fi sized for heavy video traffic.", href: "/network-solutions" },
  ],
};

export const journeyData: JourneyTabsData = {
  tag: "Inside the Room",
  heading: "Follow a Visit \n from Entry to Exit",
  highlightLast: 4,
  subhead: "See how immersive interactive rooms respond as a guest moves through the space. Select a number to view each stage of the visit.",
  note: "This example uses a three-wall room. Each stage can be adapted to a feature wall, corner or full 360° space.",
  steps: [
    {
      label: "Arrival",
      experience: "A calm ambient loop plays on the walls and floor as visitors enter.",
      system: "Occupancy detection wakes the room from idle mode and starts the welcome loop.",
      image: "/assets/images/immersive-room/rt1.jpeg",
      alt: "Visitor entering an immersive room with coastal projections",
    },
    {
      label: "Welcome",
      experience: "Their host taps one button on a tablet. The lights dim and the story begins on cue.",
      system: "Show control triggers a named scene: lighting, content and audio change together.",
      image: "/assets/images/immersive-room/rt2.jpeg",
      alt: "Host demonstrating immersive room controls",
    },
    {
      label: "Full Surround",
      experience: "One image flows across three walls and the floor without any seams that visitors notice.",
      system: "Media servers play synchronized outputs. Blending and warping align all projected images into a continuous view.",
      image: "/assets/images/immersive-room/rt3.jpeg",
      alt: "Visitor experiencing panoramic coastal projections",
    },
    {
      label: "Touch & Explore",
      experience: "They reach toward a wall and the content reacts right where their hand touches.",
      system: "Depth cameras or LiDAR sensors map each touch or movement and pass it to the media server in real time.",
      image: "/assets/images/immersive-room/rt4.jpeg",
      alt: "Visitor interacting with a projected display",
    },
    {
      label: "Sound That Moves",
      experience: "Sound follows the visuals and draws visitors further into the story.",
      system: "Audio processing places sound across zoned speakers to match the action on the walls.",
      image: "/assets/images/immersive-room/rt5.jpeg",
      alt: "Ocean wave projection inside an immersive room",
    },
    {
      label: "Exit & Insight",
      experience: "The visit ends calmly and the room returns to its ambient loop for the next group.",
      system: "Supported platforms record each session's dwell time and touch activity for later review.",
      image: "/assets/images/immersive-room/rt6.jpeg",
      alt: "Visitor reviewing an immersive room experience",
    },
  ],
};
