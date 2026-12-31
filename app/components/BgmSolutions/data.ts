import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "BGM System Integrators · Dubai, UAE",
  heading: "Multi-Zone Audio & \n Background Music Solutions in Dubai",
  highlightLast: 5,
  description: "GS IT designs and installs multi-zone BGM solutions for all commercial sites in the UAE with speaker coverage planned area by area from a measured site survey.",
  backgroundImage: "/assets/images/bgm-solutions/banner.jpeg",
  mobbanner: "/assets/images/bgm-solutions/mob-banner.jpeg",
  backgroundImageAlt: "Black wall-mounted background music speaker beside a light strip on a white wall",
  points: [
    { value: `${portfolioData.years}+ years`, desc: "Delivering AV and IT projects in the UAE" },
    { value: "100V line", desc: "Distribution for long speaker runs across floors" },
    { value: "Multi-zone", desc: "Independent source and volume control per area" },
    { value: "IP66 rated", desc: "Weatherproof speakers for terraces and pool areas" }
  ],
  buttons: [
    {
      text: "Explore the solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#solutions",
      hideUrl: true,
    },
    {
      text: "Book a consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#contact",
      hideUrl: true,
    },
  ],
};
export const servicesData = {
  tag: "OUR SOLUTIONS",
  heading: "Site-Wide BGM Solutions \n Integrated Across All Premises",
  highlightLast: 4,
  subhead: "As a BGM system integrator, we keep sound clear across indoor and outdoor areas from one central system.",
 servicesData: [
  {
    icon: "Grid2x2",
    title: "Multi-Zone BGM Setup",
    description: "Each designated zone supports separate volume levels and custom playlist options.",
    href: "#",
    featured: true,
  },
  {
    icon: "RadioTower",
    title: "Networked Audio Distribution",
    description: "IP networks transport digital audio signals directly to amplifiers across every floor.",
    href: "#",
    featured: true,
  },
  {
    icon: "ClockArrowUp",
    title: "Scheduled Music Programming",
    description: "Music and volume follow a preset daily schedule, with no need for staff to change them by hand.",
    href: "#",
    featured: true,
  },
  {
    icon: "Speaker",
    title: "Outdoor & Terrace Audio",
    description: "Weatherproof gear delivers steady background sound across patios and open areas.",
    href: "#",
    featured: true,
  },
  {
    icon: "Megaphone",
    title: "Paging & Announcement Priority",
    description: "Live announcements override background music, which resumes smoothly right after.",
    href: "#",
    featured: true,
  },
  {
    icon: "SlidersHorizontal",
    title: "System Upgrades & Retrofits",
    description: "We replace outdated controls and amplifiers, and keep the speakers and cabling that still work.",
    href: "#",
    featured: true,
  },
],
};
  export const overviewData = {
  tag: "Overview",
  heading: "Background Music Layout \n Shaped Around Site Architecture",
  highlightLast: 4 ,
  subhead:
    "Custom speaker placement delivers consistent background audio while matching the aesthetic details of the venue interior.",
 items: [
  {
    type: "card",
    icon: "Palette",
    title: "Even Coverage\nWithout Hot Spots",
    description: "Speaker spacing is calibrated to hold volume steady as guests move across different areas of the venue.",
  },
  {
    type: "card",
    icon: "SquareDashedMousePointer",
    title: "Speaker Finishes \nMatched to the Interior",
    description: "Grilles and mounts align directly with the interior design plan, helping hardware blend into the ceiling.",
  },
  {
    type: "image",
    image: "/assets/images/bgm-solutions/overview1.jpeg",
    alt: "Hand adjusting the volume dial on a fabric-covered smart speaker",
    title: "",
  },
  {
    type: "image",
    image: "/assets/images/bgm-solutions/overview2.jpeg",
    alt: "Two black loudspeakers mounted on a pole among palm trees outdoors",
    title: "",
  },
  {
    type: "card",
    icon: "Fullscreen",
    title: "Spill Controlled \nBetween Adjacent Zones",
    description: "Boundary tuning keeps a quiet lounge distinct and peaceful right next to a high-energy bar environment.",
  },
  {
    type: "card",
    icon: "ThermometerSun",
    title: "Expansion Kept \nOpen at the Design Stage",
    description: "Amplifier capacity and cable paths accommodate extra speaker zones when the business grows down the line.",
  },
],
};
export const whyChooseUsData = {
  tag: "WHY CHOOSE US",
  heading: "Measured Acoustic Precision \n Executed by Certified AV Experts",
  highlightLast: 5,
  subhead: "GS IT plans, tunes and documents each background music system, for venues across the UAE.",
  points: [
    {
      title: "Peak Occupancy Calibration",
      description: "System settings account for high-occupancy hours to keep music clear and relaxing.",
    },
    {
      title: "Off-Site Rack Staging",
      description: "Equipment racks are wired and signal-tested off-site before arriving at your venue.",
    },
    {
      title: "Surface-Safe Speaker Mounting",
      description: "Exact ceiling layouts guide every cutout, preserving high-end decorative finishes.",
    },

    {
      title: "Dedicated Zone Routing",
      description: "Individual signal feeds are mapped directly to each venue zone to prevent overlap.",
    },
    {
      title: "Complete As-Built Documentation",
      description: "Handover packages include updated zone layouts, cable schedules, and DSP records.",
    },
    {
      title: "Ongoing AMC Coverage",
      description: "Dedicated support contracts cover routine preventive visits and rapid fault response.",
    },
  ],
}


