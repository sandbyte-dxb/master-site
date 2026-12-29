import { portfolioFormatted } from "@/app/components/common/data";
import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "Kiosk Installation · Dubai & UAE",
  heading: "Digital Kiosk Solutions \nfor Every Space & Business",
  highlightLast: 5,
  description: "GS IT executes end-to-end digital kiosk setup across the UAE, handling site preparation, mounting, system integration, and post-launch support under an AMC.",
  backgroundImage: "/assets/images/digital-kiosk/banner.jpeg",
  mobbanner: "/assets/images/digital-kiosk/mob-banner.jpeg",
  // One alt for every screen size; also the share image alt (seo.ts, via bannerShareImage)
  backgroundImageAlt: "Two white freestanding digital kiosks with touch screens in a commercial lobby",
  points: [
    { value: `${portfolioData.years}+ years`, desc: "Of AV & IT delivery in the UAE" },
    { value: "IP65", desc: "Sealed builds for exposed outdoor sites" },
    { value: "Bilingual", desc: "Arabic & English interfaces" },
    { value: "Remote", desc: "Content updates without a site visit" },
  ],
  buttons: [
    {
      text: "Explore the solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      // Scrolls to the "Digital Kiosk Solutions: Streamlining High-Traffic Venues" section (id set in Index.tsx); no address on hover
      href: "#solutions",
      hideUrl: true,
    },
    {
      text: "Book a site survey",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai",
    },
  ],
};
export const servicesData = {
  tag: "Our Solutions",
  heading: "Digital Kiosk Solutions: \nStreamlining High-Traffic Venues",
  highlightLast: 3,
  subhead: "Our digital kiosks keep visitors moving through busy sites, covering guest check-ins, directions and on-site payments.",
servicesData: [
  {
    icon: "/assets/images/icons/step.svg",
    title: "Wayfinding & Directory Kiosks",
    description: "Clear floor-by-floor maps guide visitors smoothly through large commercial sites.",
    href: "#",
    featured: true,
  },
  {
    icon: "DoorClosedLocked",
    title: "Self-Check-In & Registration Kiosks",
    description: "Quick digital arrival workflows register visitors fast and keep your entrances clear.",
    href: "#",
    featured: true,
  },
  {
    icon: "ListOrdered",
    title: "Queue Management Kiosks",
    description: "Automated ticket dispatch connects walk-in guests directly to open service desks.",
    href: "/queue-management-system",
    featured: true,
  },
  {
    icon: "/assets/images/icons/creditcard.svg",
    title: "Payment & Ordering Kiosks",
    description: "Secure card readers take payments, and the software syncs data with back offices.",
    href: "#",
    featured: true,
  },
  {
    icon: "CloudSun",
    title: "Outdoor & Weather-Sealed Kiosks",
    description: "High-brightness outdoor displays stay clearly visible even in direct Dubai sunlight.",
    href: "#",
    featured: true,
  },
  {
    icon: "Languages",
    title: "Information & Service Kiosks",
    description: "Dual-language touch interfaces give guests quick access to local department info.",
    href: "#",
    featured: true,
  },
],
};
  export const overviewData = {
  tag: "Overview",
  heading: "Interactive Digital Kiosks \n to Simplify Daily Visitor Flow",
  highlightLast: 5 ,
  subhead:
    "A digital kiosk is a touch screen terminal where visitors check in, pay, find their way or get information without waiting for staff. GS IT supplies, installs and supports kiosks across Dubai and the UAE, configured for each site to keep transactions fast at every customer touchpoint.",
 items: [
  {
    type: "card",
    icon: "FileVolume",
    title: "Few Taps to \nFinish a Request",
    description: "Short, clear menus help guests complete routine payments or check-ins with minimal waiting time.",
  },
  {
    type: "card",
    icon: "LayersPlus",
    title: "Modular \nComponent Upgrades",
    description: "A new payment module or scanner goes into the existing unit when the service you offer changes later.",
  },
  {
    type: "image",
    image: "/assets/images/digital-kiosk/overview1.jpeg",
    alt: "Hand touching the screen of an orange self-service kiosk",
    title: "",
  },
  {
    type: "image",
    image: "/assets/images/digital-kiosk/overview2.jpeg",
    alt: "Visitor using a touch screen wayfinding kiosk with a city map",
    title: "",
  },
  {
    type: "card",
    icon: "Paintbrush",
    title: "Design Matched \nto the Interior",
    description: "The bezel color and body finish are chosen to pair with surrounding wall treatments and lobby furniture.",
  },
  {
    type: "card",
    icon: "Split",
    title: "Standardized \nMulti-Site Rollout",
    description: "Deploying identical configurations across branches gives returning users a familiar interface everywhere.",
  },
],
};
export const whyChooseUsData = {
  tag: "Why Choose Us",
  heading: "In-House Network Setup & \nCustom Kiosk Integration in the UAE",
  highlightLast: 6,
  subhead: "Direct manufacturer ties and local technical teams keep hardware deployment running on schedule.",
  points: [
    { title: "Network & Power Groundwork", description: "In-house cabling teams handle data connections and coordinate site power." },
    { title: "Public Use Durability Focus", description: "Capacitive screens handle high repeat taps, while resistive touch screens allow gloved input." },
    { title: "Authorized Hardware Partnerships", description: "Direct factory channels secure genuine commercial panels and shorten lead times." },
    { title: "Outdoor Kiosks Suited to UAE Weather", description: "IP65 dust-tight enclosures with active thermal cooling withstand the UAE climate." },
    { title: "Payment Terminal Integration", description: "Engineers configure card terminals and printers aligned with local banking rules." },
    { title: "Custom Software & API Integration", description: "Internal software teams connect kiosk screens to your core systems and databases." },
  ],
};

