import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "Projection Solutions · Dubai, UAE · Since 2013",
  heading: "Projection Mapping for \n Captivating Your Audience ",
  highlightLast: 3,
  description: "From architectural facades to indoor environments, GS IT deploys frame-synced projection setups with specialized optics and media control across the UAE.",
  backgroundImage: "/assets/images/projection-mapping/banner.jpeg",
  mobbanner: "/assets/images/projection-mapping/mob-banner.jpg",
  backgroundImageAlt: "Modern building at night with a colorful tree-branch projection mapped across its facade",
  points: [
    { value: `${portfolioData.years}+ years`, desc: "Delivering AV projects across the UAE" },
    { value: "Survey-led", desc: "Brightness set before quoting" },
    { value: "4K playback", desc: "From dedicated media servers" },
    { value: "Interactive-ready", desc: "Sensor layers added on demand" }
  ],
  buttons: [
    {
      text: "Explore solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#solutions",
      hideUrl: true,
    },
    {
      text: "Book a consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary md:bg-transparent border md:border-white", // phones: light banner, so a solid blue button
      dark: true,
      href: "#contact",
      hideUrl: true,
    },
  ],
};
  export const overviewData = {
  tag: "Overview",
  heading: "Video Shaped to Fit \n Your Building or Room",
  highlightLast: 4,
  subhead:
    "Projection mapping uses calibrated projectors to fit video onto the exact shape of a building, object or room, so the surface itself becomes the display. GS IT integrates specialized projection mapping solutions to transform physical structures into dynamic visual environments across Dubai and the UAE.",
 items: [
  {
    type: "card",
    icon: "Palette",
    title: "Edge-Blended\nChannel Output",
    description: "Overlapping projector outputs blend light levels across seams, creating one continuous high-resolution canvas.",
  },
  {
    type: "card",
    icon: "SquareDashedMousePointer",
    title: "Warping &\nCorner Pinning",
    description: "Alignment controls match digital content to angled walls, curved pillars, or uneven architectural structures.",
  },
  {
    type: "image",
    image: "/assets/images/projection-mapping/overview1.jpeg",
    alt: "Wide-lens projector on a stand at an outdoor white-themed event setup",
    title: "",
  },
  {
    type: "image",
    image: "/assets/images/projection-mapping/overview2.jpeg",
    alt: "Historic building facade at night covered by a gold and blue projection mapping animation",
    title: "",
  },
  {
    type: "card",
    icon: "Fullscreen",
    title: "Interchangeable\nLens Range",
    description: "Swappable optics adjust throw distances, giving placement flexibility around physical site constraints.",
  },
  {
    type: "card",
    icon: "ThermometerSun",
    title: "Weather-Rated\nEnclosures",
    description: "Sealed IP-rated housing combines dust filtration with active cooling to shield projectors in harsh sites.",
  },
],
};
export const whyChooseUsData = {
  tag: "WHY CHOOSE US",
  heading: "End-to-End \n Visual Engineering & System Reliability",
  highlightLast: 5,
  subhead: "GS IT checks the lens and throw calculations for each projection installation, and offers ongoing maintenance under an AMC.",
  points: [
    {
      title: "Optical Throw Validation",
      description: "Throw distances and lens calculations get validated before issuing initial proposals.",
    },
    {
      title: "Manufacturer Warranty",
      description: "Projectors come with the manufacturer's warranty, with or without an AMC.",
    },
    {
      title: "High-Lumen Laser Projectors",
      description: "Laser projectors keep the picture bright, with the output chosen for the light in your venue.",
    },
    {
      title: "Synchronized Playback Architecture",
      description: "Dedicated media servers drive multi-channel outputs with exact frame-level accuracy.",
    },
    {
      title: "Dedicated Power Infrastructure",
      description: "Load requirements and dedicated power feeds are coordinated with your site engineers.",
    },
    {
      title: "Ongoing Support Under AMC",
      description: "Routine inspections and regional support teams keep hardware installations running.",
    },
  ],
}