export const throwDistanceData = {
  tag: "Zone Planning",
  heading: "Site-Specific \n BGM Architecture",
  highlightLast: 2 ,
  subhead:
    "These are typical music zones and speaker layouts for our background music services. Paging can add more zones, and the final number is confirmed after the site survey.",
  tablecolumn: [
  { key: "key1", label: "Space Type" },
  { key: "key2", label: "Typical Zones" },
  { key: "key3", label: "Speaker Layout" },
  { key: "key4", label: "Source Setup" },
],
items: [
  {
    key1: "Five-star hotel public areas",
    key2: "10 to 16",
    key3: "Pendant units across the atrium with in-ceiling coverage along guest corridors",
    key4: "Dedicated audio streams per restaurant outlet and lounge area",
  },
  {
    key1: "Shopping mall trading floor",
    key2: "12 and above",
    key3: "Pendant or ceiling coverage across concourses with horn units in parking decks",
    key4: "Central matrix system with local input overrides per anchor tenant",
  },
  {
    key1: "Hypermarket or department store",
    key2: "8 to 12",
    key3: "Uniform ceiling grid with pendant speakers beneath exposed service ceilings",
    key4: "Single central audio feed managed by automated schedule changes",
  },
  {
    key1: "Fine dining restaurant in a hotel",
    key2: "5 to 8",
    key3: "Discreet in-ceiling coverage over dining with weather-rated units on the terrace",
    key4: "Independent audio feeds for the bar, dining room, and private spaces",
  },
  {
    key1: "IT park or corporate campus",
    key2: "8 to 14",
    key3: "Low-level ceiling coverage across lift lobbies, typical office floors, and cafeterias",
    key4: "Central building source paired with reception desk level controls",
  },
  {
    key1: "Automotive or retail showroom",
    key2: "6 to 10",
    key3: "Column speakers in double-height display halls with ceiling units in handover bays",
    key4: "Primary system feed with high-output preset modes for launch events",
  },
],
cta: { 
  title: "Need a custom BGM layout for your commercial space?",
  description:"Every property needs its own zone plan. Our engineers design the BGM sound system to match your floor layout.",
  button:'Book a consultation',
  href: "/contact-it-services-dubai",
  background:"bg-[#F5F9FC]", 
}
};

export const partnersHeaderData = {
  tag: "Technology partners",
  heading: "Brands We Integrate ",
  highlightLast: 1,
}
// Logo files from /professional-audio-pa-systems. JBL, QSC and Biamp are small files, so they stay at their own size to keep sharp edges.
export const partnerslogoData = [
  { src: "/assets/images/partners/bose.svg", alt: "Bose Professional", className: "h-auto max-h-[38px] max-w-full lg:max-h-[50px] 2xl:max-h-[73px]" },
  { src: "/assets/images/partners/jbl-by-harman.webp", alt: "JBL", className: "h-auto max-h-[46px] max-w-full" },
  { src: "/assets/images/partners/yamaha.svg", alt: "Yamaha", className: "h-auto max-h-[38px] max-w-full lg:max-h-[50px] 2xl:max-h-[73px]" },
  { src: "/assets/images/partners/q-sys.webp", alt: "QSC Q-SYS", className: "h-auto max-h-[30px] max-w-full" },
  { src: "/assets/images/partners/biamp.webp", alt: "Biamp", className: "h-auto max-h-[28px] max-w-full" },
  { src: "/assets/images/partners/shure.svg", alt: "Shure", className: "h-auto max-h-[38px] max-w-full lg:max-h-[50px] 2xl:max-h-[73px]" },
];





