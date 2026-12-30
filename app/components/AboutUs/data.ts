import { contactData, portfolioData } from "@/app/components/common/data";
// Add this export to your page's data.ts
export const aboutIntroData = {
  tag: "About GS IT · Since 2013 · Dubai, UAE",
  heading: "Your IT Partner for Every\nTechnology Layer",
  highlightLast: 2,
  subhead:
    "From designing your infrastructure to securing it and keeping it running, GS IT handles every technology need UAE businesses have with a single accountable team built to see it through.",
 
  button: {
    text: "Meet Our Team",
    icon: "ArrowDown",
    bgButton: "bg-primary",
    dark: true,
    href: "#our-people",
    hoverScroll: true,
    hideUrl: true,
  },
  // employee-001.png ... employee-117.png in /public/assets/images/about/employees/.
  // The first 12 keep the design's order; the rest follow, and the collage scrolls up through all of them.
  team: (() => {
    const first = [5, 6, 4, 7, 3, 8, 9, 2, 10, 1, 12, 11];
    const rest = Array.from({ length: 117 }, (_, i) => i + 1).filter((n) => !first.includes(n));
    return [...first, ...rest].map((n) => `/assets/images/about/employees/employee-${String(n).padStart(3, "0")}.png`);
  })(),
};

export const drivesData = {
  tag: "What Drives Us",
  heading: "What Drives Us",
  highlightLast: 2,
  subhead:
    "We are not here to upsell technology. We are here to tell you what you actually need across every system, domain and challenge.",
  items: [
    { icon: "Lock", title: "Secure by Design", description: "Security is our first priority, built into every technology layer we deploy." },
    { icon: "Zap", title: "Responsive & Reliable", description: "Fast support with strict SLAs, clear escalation, and defined response times." },
    { icon: "Handshake", title: "One Accountable Partner", description: "One team designs, installs and supports your systems, so you always know who is responsible." },
    { icon: "TrendingUp", title: "Focused on Business Outcomes", description: "We start with what your business needs to achieve, then recommend the technology that supports it." },
  ],
};

export const visionData = {
  tag: "Vision and Mission",
  heading: "Where We Are Heading",
  highlightLast: 3,
  items: [
    { icon: "Binoculars", title: "Our {{Vision}}", description: "To be known in the UAE for the systems we built and kept running, not for our size." },
    { icon: "Target", title: "Our {{Mission}}", description: "To be the first company UAE businesses call for any technology need, and to earn that by giving straight advice and staying responsible long after handover." },
  ],
};

export const valuesData = {
  tag: "Our Values",
  heading: "Our Values",
  highlightLast: 1,
  items: [
    { icon: "LaptopMinimalCheck", title: "Honest", description: "We recommend what your business actually needs after proper site assessments." },
    { icon: "Star", title: "Proactive", description: "Our team monitors and maintains your systems to catch issues early and reduce disruption." },
    { icon: "Target", title: "Precise", description: "Every implementation is planned around your needs and tested before handover." },
    { icon: "HeartHandshake", title: "Transparent", description: "All project scopes, timelines, and expenses are fully finalized prior to signing contracts." },
    { icon: "ShieldUser", title: "Responsible", description: "Our engineers own accountability for your system from the initial scope through support." },
    { icon: "SearchCheck", title: "Committed", description: "We focus on building long-term corporate partnerships through reliable project delivery." },
  ],
};

export const teamData = {
  tag: "Our People",
  heading: "The Team Behind the Work",
  highlightLast: 0,
  subhead:
    "Engineers, programmers and support staff across IT, security, cloud and AV.\nEach discipline has its own specialists, certified on the systems they install.",
  slides: [
    { src: "/assets/images/about/team-christmas.webp", alt: "GS IT team Christmas group photo with Santa hats" },
    { src: "/assets/images/about/team-1.webp", alt: "GS IT team at Dubai Marina at night" },
    { src: "/assets/images/about/team-2.jpeg", alt: "GS IT colleagues standing together at a team buffet" },
    { src: "/assets/images/about/team-3.jpeg", alt: "GS IT colleagues taking a group selfie at an evening get-together" },
    { src: "/assets/images/about/team-4.jpeg", alt: "GS IT team group photo outside an office building" }, 
  ],
  stats: [
    { value: "150+", desc: "Specialists across IT, cloud, security & AV, including 100+ certified engineers" },
    { value: "24/7", desc: "Always-on remote helpdesk" },
    { value: "L1–L3", desc: "Engineers at every support level" },
    { value: "UAE", desc: "SIRA approved, and compliance-aligned with TDRA and more" },
  ],
};