export const sixFeaturesGridData = {
  tag: "Software & Integration",
  heading: "Centralized Kiosk Software, \nSimplifying Business Workflows",
  highlightLast: 3,
  subhead: "Custom software links the kiosk interface to your internal tools, helping daily operations run efficiently.",
  image: "/assets/images/digital-kiosk/swintegration.jpeg",
  imageAlt: "Self-service kiosk with a welcome screen and boarding pass scanner in an airport terminal",
  leftItems: [
    { title: "Interface & Journey Design", description: "Intuitive screen flows reduce user errors, speeding up transaction times." },
    { title: "Backend Connections", description: "API connections send kiosk transactions to your CRM automatically." },
  ],
  rightItems: [
    { title: "Bilingual Interfaces", description: "Arabic and English layouts display correctly, including right-to-left text." },
    { title: "Remote Content Updates", description: "A single network dashboard pushes media changes across all locations." },
  ],
};

export const throwDistanceData = {
  tag: "Versatile Mounting Options",
  heading: "Kiosk Enclosure Formats & \n the Areas They Suit",
  highlightLast: 4 ,
  subhead:
    "Choosing the right enclosure format helps the kiosk fit your space and foot traffic.",
  tablecolumn: [
  { key: "key1", label: "Enclosure Format" },
  { key: "key2", label: "Typical Screen" },
  { key: "key3", label: "Suited To" },
  { key: "key4", label: "Planning Note" },
],
items: [
  {
    key1: "Freestanding floor unit",
    key2: "32 to 55 inch",
    key3: "Lobbies and mall concourses",
    key4: "Cabling needs a floor core or a surface trunking route",
  },
  {
    key1: "Wall mounted unit",
    key2: "22 to 43 inch",
    key3: "Corridors and lift lobbies",
    key4: "Frees floor space where circulation width is tight",
  },
  {
    key1: "Countertop unit",
    key2: "15 to 27 inch",
    key3: "Reception and service counters",
    key4: "Works for seated and standing users at the same desk",
  },
  {
    key1: "Outdoor sealed enclosure",
    key2: "43 to 75 inch",
    key3: "Entrances and open plazas",
    key4: "Sealed body with active cooling and a high-brightness panel",
  },
  {
    key1: "Wall recessed unit",
    key2: "32 to 55 inch",
    key3: "Fit-out and new-build projects",
    key4: "Needs a wall pocket agreed with the main contractor",
  },
],
cta: { 
  title: "Need custom enclosure formats suited to your space?",
  description:"Share your floor plans or installation requirements with our technical team to plan the right hardware deployment for your facility.",
  button:'Book a consultation',
  href: "/contact-it-services-dubai",
  background:"bg-[#F5F9FC]", 
}
};

