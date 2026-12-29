import { contactData, portfolioData } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import type {
  ContactSectionData,
  PricingSectionData,
  RelatedServicesSectionData,
} from "@/app/components/CablingServicePage/types";
import { testimonials } from "../CableRearrangement/data";

const assetRoot = "/assets/images/cabling/villa-cabling";

export const villaAssets = {
  heroDesktop: `${assetRoot}/villa-cabling-hero.webp`,
  heroMobile: `${assetRoot}/villa-cabling-hero-mobile.jpg`,
  overview: `${assetRoot}/overview.jpg`,
  standards: `${assetRoot}/villa-cabling-patch-panel.webp`,
  contact: `${assetRoot}/villa-contact-desktop.webp`,
  contactMobile: `${assetRoot}/villa-contact-mobile-wide.jpg`, // phones: the sharp villa part of the desktop photo, near the 340px block's shape (less zoomed than the old tall villa-contact-mobile.jpg)
};

const hero: FeatureItem = {
  tag: "Residential Network Infrastructure · Dubai & UAE",
  heading: "Villa Cabling in Dubai",
  highlightLast: 2,
  subheading:
    "Wi-Fi and TV points for every room, and security cameras around your villa.",
  description:
    "GS IT provides villa cabling for new and lived-in homes across the UAE. We connect each floor, the garden, the gate and the majlis to one network cabinet.",
  backgroundImage: villaAssets.heroDesktop,
  backgroundImageAlt: "Modern white villa with floor-to-ceiling windows and a landscaped entrance in Dubai",
  mobbanner: villaAssets.heroMobile,
  bullets: [
    "New villas and fit-outs",
    "Lived-in villas",
    "Renovations and extensions",
    "Gate, garden and majlis",
  ],
  buttons: [
    {
      text: "See what we install",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#what-we-install",
      hideUrl: true,
    },
    {
      text: "Book a site survey",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#request",
      hideUrl: true,
    },
  ],
};

const overviewHeader: SectionHeaderData = {
  tag: "What we provide",
  heading: "Villa Cabling Services\nfor Every Room & Floor",
  highlightLast: 5,
  subhead:
    "One planned network for internet, Wi-Fi, TV and security, instead of separate cables added over the years.",
};

const overviewServices = [
  {
    title: "Network Cabinet",
    description: "One tidy cabinet for the router, switch and patch panels.",
  },
  {
    title: "Ceiling Wi-Fi on Every Floor",
    description: "Cables for an access point in the ceiling of each floor.",
  },
  {
    title: "Cameras, Gate & Intercom",
    description: "Cables to cameras, the gate intercom and the front door.",
  },
  {
    title: "Data Points in Every Room",
    description: "Wired points for TVs, desks, consoles and smart devices.",
  },
  {
    title: "TV Points",
    description: "Satellite coax and a network point at each TV wall.",
  },
  {
    title: "Outdoor & Annex Links",
    description: "Runs to the garden, majlis, maid's room and annex.",
  },
];
const overviewOutcomes = [
  {
    title: "Wi-Fi on Every Floor",
    description: "Upstairs bedrooms no longer depend on a weak signal from the ground floor.",
  },
  {
    title: "Hidden Cabling",
    description:
      "Cables run inside walls and ceilings where possible, with matching faceplates.",
  },
  {
    title: "Ready for New Devices",
    description: "Spare points and cabinet space for new devices and upgrades.",
  },
];

const planningHeader: SectionHeaderData = {
  tag: "Planning",
  heading: "A New Villa\nor One You Live In?",
  highlightLast: 5,
  subhead:
    "The way we work depends on the stage of your home. Both end with the same tidy, tested network.",
};

const plans = [
  {
    name: "New build or fit-out",
    sectionLabel: "How we work",
    stage: "Before Plastering",
    note: "the easiest and lowest-cost time",
    steps: [
      "Conduits and back boxes fixed at first fix",
      "Cables pulled before walls and ceilings close",
      "Faceplates and cabinet finished at second fix",
    ],
    button: "Plan my new villa",
  },
  {
    name: "Lived-in villa",
    sectionLabel: "How we work",
    stage: "Room by Room",
    note: "while your family lives at home",
    steps: [
      "Hidden routes through ceilings and existing conduits",
      "Slim trunking only where no hidden route exists",
      "Floors covered and areas tidied after each visit",
    ],
    button: "Plan my villa upgrade",
  },
];

const problemsHeader: SectionHeaderData = {
  tag: "Problems we solve",
  heading: "Common Villa Network\nProblems We Fix",
  highlightLast: 3,
  subhead:
    "Most calls start with one of these. Each has a cabling fix that lasts longer than another repeater or extender.",
};