export const throwDistanceData = {
  tag: "Throw Distance Guide",
  heading: "Projection Distance & \n Typical Lens Throw Ratios",
  highlightLast: 4 ,
  subhead:
    "These typical ranges help you see which lens fits your space. The exact distance depends on the projector and lens model.",
 tablecolumn: [
  { key: "key1", label: "Lens Type" },
  { key: "key2", label: "Throw Ratio" },
  { key: "key3", label: "Distance for 6 m Wide Image" },
  { key: "key4", label: "Distance for 20 m Wide Image" },
  { key: "key5", label: "Operational Fit" },
],
    items: [
  {
    key1: "Ultra Short Throw",
    key2: "0.3:1",
    key3: "1.8 m",
    key4: "Needs several blended projectors",
    key5: "Tight rooms where people walk close to the wall",
  },
  {
    key1: "Short Throw",
    key2: "0.65:1 to 0.85:1",
    key3: "3.9 to 5.1 m",
    key4: "13 to 17 m",
    key5: "Exhibition booths, stage sets, and close rigs",
  },
  {
    key1: "Standard Zoom",
    key2: "1.2:1 to 1.8:1",
    key3: "7.2 to 10.8 m",
    key4: "24 to 36 m",
    key5: "Corporate atriums, galleries, and indoor venues",
  },
  {
    key1: "Long Throw",
    key2: "2.0:1 to 4.0:1",
    key3: "12 to 24 m",
    key4: "40 to 80 m",
    key5: "Outdoor building facades across roads or plazas",
  },
  {
    key1: "Ultra Long Throw",
    key2: "4.0:1 to 7.5:1",
    key3: "24 to 45 m",
    key4: "80 to 150 m",
    key5: "Large landmark elevations with distant rig positions",
  },
],
cta: { 
  title: "Not sure your site has the distance for the surface you want to cover?",
  description:"Tell us which mounting positions you have, and we will suggest the right lens options.",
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
// Logo files from /immersive-room-av-solutions: projectors first, then media servers
export const partnerslogoData = [
  { src: "/assets/images/immersive-room/p1.svg", alt: "Barco" },
  { src: "/assets/images/immersive-room/p2.svg", alt: "Epson" },
  { src: "/assets/images/immersive-room/p3.svg", alt: "BenQ" },
  { src: "/assets/images/immersive-room/p4.svg", alt: "Sony" },
  { src: "/assets/images/immersive-room/p5.svg", alt: "Sharp/NEC" },
  { src: "/assets/images/video-conf/tech-partner/mss2.svg", alt: "Dataton" },
  { src: "/assets/images/video-conf/tech-partner/mss3.svg", alt: "Disguise" },
  { src: "/assets/images/video-conf/tech-partner/mss4.svg", alt: "Pixera" },
  { src: "/assets/images/video-conf/tech-partner/mss5.svg", alt: "Modulo Pi" },
];





export const recomData = {
  backgroundImage: "/assets/images/projection-mapping/ctabanner.jpeg",
  mobbanner: "/assets/images/projection-mapping/mob-ctabanner.jpg",
  tag: "Get Started",
  heading: "Make ordinary surfaces \n communicate with high-impact \n projection mapping. ",
  highlightLast: 10,
  description: "Speak with our display engineers to outline optical positioning, power needs, and media server requirements.",

  // Enquiry form beside the text; same fields as the ending forms on /bgm-solutions and /video-wall-solutions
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
  heading: "Frequently Asked Questions \n on Projection Mapping",
  highlightLast: 3,
  faqData: [
  {
    question: "How many projectors will my surface need?",
    answer: "The count comes from the width of the surface and the brightness needed at its far edge. One unit covers a modest interior wall comfortably. A wide facade is covered by several channels that overlap and blend into a single image. We work the number out from the survey measurements and the lens range available at the distance we can mount from.",
  },
  {
    question: "Can mapped projection work with the venue lights on?",
    answer: "Yes, within limits. Content holds up under house lighting when the brightness class is specified for that condition and when the fittings nearest to the surface can be dimmed. Exhibition halls are the hardest case because overhead lighting is usually fixed for the whole floor. We take a light reading at the surface during the survey and quote against that reading.",
  },
  {
    question: "Which surfaces are difficult to project onto?",
    answer: "Dark and heavily textured materials are the hardest. Brick and dark stone absorb a large share of the light and can need two to three times the output that pale plaster needs. Clear glass lets most of the light pass through, and polished metal reflects it like a mirror, so both hold very little image. Where the material is a problem for 3D projection mapping, we either raise the output or treat a section of the surface for the run.",
  },
  {
    question: "Where do the projectors sit and can they be hidden from view?",
    answer: "Projectors are mounted wherever the throw distance and the sightlines allow. Common positions are a truss above the audience, a platform at the rear of a room or a weather-rated pod on a nearby roof for facade work. During the survey, we plan how to hide them with ceiling recesses, a painted enclosure or a position behind the crowd. The beam path must stay clear, because anything crossing it casts a shadow.",
  },
  {
    question: "How long does a project take from brief to show night?",
    answer: "A straightforward interior job runs around three to four weeks. That covers the survey, the model, the bench build and two site nights for alignment. Facade work takes longer because approvals, rigging access and night testing add time. Hardware lead time is the variable that moves a date most often.",
  },
  {
    question: "Can the same setup be reused at a different venue?",
    answer: "The hardware travels, but the mapping does not. Projectors, lenses and the media server can move to any site. The mesh and blend values belong to one surface and one set of projector positions. A new surface needs a fresh survey and a fresh geometry file. We keep the project records, so the second build starts from known hardware.",
  },
  {
    question: "What keeps the image aligned across a long run?",
    answer: "Rigid mounting does most of the work. Units that are locked to a fixed structure hold their alignment for months. Movement comes from thermal expansion or from someone knocking a bracket. For permanent sites we can specify camera-based recalibration, so the system re-references the surface automatically and returns the image to the mesh.",
  },
  {
    question: "Can an outdoor show run through the summer months?",
    answer: "Yes, with the right enclosure and cooling plan. Heat is the limiting factor for outdoor projection mapping here, because high-output projectors already produce a lot of heat themselves. We specify ventilated or conditioned housings and set filter cleaning intervals for the dust. Show times also shift later in summer because full darkness arrives later in the evening.",
  },
  {
    question: "Do you support the system after handover?",
    answer: "Support after handover runs under an AMC. Without one, we do not carry out remote checks or scheduled servicing on the installation. Manufacturer warranty on the hardware continues either way through the supply channel. Clients running a permanent immersive projection space usually take the AMC route.",
    links: [{ text: "AMC", href: "/av-annual-maintenance-contract" }],
  },
  {
    question: "Which projector ranges does GS IT supply for mapping work?",
    answer: "GS IT supplies projectors from brands such as Barco, Epson, BenQ, Sony and Sharp/NEC. Mid-brightness laser projectors suit interiors, and high-output models suit facades. As a projection mapping company in the UAE, we recommend a model after the site survey.",
  },
],
};


 
 
export const WifiServicesData = {
  tag: "OUR SOLUTIONS",  
  heading: "Projection Mapping Services \n for Buildings, Rooms & Objects",
  highlightLast: 5,
  subhead:
    "GS IT's projection mapping frameworks turn architectural spaces and physical objects into active visual channels.",
 items: [
  {
    image: "/assets/images/projection-mapping/solutions1.jpeg",
    title: "Architectural Facade Mapping",
    description: "High-lumen projectors align digital content with exterior building walls.",
  },
  {
    image: "/assets/images/projection-mapping/solutions2.jpeg",
    title: "Multi-Projector Blended Arrays",
    description: "Overlapping projection channels combine to form large continuous visual canvases.",
  },
  {
    image: "/assets/images/projection-mapping/solutions3.jpeg",
    title: "Interactive Floor & Wall Projection",
    description: "Motion sensors trigger dynamic visual responses as visitors move through a venue.",
  },
  {
    image: "/assets/images/projection-mapping/solutions4.jpeg",
    title: "Immersive Room Projection",
    description: "Perimeter wall and floor coverage surrounds viewers in a unified visual space.",
    href: "/immersive-room-av-solutions",
  },
  {
    image: "/assets/images/projection-mapping/solutions5.jpeg",
    title: "Object & Set Piece Mapping",
    description: "Targeted optics project detailed graphics directly onto 3D props and vehicles.",
  },
  {
    image: "/assets/images/projection-mapping/solutions6.jpeg",
    title: "Dome & Curved Surface Projection",
    description: "Advanced geometry software aligns video feeds onto interior spherical structures.",
  },
],
};
export const IndustriesHeaderData = {
  tag: "APPLICATION",
  heading: "Custom Projection Mapping \n Deployments by Environment",
  highlightLast: 3,
  subhead:
    "GS IT configures optical setups to match ambient light, structural layouts, and operational hours across different venues.",
  data: [
    {
      icon: "Building",
      title: "Hotels & Ballrooms",
      description: "Surface mapping covers banquet walls during cued gala dinner events.",
      href: "",
    },
    {
      icon: "/assets/images/icons/userroundgroup.svg",
      title: "Exhibition Halls",
      description: "Short-throw projectors suit tight booths, with the brightness set from a light reading in the hall.",
      href: "",
    },
    {
      icon: "ShoppingCart",
      title: "Retail & Malls",
      description: "Scheduled visual displays run across shopfronts during trading hours.",
      href: "",
    },
    {
      icon: "Castle",
      title: "Museums & Attractions",
      description: "Automated media servers run daily gallery display loops continuously.",
      href: "",
    },
    {
      icon: "Flag",
      title: "Civic & National Events",
      description: "Broad outdoor optical setups throw scaled media across city landmarks.",
      href: "",
    },
    {
      icon: "Building2",
      title: "Corporate Headquarters",
      description: "Lobby and auditorium walls display graphics during product launches.",
      href: "",
    },
    {
      icon: "HeartHandshake",
      title: "Hospitality Facades",
      description: "Outdoor optics map resort structures for evening entertainment shows.",
      href: "",
    },
  ],
  industryCTA: {
    title: "Your Environment",
    description: "Unique layout? We customize projection mapping to any site in the UAE.",
    href: "/contact-it-services-dubai",
  },
};
export const postdevelopmentData = {
  tag: "Deployment Workflow ",
  heading: "Structured Projection Mapping \n Execution Framework",
  highlightLast: 2,
  subhead:
    "Projects follow a structured technical sequence covering physical evaluation, pre-testing, and site calibration.",
 data: [
  {
    number: "01",
    title: "Site Survey",
    description: "Field teams measure surface shapes, access paths, and ambient light levels.",
  },
  {
    number: "02",
    title: "Model & Previsualization",
    description: "3D digital models simulate throw distances to verify target hardware positions.",
  },
  {
    number: "03",
    title: "Specification & Approval",
    description: "Sign-off documentation details power specs, optics, and mounting hardware.",
  },
  {
    number: "04",
    title: "Bench Build & Test",
    description: "Technicians pre-configure media servers and test optical gear prior to dispatch.",
  },
  {
    number: "05",
    title: "Rigging & Alignment",
    description: "On-site crews mount the projectors, adjust the focus and blend the overlaps.",
  },
  {
    number: "06",
    title: "Show Test & Handover",
    description: "Complete end-to-end rehearsals validate video playback before system sign-off.",
  },
],
};