export const partnersHeaderData = {
  tag: "Our Partners",
  heading: "Brands We Integrate ",
  highlightLast: 1,
}
// The Bose and Shure files have wide empty margins around the artwork, so they get a 1.5x box to look the same size as the others
const paddedLogoBox = "h-[48px] w-[165px] max-w-full lg:h-[66px] lg:w-[225px] 2xl:h-[78px] 2xl:w-[255px] object-contain mx-auto";
export const partnerslogoData = [
  { src: "/assets/images/partners/bose.svg", alt: "Bose logo", className: paddedLogoBox },
  { src: "/assets/images/partners/jbl-by-harman.webp", alt: "JBL by Harman logo" },
  { src: "/assets/images/partners/shure.svg", alt: "Shure logo", className: paddedLogoBox },
  { src: "/assets/images/partners/sony.webp", alt: "Sony logo" },
];

export const recomData = {
  backgroundImage: "/assets/images/digital-kiosk/cta-banner.jpeg",
  mobbanner: "/assets/images/digital-kiosk/mob-cta.jpeg",
  tag: "Get Started",
  heading: "Need expert assistance on your \ndigital kiosk rollout?",
  highlightLast: 9,
  description: "Discuss hardware options, site requirements and deployment schedules with a GS IT kiosk specialist.",
  points: ["Site survey with power and data mapping", "Reach height checked against accessibility requirements", "Enclosure format shortlist for your floor", "Arabic and English on a single build"],
  cta: "Book a consultation",
  ctaHref: "/contact-it-services-dubai",
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on Digital Kiosk Solutions",
  highlightLast: 6,
  faqData: [
    {
      question: "How long does a digital kiosk installation take in Dubai?",
      answer: "A kiosk installation in Dubai typically takes three to six weeks from approved specs to handover. Hardware lead times drive most of the schedule. Sites requiring civil work or wall pockets take longer, as fit-outs must wrap up before hardware placement.",
    },
    {
      question: "What affects the touch screen kiosk price?",
      answer: "Screen size and enclosure design primarily drive the touch screen kiosk price. Integrating peripherals like card readers or printers increases overall costs. Additionally, outdoor models require specialized weather sealing and cooling systems that push pricing higher than indoor units.",
    },
    {
      question: "Can an outdoor digital kiosk handle UAE summer conditions?",
      answer: "Yes, an outdoor digital kiosk handles UAE summers using an IP65-sealed enclosure with active thermal management. Display panels exceeding 2,500 nits maintain clear visibility in direct sunlight. Placing an outdoor interactive kiosk in shaded areas reduces strain on the cooling unit.",
    },
    {
      question: "Do you supply the software or only the hardware?",
      answer: "We supply both components through our digital kiosk solutions. Custom interfaces match your service workflow during the kiosk setup phase. If you use an existing booking or record system, we connect directly using supported APIs.",
    },
    {
      question: "Can the kiosk interface run in Arabic and English?",
      answer: "Yes, both languages run natively within the application, featuring proper right-to-left layout support for Arabic. Users select their preferred language on the initial screen. Adding extra languages requires providing translated text files.",
    },
    {
      question: "What happens if a kiosk stops working after installation?",
      answer: "Support depends on your maintenance agreement. Clients with an active AMC receive remote health checks and scheduled field service. Without an AMC, we stay reachable through the settling-in period after handover, and later site visits are billed individually.",
      links: [{ text: "Clients with an active AMC receive remote health checks and scheduled field service", href: "/av-annual-maintenance-contract" }],
    },
    {
      question: "Can existing screens be converted into interactive digital kiosks?",
      answer: "Yes, adding a touch overlay and compatible mount turns a commercial panel into an interactive digital kiosk. Consumer TVs are not recommended for this conversion because they are not rated for continuous all-day operation.",
    },
    {
      question: "How do you set up kiosk hardware in an occupied building?",
      answer: "We schedule the process in phases to prevent disruption to daily operations. Technicians who set up kiosk hardware complete mounting and cable runs after business hours. Content configuration and system testing take place the next day.",
    },
    {
      question: "Are digital signage kiosks and self service kiosks the same thing?",
      answer: "No, digital signage kiosks display promotional content to passersby, while self-service units process user inputs and transactions. Certain deployments run both functions together on a single kiosk screen.",
      links: [{ text: "digital signage kiosks display promotional content to passersby", href: "/digital-signage-solutions" }],
    },
    {
      question: "Can kiosks be relocated or repurposed later?",
      answer: "Freestanding units move easily if the new spot offers power and network drops. Wall-mounted or recessed models require wall repairs at the old location. Updating the software can change the kiosk's function, and new modules can be added where the service needs them.",
    },
  ],
};