const problems = [
  {
    problem: "Weak Wi-Fi Upstairs",
    solution:
      "A cabled access point in the ceiling of each floor, with no repeater in between.",
  },
  {
    problem: "No Signal in the Majlis or Annex",
    solution:
      "A buried cable run from the main villa, with its own access point.",
  },
  {
    problem: "Visible Router & Cables",
    solution:
      "Equipment moved to a cabinet in the utility room, with the cables hidden.",
  },
  {
    problem: "TV Streaming Keeps Buffering",
    solution:
      "A wired network point behind each TV, next to the satellite point.",
  },
  {
    problem: "Cameras or Gate Intercom Drop Out",
    solution:
      "Outdoor-rated cables back to the cabinet, powered over the network (PoE).",
  },
  {
    problem: "Old Cables Without Labels",
    solution: "Old cables traced, labeled and recorded on a floor plan.",
  },
];

const standardsHeader: SectionHeaderData = {
  tag: "Installation standards",
  heading: "Made for Concrete,\nHeat & Long Distances",
  highlightLast: 4,
  subhead:
    "Dubai villas have thick concrete floors, hot roofs and long distances to the gate.\n We plan around each one.",
};

const standards = [
  {
    icon: "PanelsTopLeft",
    title: "Concrete Floors & Walls",
    description:
      "They block Wi-Fi, so each floor gets its own cabled access point instead of a repeater.",
  },
  {
    icon: "Sun",
    title: "Heat & Sun",
    description:
      "Outdoor-rated cable in conduit on roofs, external walls and in the garden.",
  },
  {
    icon: "Route",
    title: "Cables Across the Plot",
    description:
      "Buried conduit to the gate, majlis and annex, with room for future cables.",
  },
  {
    icon: "Cable",
    title: "Separate Power & Data",
    description:
      "Separate routes from power cables, so the network stays reliable.",
  },
];

const deliveryHeader: SectionHeaderData = {
  tag: "How we deliver",
  heading: "From Site Survey\nto Working Network",
  highlightLast: 3,
  subhead:
    "Five clear steps, with your approval before any route is cut or any cable is pulled.",
};

const deliverySteps = [
  {
    title: "Site Survey",
    description:
      "We check plans, ceilings, conduits and how you use each room.",
  },
  {
    title: "Point Plan & Quote",
    description: "A room-by-room plan of every point, with an itemized quote.",
  },
  {
    title: "Cable Routes",
    description:
      "Conduits fixed in new builds, or hidden routes found in finished rooms.",
  },
  {
    title: "Cabling & Finishing",
    description: "Cables pulled, faceplates fitted and the cabinet dressed.",
  },
  {
    title: "Test & Hand Over",
    description: "Every point tested, labeled and marked on your floor plan.",
  },
];

const deliveryRules = [
  "Work planned room by room, at times that suit you",
  "Nothing cut or drilled before you approve the route",
  "Floors and furniture covered while we work",
  "Each work area tidied before we leave",
];

const handoverHeader: SectionHeaderData = {
  tag: "Testing & handover",
  heading: "Every Point Labeled,\nEvery Cable Recorded",
  highlightLast: 3,
  subhead:
    "When you add a TV or a camera later, you or any technician can see where each cable goes, without opening walls.",
};

const handoverChecklist = [
  "Test result for every data point",
  "Matching labels on each faceplate and panel port",
  "Floor plan with every point and its label",
  "Wi-Fi and camera positions marked on the plan",
  "Spare ports in the cabinet for new devices",
];

const pricing: PricingSectionData = {
  header: {
    tag: "Pricing",
    heading: "What Affects the Price\nof Villa Cabling?",
    highlightLast: 3,
    subhead:
      "We price after a site survey. The quotation lists points, cable, routes and labor separately, so you can see what each part costs.",
  },
  factors: [
    [
      "01",
      "Number of Points",
      "Data, TV, Wi-Fi and camera points across all floors.",
    ],
    [
      "02",
      "New Build or Lived-In Villa",
      "Open walls are quicker than finding hidden routes in finished rooms.",
    ],
    [
      "03",
      "Outdoor Cabling",
      "Distance to the gate, garden, majlis or annex, and any digging.",
    ],
    [
      "04",
      "Cabinet & Equipment",
      "Whether we also supply the cabinet, switch and access points.",
    ],
  ],
  button: { text: "Request a quote", href: "#request", hideUrl: true },
};

