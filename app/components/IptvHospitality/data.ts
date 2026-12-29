 import { portfolioData, testimonialsData } from "../common/data";

export const bannerData = {
  tag: "HOSPITALITY & HEALTHCARE IPTV · DUBAI & UAE · SINCE 2013",
  heading: "IPTV for Hotels & Hospitals: \n Site-Wide Rollouts Across the UAE",
  highlightLast: 5,
  description: "GS IT delivers customized IPTV solutions, unifying guest and patient displays with your existing property management and clinical systems.",
  backgroundImage: "/assets/images/iptv-hospitality/banner.jpeg", 
  mobbanner: "/assets/images/iptv-hospitality/mob-banner.jpeg", 
  backgroundImageAlt: "Guest relaxing on a hotel bed watching an in-room IPTV screen",
  points:[
   { value: `${portfolioData.years}+ years`, desc:"Of network & AV deployments in the UAE"},
   { value: `End-to-end`, desc:"Site survey & design to commissioning"},
   { value: `Multi-site`, desc:"Scales from one property to an entire chain"},
   { value: `AMC support`, desc:"Ongoing management after IPTV rollout"}
  ],
  buttons: [
    {
      text: "Explore our solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      // Scrolls to the "Enterprise IPTV Deployment" section (id set in Index.tsx); no address on hover
      href: "#solutions",
      hideUrl: true,
    },
    {
      text: "Talk to experts",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#popup-quote",
      hideUrl: true,
    }  
  ],
};   
 export const overviewData = {
  tag: "Overview",
  heading: "One Platform for \n Live TV, Services & Screen Control",
    highlightLast: 6,
  subhead:
    "GS IT plans each IPTV system around the way your hotel or healthcare facility already runs. The platform delivers live TV channels in HD, with 4K where the channel and screen support it, plus video on demand, promotional in-room channels and digital signage through smart TVs or set-top boxes. Guest service requests and viewing analytics are managed from one central dashboard.",

  featured: {
    image: "/assets/images/iptv-hospitality/main.jpeg",
    alt: "Nurse operating an in-room IPTV display beside a patient bed",
    title: "Sector-Specific Builds",
    description:
      "Hotel and hospital screens follow different content rules, and we specify each build to match the setting.",
  },

  cards: [
    {
      titleLines: ["Property-", "Wide Coverage"],
      description:
        "A single headend feeds public area displays and back-of-house screens alongside the rooms themselves.",
    },
    {
      titleLines: ["Vendor-", "Neutral Design"],
      description:
        "Hardware and middleware are selected against your brief so the platform stays open for later change.",
    },
    {
      titleLines: ["Phased", "Live Deployment"],
      description:
        "Floors move over in stages so that occupied rooms and active wards keep running through the full rollout.",
    },
  ],

  accentCard: {
    description:
      "GS IT brings network, cabling and AV specialists together for your hospitality and healthcare IPTV build, with one point of contact for the whole project.",
  },
};
 export const zoneCoverageData = {
  tag: "Where We Deploy",
  heading: "Zone-by-Zone \n IPTV Coverage",
  highlightLast: 2,
  subhead:
    "IPTV for hospitality and healthcare zones is planned by area to suit how guests, patients and staff use each space.",

  columns: [
    {
      title: "Hospitality Zones",
      zones: [
        {
          title: "Guest Rooms & Suites",
          description:
            "Personalized welcome screens, room service ordering and folio viewing.",
        },
        {
          title: "Service Staff Stations",
          description:
            "Once staff mark a room as inspected, the update reaches the front desk property management system (PMS).",
        },
        {
          title: "Extended Stay Residences",
          description:
            "Utility tracking, maintenance requests and channel packs set by language.",
        },
        {
          title: "Spa & Wellness Treatment",
          description:
            "Ambient visuals and soundscapes synchronized with treatment guidance.",
        },
      ],
    },
    {
      title: "Healthcare Zones",
      zones: [
        {
          title: "Inpatient Rooms & VIP Wards",
          description:
            "Billing views, meal ordering and an automatic privacy wipe on discharge.",
        },
        {
          title: "Chemotherapy & Dialysis Bays",
          description:
            "Secure casting and schedule tracking support long treatment sessions.",
        },
        {
          title: "Maternity & Pediatric Units",
          description:
            "Nurses push prescribed videos and central filtering blocks unsuitable apps.",
        },
        {
          title: "Rehabilitation & Care Homes",
          description:
            "A simplified interface supports meal choices and approved video calling.",
        },
      ],
    },
  ],
};
export const whyChooseUsData = {
  tag: "WHY CHOOSE US",
  heading: "Strengths We Bring to Your \n Hotel & Hospital IPTV Rollouts",
  highlightLast: 5,
  subhead: `Coordinated management of cabling, network and IPTV deployment reduces the time hotel and healthcare sites spend dealing with separate suppliers.`,
  points: [
    {
      title: "Single Accountable Contract",
      description: "Responsibility for the full scope stays with one supplier under a single agreement.",
    },
    {
      title: "Installation Around Occupancy",
      description: "Room downtime is planned ahead against your occupancy and housekeeping schedules.",
    },
    {
      title: "Dubai-Based Engineering Team",
      description: "Our Dubai team delivers each IPTV deployment, with experience in regional hotel and hospital rollouts.",
    },
    {
      title: "Data Handling Compliance",
      description: "Patient and guest data rules, including UAE storage, are agreed before design sign-off.",
    },
    {
      title: "Content Rights Guidance",
      description: "We map out the channel and streaming rights a commercial property needs before ordering.",
    },
    {
      title: "Retrofit-Ready Surveys",
      description: "Existing risers are checked for reusable cabling before any new containment is proposed.",
    },
  ],
}
 export const integrationsData = {
  tag: "Integrations",
  heading: "Connecting Your IPTV Platform \n with Systems Across the Site",
  highlightLast: 5,
  subhead:
    "Integrating IPTV for hotels and medical wards directly with site platforms simplifies routine facility operations.",

  featured: {
    image: "/assets/images/iptv-hospitality/main2.jpeg",
    alt: "Doctor and child watching an in-room IPTV screen in a hospital ward",
  },

  cards: [
    {
      title: "Property Management System",
      description:
        "Guest names, orders and billing details appear on the room screen.",
    },
    {
      title: "Hospital Information System (HIS)",
      description:
        "The HIS supplies limited patient details that link each bed to its assigned screen.",
    },
    {
      title: "Nurse Call Platforms",
      description:
        "Compatible nurse call systems can receive bedside requests from the screen.",
    },
    {
      title: "Personal Device Casting",
      description:
        "Personal media streams over isolated networks that keep guest and patient data separate.",
    },
    {
      title: "Digital Signage Network",
      description:
        "Central media libraries automatically feed visual updates to public screens.",
    },
    {
      title: "Network & Wi-Fi Layer",
      description:
        "Dedicated VLANs and traffic priority limit the effect of video on other services.",
    },
  ],

  cta: { 
  title: "Worried your legacy platform won't integrate?",
  description:"Our team documents interface constraints early to outline a practical update path.",
  button:'Talk to an IPTV expert',
  href: "#popup-quote",
  hideUrl: true,
  background:"bg-[#F5F9FC]",
   
}
};
 
 
export const BridgingData = {
  tag: "OWNERSHIP & SUPPORT",
  heading: "Post-Handover: \n What You Own & What We Deliver",
  highlightLast: 7,
  subhead: "Project sign-off transfers total administrative control of the IPTV system to your hotel or healthcare teams, backed by optional annual maintenance contract (AMC) plans.",
  headers: {
    scenario: "What Your Team Receives at Handover",
    with: "Available Under AMC",
  },
  table: [
    {
      scenario: "Administrator credentials for the content platform",
      with: "Proactive monitoring of the platform and streams",
    },
    {
      scenario: "As-built drawings and rack layout records",
      with: "Firmware and middleware update cycles",
    },
    {
      scenario: "Channel lineup and interface configuration files",
      with: "On-site fault attendance, with hardware quoted separately",
    },
    {
      scenario: "Device inventory with room and serial mapping",
      with: "Seasonal content and channel lineup changes",
    },
    {
      scenario: "Training for front-desk and operations staff",
      with: "Scheduled system health reviews",
    },
    {
      scenario: "Written fault-reporting and escalation procedure",
      with: "Interface refresh work during rebranding",
    },
  ],
  cta: {
    title: "Need long-term reliability without technical overhead?",
    description: "GS IT's AMC plans protect IPTV setups through scheduled health checks, firmware updates and agreed response times.",
    button: "Discover AMC options",
    href: "/av-annual-maintenance-contract",
    background: "bg-[#F5F9FC]",
  
  },
};
export const howweworkData = {
  tag: "DELIVERY PHASES",
  heading: "How an IPTV Deployment Runs \n from Survey to Handover",
  highlightLast: 4,
  subhead:
    "Delivery of hospitality IPTV solutions follows a structured sequence, with scope and design agreed before installation begins.",
  data: [
    {
      number: "01",
      title: "Site Survey",
      description:
        "Our engineers inspect rooms and risers to record cabling, power and display points.",
    },
    {
      number: "02",
      title: "Requirement Workshop",
      description: "Content needs and integration points are agreed with your operations and IT leads.",
    },
    {
      number: "03",
      title: "System Design & BOQ",
      description: "Headend, network and endpoint specifications are issued in one costed bill of quantities (BOQ).",
    },
    {
      number: "04",
      title: "Staging & Configuration",
      description: "Before installation, we prepare the middleware, channels and screen branding.",
    },
    {
      number: "05",
      title: "Installation & Testing",
      description: "Devices are mounted and tested floor by floor to suit occupancy schedules on site.",
    },
    {
      number: "06",
      title: "Handover & Training",
      description: "Operations staff are trained and the complete documentation set passes to your team.",
    },
  ],
};
export const solutionData = {
  tag: "OUR SOLUTIONS",
  heading: "Enterprise IPTV Deployment in \n Hospitality & Healthcare Sites",
  highlightLast: 4,
  subhead:
    "GS IT's IPTV solution for hotels and healthcare sites brings the headend, room screens and content management into one system.",
  items: [
    {
      image: "/assets/images/iptv-hospitality/solution1.jpeg",
      imageAlt: "IPTV headend encoder unit with coaxial inputs and network ports",
      title: "IPTV Headend & Distribution",
      description: "We size encoders and streaming servers to match the full channel count on site.",
    },
    {
      image: "/assets/images/iptv-hospitality/solution2.jpeg",
      imageAlt: "Wall-mounted welcome display in a hotel reception lounge",
      title: "Guest Room Television Systems",
      description: "Commercial screens are mounted and connected to the IPTV platform across all guest rooms and suites.",
    },
    {
      image: "/assets/images/iptv-hospitality/solution3.jpeg",
      imageAlt: "Patient using a bedside touchscreen terminal in a hospital bed",
      title: "Bedside Patient Terminals",
      description: "Arm-mounted touchscreens at each bed include handsets and pillow speakers.",
    },
    {
      image: "/assets/images/iptv-hospitality/solution4.jpeg",
      imageAlt: "IPTV content management interface shown on a desktop monitor",
      title: "Interface Design & Branding",
      description: "Before launch, we apply custom menus and property branding across the screens.",
    },
    {
      image: "/assets/images/iptv-hospitality/solution5.jpeg",
      imageAlt: "Person at a computer showing a protected padlock security screen",
      title: "Security & Session Isolation",
      description: "VLAN segmentation protects room devices, and the platform clears user data after each stay.",
    },
    {
      image: "/assets/images/iptv-hospitality/solution6.jpeg",
      imageAlt: "Hotel TV showing a language selection menu over a Dubai skyline",
      title: "Multilingual Content Setup",
      description: "Interfaces support Arabic and English, with more languages added for your guests.",
    },
  ],
};
 
 
  export const partnersData = {
  tag: " Our Partnership",
  heading: "Brands We Integrate ",
  highlightLast: 1 , 
  };
  export const logoData= [
  { src: "/assets/images/iptv-hospitality/partner1.svg", alt: "Polywall" },
  { src: "/assets/images/iptv-hospitality/partner2.svg", alt: "Logitech" },
  { src: "/assets/images/iptv-hospitality/partner3.svg", alt: "Barco" },
  { src: "/assets/images/iptv-hospitality/partner4.svg", alt: "HP Poly" },
  { src: "/assets/images/iptv-hospitality/partner5.svg", alt: "VuWall" },
]  ; 
 