export const WifiServicesData = {
  tag: "Add-On Components",
  heading: "Custom Peripheral Modules: \nOptimizing Interactive Kiosks",
  highlightLast: 3,
  subhead: "Module choice decides what a visitor can complete at touch screen kiosks without reaching a staffed counter.",
  items: [
    { image: "/assets/images/digital-kiosk/add-on-1.jpeg", title: "Card Payment Terminal", description: "Contactless and chip acceptance, set up with your acquiring bank in the UAE." },
    { image: "/assets/images/digital-kiosk/add-on-2.jpeg", title: "Receipt & Ticket Printer", description: "Thermal output handles fast token generation and customer transaction slips." },
    { image: "/assets/images/digital-kiosk/add-on-3.jpeg", title: "Barcode & QR Scanner", description: "Optical sensors scan mobile booking codes and printed access passes instantly." },
    { image: "/assets/images/digital-kiosk/add-on-4.jpeg", title: "ID & Passport Reader", description: "Optical extraction captures guest credentials for swift visitor entry workflows." },
    { image: "/assets/images/digital-kiosk/add-on-5.jpeg", title: "Camera & Badge Photo", description: "Visitor photos are added to entry badges and stored under your privacy policy." },
    { image: "/assets/images/digital-kiosk/add-on-6.jpeg", title: "Assistance Call Button", description: "Instant notifications signal floor staff whenever a user requires manual help." },
  ],
};

export const IndustriesHeaderData = {
  tag: "Key Environments",
  heading: "Kiosk Deployments \nSupporting Various Venues",
  highlightLast: 3,
  subhead: "Different commercial facilities require specific physical builds to match unique floor spaces.",
  data: [
    { icon: "ShoppingCart", title: "Retail Chains & Malls", description: "Interactive floor maps help shoppers locate stores quickly.", href: "" },
    { icon: "Handshake", title: "Hospitality & Hotels", description: "Lobby reception screens manage check-ins and concierge info.", href: "" },
    { icon: "Hospital", title: "Healthcare & Clinics", description: "Patient intake and queue token issuance happen at entryways.", href: "" },
    { icon: "Landmark", title: "Government & Public Service", description: "Service centers automate document submission and bill pay.", href: "" },
    { icon: "GraduationCap", title: "Education & Campuses", description: "Digital navigation displays guide students across campus.", href: "" },
    { icon: "Building", title: "Corporate & Office Towers", description: "Fast badge printing speeds up visitor arrivals at reception.", href: "" },
    { icon: "CreditCard", title: "Banking & Finance", description: "Branch locations distribute queue passes for account desks.", href: "" },
  ],
  industryCTA: {
    title: "Your Environment",
    description: "Send your floor layout drawings to customize unit placements.",
    href: "/contact-it-services-dubai",
  },
};

export const postdevelopmentData = {
  tag: "Deployment Procedure",
  heading: "Interactive Kiosk Rollout, \nPlanned Stage by Stage",
  highlightLast: 4,
  subhead: "Structured implementation stages prepare physical sites ahead of kiosk installation.",
  data: [
    { number: "01", title: "Requirement Review", description: "Core user tasks and target visitor volumes are mapped out during early reviews." },
    { number: "02", title: "Site Survey", description: "We check power outlets, network cabling and floor space at each kiosk location." },
    { number: "03", title: "Hardware & Software Scope", description: "Final technical specifications receive official client sign-off before ordering." },
    { number: "04", title: "Build & Configuration", description: "Our team loads your software, configures each kiosk and brings it to site for fit-out." },
    { number: "05", title: "Installation & Commissioning", description: "Kiosks are mounted on site, connected and tested before they open to visitors." },
    { number: "06", title: "Handover & Training", description: "Staff get full administrative documentation and hands-on operational guidance." },
  ],
};

// Client reviews (testimonialsData in common/data.ts) left out on this page, by name: this one is about a theater installation
export const hiddenReviewNames = ["Mark Jestony Catolos"];

export const relatedServicesData = {
  tag: "Related Services",
  heading: "Services That Work with \nYour Digital Kiosks",
  highlightLast: 3,
  subhead: "",
  data: [
    { title: "Digital Signage", description: "Screens for promotions, notices and directions.", href: "/digital-signage-solutions" },
    { title: "Queue Management System", description: "Ticketing and service counters connected to your kiosks.", href: "/queue-management-system" },
    { title: "Interactive Displays", description: "Touch screens for meetings, teaching and presentations.", href: "/interactive-display-solutions" },
    { title: "Structured Cabling", description: "Tested data cabling to each kiosk location.", href: "/structured-cabling-company" },
  ],
};