const whyChoose = {
  header: {
    tag: "Why GS IT",
    heading: "Why Villa Owners\nChoose GS IT",
    highlightLast: 3,
    subhead:
      "Homeowners, developers and businesses across Dubai use GS IT for cabling, networks and ongoing IT support.",
  } satisfies SectionHeaderData,
  reasons: [
    {
      icon: "Cctv",
      title: "Cabling, Wi-Fi and cameras together",
      description: "The same company can cable and set up your Wi-Fi and CCTV.",
      links: [
        { text: "Wi-Fi", href: "/wifi-cabling" },
        { text: "CCTV", href: "/cctv-cabling" },
      ],
    },
    {
      icon: "House",
      title: "Respect for your home",
      description:
        "Hidden routes first, with every route approved before work starts.",
    },
    {
      icon: "FileText",
      title: "Itemized quotes",
      description: "Points, cable, routes and labor priced separately.",
    },
    {
      icon: "HeartHandshake",
      title: "Help after handover",
      description:
        "New points, moved outlets and faults traced from your floor plan.",
    },
  ],
  metrics: [
    { value: `${portfolioData.google_score}/5`, label: "Google rating" },
    { value: "98%", label: "Client Retention" },
  ],
  testimonials,
};

const relatedServices: RelatedServicesSectionData = {
  header: {
    tag: "Related services",
    heading: "More Services for\nYour Villa",
    highlightLast: 2,
  },
  intro: {
    beforeLink: "Villa cabling is part of our",
    linkText: "structured cabling services",
    linkHref: "/structured-cabling-company",
    afterLink: ". These services are often planned alongside it.",
  },
  services: [
    ["Wi-Fi", "Wi-Fi Cabling", "Cabling for ceiling access points on each floor.", "/wifi-cabling"],
    [
      "Security",
      "CCTV Cabling",
      "Cameras around the villa, cabled to a recorder.",
      "/cctv-cabling",
    ],
    [
      "Entertainment",
      "Audio Video Cabling",
      "Cabling for TVs, home cinema and speakers.",
      "/audio-video-cabling",
    ],
    [
      "Clean-ups",
      "Cable Rearrangement",
      "Messy cabinets re-dressed, labeled and fixed.",
      "/cable-rearrangement-issue-fixing-and-maintenance",
    ],
  ],
};

const faq = {
  faqHeaderData: {
    tag: "FAQs",
    heading: "Frequently Asked Questions\non Villa Cabling Services",
    highlightLast: 4,
  },
  variant: "default" as const,
  numberOfListLeft: 5,
  showAllOnMobile: true, // every question shows on phones and tablets, no "See All" button
  // Figma shows the first answer expanded. Answers for the collapsed items are not present in the supplied frame.
  faqData: [
    {
      question: "What does villa cabling include?",
      answer:
        "GS IT installs a network cabinet, usually in the utility room, and runs cables from it to data and TV points in every room, ceiling Wi-Fi access points on each floor, cameras, the gate intercom and outdoor areas such as the garden, majlis or annex. Every point is labeled, tested and marked on your floor plan.",
    },
    {
      question: "Can you cable a villa we already live in?",
      answer:
        "Yes. In a lived-in villa we use hidden routes first: false ceilings, existing conduits, cupboards and the space above doors. Slim trunking, painted to match, is used only where no hidden route exists. We work room by room at agreed times, and nothing is cut or drilled before you approve the route.",
    },
    {
      question: "When should cabling be planned in a new villa?",
      answer:
        "Before the walls are plastered and the ceilings are closed. At that stage, conduits and back boxes are fixed during first fix and cables are pulled before finishing, which is quicker and costs less than adding points later. Share your floor plans early, so the cabling is planned with the electrical and ceiling work.",
    },
    {
      question: "Which cables do you use in a villa?",
      answer:
        "We use Cat6A for data points, Wi-Fi access points and network cameras, as the TIA-570 residential cabling standard recommends, and RG6 coaxial cable for satellite TV points. The fiber line from the street to your router is installed by your internet provider, e& or du, and we connect from there.",
    },
    {
      question: "Will cabled access points fix weak Wi-Fi upstairs?",
      answer:
        "Usually, yes. Concrete floors and walls weaken Wi-Fi signals, so one router rarely covers a whole villa. A cabled access point in the ceiling of each floor gets the full internet speed through the cable, instead of relaying a weak signal the way a repeater does.",
      links: [{ text: "cabled access point", href: "/villa-wifi-solutions" }],
    },
    {
      question: "Where should the network cabinet go?",
      answer:
        "Usually in the utility room, a store under the stairs or near where your provider's fiber enters the villa. It needs a power socket, some airflow and easy access. We avoid hot spaces and bedroom wardrobes, and we leave room in the cabinet for extra equipment later.",
    },
    {
      question: "Can you run cables to the gate, garden or majlis?",
      answer:
        "Yes. Runs across the plot go through buried conduit, with outdoor-rated cable that handles sun and heat. Existing ducts are reused where possible. Outdoor routes are planned around paving, planting and the pool, and agreed with you before any digging starts.",
    },
    {
      question: "Do I need community approval for villa cabling?",
      answer:
        "Cabling inside existing ceilings and conduits usually needs no approval. Work that changes walls, the exterior or involves digging may need a no objection certificate from your community, such as Emaar or Nakheel. Check with your community management first; we can provide the cabling plan for your application.",
    },
    {
      question: "Is there a warranty on villa cabling?",
      answer:
        "Yes. GS IT provides a warranty on its cabling installations, and the terms are listed in your quotation. After handover, we can also add new points, move outlets or trace faults using the labels and floor plan we gave you.",
    },
    {
      question: "How much does villa cabling cost?",
      answer:
        "It depends on the number of points, whether the villa is a new build or lived in, the length of outdoor runs and whether we also supply the cabinet and network equipment. We price after a site survey, and the quotation lists points, cable, routes and labor separately.",
    },
  ],
};