export const companiesData = {
  tag: "Four divisions. Deep expertise in each.",
  heading: "GS Group\nof Companies",
  highlightLast: 1,
  subhead:
    "GS Group brings four specialist divisions under one roof. Each is independently certified, and they work together on complex technology projects.",
  items: [
    {
      logo: { src: "/assets/images/about/gs-it.svg", alt: "GS IT", width: 108, height: 32 },
      color: "#114A9F",
      title: "IT Infrastructure & Managed Services",
      href: "/it-services-dubai",
      description: "Managed IT, cloud, network solutions and helpdesk in the UAE. The team behind your technology.",
    },
    {
      logo: { src: "/assets/images/about/gs-av.svg", alt: "GS AV", width: 124, height: 32 },
      color: "#1FA58A",
      title: "Audio Visual Integration",
      href: "/audio-video-solutions",
      description: "Boardroom, auditorium & command center design. Fully tested setups with training.",
    },
    {
      logo: { src: "/assets/images/about/gs-security.svg", alt: "GS IT Security", width: 227, height: 32 },
      color: "#9ACA3C",
      title: "Physical Security Systems",
      href: "/cctv-solutions",
      description: "SIRA approved CCTV and access control solutions that meet UAE regulatory standards.",
    },
    {
      logo: { src: "/assets/images/about/gs-digital.svg", alt: "GS Digital", width: 147, height: 32 },
      color: "#E03A34",
      title: "Digital Transformation",
      description: "One team handles your brand growth, from website design to ongoing digital marketing.",
    },
  ],
};

export const clientsData = {
  tag: "Clients",
  heading: "Trusted by 1,500+\nUAE Organizations",
  highlightLast: 2,
  stats: [
    { value: "98%", label: "of clients stay with us" },
    { value: "4.8/5", label: "Google rating", icon: "/assets/images/about/google.svg" },
    { value: `${portfolioData.years}+ years`, label: "serving UAE businesses" },
  ],
  logos: [
    { src: "/assets/images/about/dubai-municipality.svg", alt: "Dubai Municipality", width: 190, height: 107 },
    { src: "/assets/images/about/emaar.svg", alt: "Emaar", width: 190, height: 107 },
    { src: "/assets/images/about/dubai-holding.svg", alt: "Dubai Holding", width: 190, height: 107 },
    { src: "/assets/images/about/bvlgari.svg", alt: "Bvlgari", width: 190, height: 107 },
    { src: "/assets/images/about/mercedes-benz.svg", alt: "Mercedes-Benz", width: 190, height: 107 },
    { src: "/assets/images/about/nakheel.svg", alt: "Nakheel", width: 190, height: 107 },
  ],
};
export const ctaData = {
  tag: "Contact",
  heading: "Tell us what \nyou're working on",
  highlightLast: 7,
  text: "Share what you know so far, even if the scope isn't defined yet.",
  steps: [
    "Send the form. A few lines about your sites or systems are enough.",
    "A specialist for the relevant area reviews your inquiry.",
    "We contact you to suggest next steps, such as a call or an assessment.",
  ],
  image: "/assets/images/home/cta.jpg",
  form: {
    title: "Send an inquiry",
    sub: "Fields marked * are required.",
    serviceLabel: "Service",
    servicePlaceholder: "Choose an option",
    services: [
      "Managed IT",
      "Cloud & AI",
      "Cybersecurity",
      "IT Infrastructure",
      "Audio Visual",
      "ELV & Surveillance",
      "Not sure yet",
    ],
    serviceHelp:
      'Not sure which service you need? Choose "Not sure yet" and a specialist will review your inquiry and suggest next steps.',
    messageLabel: "Message",
    messagePlaceholder: "Sites, systems, timeline or the problem you want to solve",
    submitText: "Contact Us",
    note: "We only use your details to reply to this inquiry.",
    doneText: "Thank you. A GS IT specialist will review your inquiry and contact you shortly.",
    errorText: `Sorry, your inquiry did not send. Please try again, or call us on ${contactData.phone}.`,
  },
};