export const recomData = {
  backgroundImage: "/assets/images/bgm-solutions/ctabanner.jpeg",
  mobbanner: "/assets/images/bgm-solutions/mob-ctabanner.jpeg",
  imageAlt: "Black wall-mounted background music speaker above a wooden reception desk in a bright lobby",
  altOnDesktop: true,
  tag: "Get Started",
  heading: "Start Your BGM Project with \n Engineering Support & Custom Design",
  highlightLast: 5,
  description: "Talk to our technical specialists to align zone requirements, coverage needs, and installation schedules.",
  points: ["Site walkthrough at no cost", "Existing cabling assessed for reuse", "Room left for future upgrades", "Extended support through an AMC"],
  // Enquiry form beside the text; same fields as the ending form on /wireless-presentation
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

 

 
 
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions \n on BGM Solutions",
  highlightLast: 3,
  faqData: [
  {
    question: "How many BGM zones does our building actually need?",
    answer: "The total number of BGM zones is determined by how many areas require independent volume controls and distinct music sources. Small retail floors typically operate on two or three zones, whereas hotels may require ten or more. We confirm the number during the site survey and set the amplifier channels for your background music and multi-zone audio solutions.",
  },
  {
    question: "Can a BGM system be installed in a building that is already trading?",
    answer: "Yes, a BGM system can be installed while your business stays open. Cable runs and ceiling work are scheduled outside business hours or completed in phases to reduce disruption. If ceilings are fully sealed, we can use surface or pendant speakers to limit changes to your finished interior.",
  },
  {
    question: "Do you supply music content or handle licensing?",
    answer: "No. GS IT supplies, installs and sets up the equipment. You arrange the music subscription and any music license. We make sure your BGM system works with your media player, radio tuner or streaming device.",
  },
  {
    question: "Can maximum and minimum volume limits be set per zone?",
    answer: "Yes, volume limits can be locked within a predefined range on each control panel to prevent accidental adjustments. Source selection is restricted per zone, so staff cannot pull audio from adjacent areas. Our BGM solutions are delivered with these boundary controls already programmed into your presets.",
  },
  {
    question: "Will the BGM systems run over our existing office network?",
    answer: "Yes, the audio signal and the controls of a background music system for office use can run over standard IT cabling. Speakers on a 100V line still need their own speaker cable. We check your switches and PoE during the survey, and give the audio its own network segment if traffic is heavy.",
    links: [{ text: "standard IT cabling", href: "/structured-cabling-company" }],
  },
  {
    question: "Which manufacturers do you work with?",
    answer: "GS IT supplies BGM systems from audio brands such as Bose Professional, JBL, Yamaha, QSC and Biamp, with Shure for microphones. The choice depends on your acoustic needs and mounting space, and it is final once you approve the coverage design.",
  },
  {
    question: "How long does an installation usually take?",
    answer: "Single-zone installations are completed within a few days of hardware delivery. Larger multi-floor projects typically span several weeks to align with broader fit-out schedules. You receive a structured timetable once coverage plans are finalized, with every major milestone confirmed in advance.",
  },
  {
    question: "What happens if a speaker or amplifier fails after handover?",
    answer: "Faulty equipment is covered by the manufacturer's warranty during the warranty period, subject to its terms. An AMC with GS IT adds on-site fixing, preventive visits and remote health checks, while replacement parts outside the warranty are quoted separately. Without an AMC, you can still request a paid service call.",
    links: [{ text: "AMC with GS IT", href: "/av-annual-maintenance-contract" }],
  },
  {
    question: "Can we add zones later without replacing the system?",
    answer: "Yes, future expansion is simple when the headroom is factored into the initial design. We provision extra amplifier channels and cable pathways from the start, so new zones connect smoothly. Networked systems make adding coverage straightforward via your existing cabling following a brief site assessment.",
  },
  {
    question: "Do you deliver BGM projects outside Dubai?",
    answer: "Yes, we provide background music services across the entire UAE, including Abu Dhabi, Sharjah, and the Northern Emirates. Headquartered in Dubai Silicon Oasis, our team handles commercial installations for all business background music setups. Mobilization timelines are outlined clearly during the quotation phase.",
  },
  {
    question: "What is a BGM system and what does it do for a business?",
    answer: "A BGM (background music) system plays managed music and announcements across one or more zones of a commercial site. Each zone can have its own volume and source, so a lobby, a restaurant and a car park can each sound right for their purpose. For hotels, malls, offices and clinics it sets the atmosphere, keeps sound consistent and lets staff make live announcements over the music.",
  },
  {
    question: "What affects the cost of a BGM system?",
    answer: "Cost depends on the number of zones, the area covered, the speaker type and finish, whether weatherproof outdoor units are needed, the amplifier and control equipment, and how much new cabling the site requires. GS IT confirms these during the site survey and quotes once the coverage design is agreed.",
  },
],
};


 
 