const contact: ContactSectionData = {
  image: villaAssets.contact,
  mobileImage: villaAssets.contactMobile,
  imageAlt: "Villa exterior in a Dubai residential community",
  tag: "Book a Site Survey",
  heading: "Tell Us About Your Villa.\nWe Will Plan Every Room.",
  description:
    "Floor plans help, but they are not required. A few details are enough to get started.",
  steps: [
    [
      "We Review Your Details",
      "An engineer looks at your villa type, rooms and any floor plans.",
    ],
    [
      "Site Survey",
      "We visit to check ceilings, conduits and where each point should go.",
    ],
    [
      "Point Plan & Quote",
      "You receive a room-by-room plan and an itemized quotation.",
    ],
  ],
  phone: contactData.phone,
  phoneHref: contactData.phoneHref,
  formTitle: "What do you need?",
  formSubtitle: "Let's discuss your villa cabling needs",
  messageLabel: "Tell us more",
  messagePlaceholder: "",
  uploadLabel: "Villa floor plan",
  submitText: "Submit request",
  submitHref: "mailto:hello@gs-it.ae?subject=Villa%20cabling%20walk-through",
  formFields: [
    { label: "Name*", type: "text" },
    { label: "Company*", type: "text" },
    { label: "Phone*", type: "tel" },
    { label: "Email*", type: "email" },
  ],
  emptyFileText: "No file chosen",
  uploadButtonText: "Upload file",
};

export const villaCablingData = {
  hero,
  overview: {
    header: overviewHeader,
    image: villaAssets.overview,
    imageAlt: "White villa with glass doors opening onto a planted garden terrace",
    services: overviewServices,
    outcomesLabel: "What this means for you",
    outcomes: overviewOutcomes,
  },
  planning: { header: planningHeader, plans },
  problems: {
    header: problemsHeader,
    items: problems,
    prompt: "Don't see your problem here?",
    description:
      "Send us your villa floor plan and tell us how you use each room. We'll suggest the best cabling and network layout for your home.",
    button: "Tell us what's not working",
  },
  standards: {
    header: standardsHeader,
    image: villaAssets.standards,
    imageAlt: "Technician plugging a blue network cable into a patch panel",
    caption: "Every cable is tested before the walls and ceilings are closed.",
    items: standards,
  },
  delivery: {
    header: deliveryHeader,
    steps: deliverySteps,
    workLabel: "In a lived-in villa",
    rules: deliveryRules,
  },
  handover: {
    header: handoverHeader,
    checklist: handoverChecklist,
    schedule: {
      title: "Example · Point schedule",
      label: "Handover record",
      columns: ["Label", "Location", "Type", "Test"],
      rows: [
        ["GF-LV-01", "Living room, TV wall", "Data · Cat6A", "Pass"],
        ["GF-LV-TV", "Living room, TV wall", "TV · RG6", "Pass"],
        ["FF-B2-01", "Bedroom 2, desk", "Data · Cat6A", "Pass"],
        ["FF-AP-01", "First floor landing", "Wi-Fi · Cat6A", "Pass"],
        ["EX-GT-01", "Gate intercom", "Intercom · Cat6A", "Pass"],
      ],
      disclaimer:
        "*Illustrative format only, not a GS IT test report or a record of an installed villa.",
    },
  },
  pricing,
  whyChoose,
  relatedServices,
  faq,
  contact,
};