export const recomData = {
    backgroundImage: "/assets/images/iptv-hospitality/ctabanner.jpeg", 
  mobbanner: "/assets/images/iptv-hospitality/mobctabanner.jpg", 
  tag: "Get Started",
  heading: "Elevate Guest Experience & \n Streamline Patient Care with IPTV",
    highlightLast: 10,
  description: "Speak with our Dubai-based IPTV experts to evaluate your venue requirements and plan the deployment.",
 cta: "Book a consultation",
 ctaHref: "#popup-quote",
 ctaHideUrl: true,
 points:["Room-by-room site survey","Channel & content planning","PMS & HIS integration scope","Phased cutover around occupancy"]
 }; 
 
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions About \n Hotel & Hospital IPTV",
  highlightLast: 4,
  faqData: [
  {
    question: "Can IPTV be installed in a hotel that is already open?",
    answer: "Yes. Installations of IPTV for hotels progress floor by floor to keep rooms available for booking. Work windows are aligned with the front office and housekeeping teams in advance. Our IPTV hospitality solutions include this phasing, with headend and riser tasks scheduled during low-occupancy periods.",
  },
  {
    question: "How much bandwidth does each room need?",
    links: [{ text: "Network planning", href: "/network-solutions" }],
    answer: "As a planning guide, allow 8 to 12 Mbps per screen for HD and up to 25 Mbps for 4K. Exact requirements depend on chosen codecs. Network planning covering IPTV for hotels and clinical wards sizes switches and uplinks for live channels and the number of screens streaming on demand.",
  },
  {
    question: "Do we need set-top boxes or can smart televisions be used?",
    answer: "Smart TVs and external set-top boxes both work, but their fit depends on site infrastructure. Commercial smart TVs eliminate extra hardware by running IPTV software directly on System-on-Chip (SoC) displays. However, set-top boxes are necessary when integrating legacy non-smart screens into the IPTV platform or when precise hardware standardization is needed across mixed TV models.",
  },
  {
    question: "Can the platform connect to our property management or hospital information system?",
    answer: "Yes, if your PMS or HIS offers a compatible interface. Hospitality IPTV solutions link to front-office tools for welcome messages and billing views. An IPTV system for hospitals uses basic patient details from the HIS to match each bed with its screen.",
  },
  {
    question: "How long does a deployment take for a mid-sized property?",
    links: [{ text: "existing structured cabling", href: "/structured-cabling-company" }],
    answer: "Deployment usually takes a few weeks for a mid-sized property, depending on room count and occupancy. Design and procurement come first, followed by phased floor installations. Properties with existing structured cabling can often complete the project sooner.",
  },
  {
    question: "Can guests and patients sign in to their own streaming accounts?",
    answer: "Yes, personal account streaming can be enabled across guest rooms and wards. Session controls keep each guest's or patient's account separate from other rooms. Personal credentials wipe automatically from the terminal upon guest checkout or patient discharge.",
  },
  {
    question: "How is an IPTV hospital deployment kept separate from clinical data?",
    answer: "Streaming traffic runs on a dedicated VLAN, apart from clinical systems. An IPTV hospital network receives only the patient details needed for the agreed services, such as bed matching, billing views and meal ordering. Data handling is agreed with your compliance team against the UAE healthcare rules that apply.",
  },
  {
    question: "Do you provide monitoring and support once the system is live?",
    links: [{ text: "available through an AMC", href: "/av-annual-maintenance-contract" }],
    answer: "Post-launch support for an IPTV hospital or hotel deployment is available through an AMC. Without an active agreement, project delivery ends at handover after technical training and documentation, and later requests are handled on an ad hoc basis. Most operators choose an AMC for continued maintenance and support.",
  },
  {
    question: "Can our existing televisions be reused?",
    answer: "Often, yes. Commercial smart TVs that support the chosen platform can run it directly, while most other screens with an HDMI port can use a set-top box. A detailed site survey confirms which screens are suitable to keep.",
  },
  {
    question: "Can one platform cover several hotels or hospital sites?",
    answer: "Yes. Centralized management allows multi-property operators to run IPTV for hospitality and medical sites from one interface. Each venue maintains custom branding and channel lists. Groups managing a hospital IPTV network can set different content and access profiles for each location, supporting regional facility expansion across the UAE.",
  },
],
};
// Client reviews: the shared list without the Raha International School quote (an AV and theatre lighting and sound job,
// not IPTV). Add an approved hotel, hospital or IPTV quote here when GS IT supplies one.
export const reviewData = testimonialsData.review.filter((r) => r.name !== "Mark Jestony Catolos");