export const WifiServicesData = {
  tag: "Speaker Types",  
  heading: "Versatile Speaker Options",
  highlightLast: 2 ,
  subhead:
    "BGM system design incorporates specialized speaker profiles to handle varying ceiling heights and room acoustics.",
 items: [
  {
    image: "/assets/images/bgm-solutions/speaker1.jpeg",
    imageAlt: "Flush-mounted round speakers set into a white suspended ceiling",
    title: "In-Ceiling Audio Systems",
    description: "Flush-mounted units install cleanly into suspended or plastered ceiling surfaces.",
  },
  {
    image: "/assets/images/bgm-solutions/speaker2.jpeg",
    imageAlt: "Black surface-mount speaker fixed to an indoor wall",
    title: "Surface-Mount Wall Speakers",
    description: "Slim indoor models attach directly to walls where ceiling access is restricted.",
  },
  {
    image: "/assets/images/bgm-solutions/speaker3.jpeg",
    imageAlt: "Weatherproof wall speaker with water droplets mounted on a bamboo frame",
    title: "Weatherproof Wall Speakers",
    description: "Sealed wall enclosures provide full-range music across outdoor patios and decks.",
  },
  {
    image: "/assets/images/bgm-solutions/speaker4.jpeg",
    imageAlt: "Black pendant loudspeaker hanging from a suspended ceiling",
    title: "Pendant & Open-Ceiling Loudspeakers",
    description: "Suspended speakers direct sound downward in spaces with high or exposed ceilings.",
  },
  {
    image: "/assets/images/bgm-solutions/speaker5.jpeg",
    imageAlt: "Slim floor-standing column speaker beside an armchair in a living space",
    title: "Column & Slim Line-Array Speakers",
    description: "Narrow sound beams reduce echo across tall, hard-surfaced lobby environments.",
  },
  {
    image: "/assets/images/bgm-solutions/speaker6.jpeg",
    imageAlt: "White weatherproof horn speaker mounted on an outdoor pole with a junction box",
    title: "Weatherproof & High-Output Horns",
    description: "Durable enclosures carry voice and audio across wide outdoor service areas.",
  },
],
};
export const IndustriesHeaderData = {
  tag: "Who We Support",
  heading: "BGM Solutions \n Adapted to Your Space",
  highlightLast: 4,
  subhead:
    "Unique room acoustics and occupancy patterns decide how each BGM system is laid out on site.",
  data: [
  {
    icon: "HouseHeart",
    title: "Hotels & Resorts",
    description: "Balanced audio streams adjust sound across lobbies, bars, and pools.",
    href: "",
  },
  {
    icon: "Building2",
    title: "Shopping Malls",
    description: "Central amplifier racks power concourses, dining, and parking zones.",
    href: "",
  },
  {
    icon: "ShoppingCart",
    title: "Supermarkets & Hypermarkets",
    description: "Wide-dispersion ceiling units project even sound down high-shelf aisles.",
    href: "",
  },
  {
    icon: "Building",
    title: "Corporate Offices & IT Parks",
    description: "Lobbies and cafeterias play ambient music, while office floors have their own low volume or stay silent.",
    href: "",
  },
  {
    icon: "Warehouse",
    title: "Showrooms & Galleries",
    description: "Discreet wall speakers integrate seamlessly into tall exhibition spaces.",
    href: "",
  },
  {
    icon: "Hospital",
    title: "Healthcare Facilities",
    description: "Soft music calms waiting areas and stays out of clinical rooms.",
    href: "",
  },
  {
    icon: "Landmark",
    title: "Theme Parks & Attractions",
    description: "Targeted outdoor and indoor zones run distinct themed music profiles.",
    href: "",
  },
],
industryCTA: {
  title: "Your Environment",
  description: "Have a different type of venue? We can plan a BGM system for it.",
  href: "/contact-it-services-dubai",
},
};
export const postdevelopmentData = {
  tag: "Deployment Procedure ",
  heading: "BGM System Rollout: \n Executed Across Stages",
  highlightLast: 3,
  subhead:
    "System implementation follows an organized process, aligning hardware rollouts with venue operating schedules.",
 data: [
  {
    number: "01",
    title: "Site Survey",
    description: "Assess ceiling construction, structural access, and room volume on location.",
  },
  {
    number: "02",
    title: "Zone & Coverage Design",
    description: "Mark each speaker and zone on your floor plan, and share it for your approval.",
  },
  {
    number: "03",
    title: "Equipment Specification",
    description: "Calculate the load capacity to specify matching amp channels and speaker models.",
  },
  {
    number: "04",
    title: "Infrastructure Pre-Wiring",
    description: "Pull plenum-rated speaker wire and Cat6 network runs through open ceiling voids.",
  },
  {
    number: "05",
    title: "Installation & Tuning",
    description: "Mount hardware, set gain staging, and program DSP curves to match ambient SPL.",
  },
  {
    number: "06",
    title: "Handover & Training",
    description: "Save control presets on local touch panels and train the staff in daily operation.",
  },
],
};


