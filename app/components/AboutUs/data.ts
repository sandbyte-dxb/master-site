import { contactData, portfolioData } from "@/app/components/common/data";
// Add this export to your page's data.ts
export const aboutIntroData = {
  tag: "About GS IT · Since 2013 · Dubai, UAE",
  heading: "Your IT Partner for Every\nTechnology Layer",
  highlightLast: 2,
  subhead:
    "From designing your infrastructure to securing it and keeping it running, GS IT handles every technology need UAE businesses have with the right expertise, a single point of contact and long-term support.",

  buttons: [
    {
      text: "Meet Our Team",
      icon: "ArrowDown",
      bgButton: "bg-primary",
      dark: true,
      href: "#our-people",
      hoverScroll: true,
      hideUrl: true,
    },
    {
      text: "Connect with us",
      icon: "ArrowDown",
      bgButton: "bg-white",
      dark: false,
      href: "#contact",
      hoverScroll: true,
      hideUrl: true,
    },
  ],
  // employee-001.png ... employee-114.png in /public/assets/images/about/employees/.
  // The first 12 keep the design's order; the rest follow, and the collage scrolls up through all of them.
  team: (() => {
    const first = [5, 6, 4, 7, 3, 8, 9, 2, 10, 1, 12, 11];
    const rest = Array.from({ length: 117 }, (_, i) => i + 1).filter((n) => !first.includes(n));
    return [...first, ...rest].map((n) => `/assets/images/about/employees/employee-${String(n).padStart(3, "0")}.png`);
  })(),
};

export const drivesData = {
  tag: "At a Glance",
  heading: "What Defines Us",
  highlightLast: 2,
  subhead:
    "Our priority is to understand what your business needs and recommend technology that serves a clear purpose.",
  items: [
    { icon: "Lock", title: "Secure by Design", description: "Security begins at the design stage and continues through installation and support." },
    { icon: "Zap", title: "Responsive & Reliable", description: "Agreed response times and a clear escalation path keep your support requests moving." },
    { icon: "Handshake", title: "One Accountable Partner", description: "Specialist teams design, install and support your systems, with GS IT responsible throughout." },
    { icon: "TrendingUp", title: "Business Goals First", description: "We learn what your business needs to achieve before recommending any technology to support it." },
  ],
};

export const visionData = {
  heading: "Where We Are Heading",
  highlightLast: 3,
  items: [
    { icon: "Binoculars", title: "Our {{Vision}}", description: "To be known in the UAE for the systems we built and kept running and for the trust our clients place in us year after year." },
    { icon: "Target", title: "Our {{Mission}}", description: "To be the first company UAE businesses call for any technology need, and to earn that by giving straight advice and staying responsible long after handover." },
  ],
};

export const valuesData = {
  heading: "Our Values",
  highlightLast: 1,
  items: [
    { icon: "LaptopMinimalCheck", title: "Honest", description: "We recommend what your business actually needs after proper site assessments." },
    { icon: "Star", title: "Proactive", description: "Regular monitoring and maintenance help catch issues early and reduce disruption." },
    { icon: "Target", title: "Precise", description: "Every implementation is planned around your needs and tested before handover." },
    { icon: "HeartHandshake", title: "Transparent", description: "You see the scope, timeline and costs in writing before you sign a contract." },
    { icon: "ShieldUser", title: "Responsible", description: "Our engineers take ownership of your system through installation, handover and support." },
    { icon: "SearchCheck", title: "Committed", description: "Long-term partnerships matter to us, and reliable delivery is how we earn them." },
  ],
};

export const teamData = {
  tag: "Our People",
  heading: "The Team Behind the Work",
  highlightLast: 0,
  subhead:
    "Every domain we cover has an actively trained, certified team, always ahead of the technology they deploy.",
  slides: [
    { src: "/assets/images/about/team-christmas.webp", alt: "GS IT team Christmas group photo with Santa hats" },
    // position: the part of the photo the wide slider crop keeps, so everyone stays in view
    { src: "/assets/images/about/team-office.webp", alt: "GS IT team group photo inside the office", position: "center 78%" },
    { src: "/assets/images/about/team-desert.webp", alt: "GS IT team group photo on desert sand dunes under a blue sky" },
    { src: "/assets/images/about/team-mountains.webp", alt: "GS IT team group photo outdoors in front of rocky mountains", position: "center 70%" },
  ],
  stats: [
    { value: "150+", desc: "Experts across all domains, including 100+ certified engineers" },
    { value: "24/7", desc: "Remote helpdesk support around the clock, depending on your service plan" },
    { value: "L1–L3", desc: "Engineers at every support level, for routine requests and complex issues" },
    { value: "UAE", desc: "Compliance-aligned services, covering TDRA, PDPL and SIRA in Dubai" },
  ],
};


export const companiesData = {
  tag: "Four divisions. Deep expertise in each.",
  heading: "GS Group\nof Companies",
  highlightLast: 1,
  subhead:
    "GS Group brings four specialist divisions under one roof, each independently certified and equipped to collaborate on complex technology projects.",
  items: [
    {
      logo: {
        src: "/assets/images/about/gs-it.svg",
        alt: "GS IT",
        width: 108,
        height: 32,
      },
      color: "#114A9F",
      title: "IT Support & Services",
      href: "/it-services-dubai",
      description:
        "Managed IT, cloud, cybersecurity and network solutions, with helpdesk support across the UAE.",
    },
    {
      logo: {
        src: "/assets/images/about/gs-av.svg",
        alt: "GS AV",
        width: 124,
        height: 32,
      },
      color: "#1FA58A",
      title: "AV Solutions",
      href: "/audio-video-solutions",
      description:
        "AV design, installation, programming and support for workplaces, venues and public spaces.",
    },
    {
      logo: {
        src: "/assets/images/about/gs-security.svg",
        alt: "GS IT Security",
        width: 227,
        height: 32,
      },
      color: "#9ACA3C",
      title: "ELV & Physical Security",
      href: "/elv-company-in-dubai",
      description:
        "Security and business communication systems, with SIRA-approved installation in Dubai.",
    },
    {
      logo: {
        src: "/assets/images/about/gs-digital.svg",
        alt: "GS Digital",
        width: 147,
        height: 32,
      },
      color: "#E03A34",
      title: "Digital Transformation",
      description:
        "Business applications, AI and digital assets that support the way your company operates.",
    },
  ],
};

export const clientsData = {
  tag: "Clients",
  heading: "Trusted by 1,500+\nUAE Organizations",
  highlightLast: 2,
  stats: [
    { value: "98%", label: "Of clients stay with us" },
    { value: "4.8/5", label: "Google rating", icon: "/assets/images/about/google.svg" },
    { value: `${portfolioData.years}+ years`, label: "Supporting business technology" },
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
  tag: "Get in Touch",
  heading: "Tell us what \nyou're working on",
  highlightLast: 7,
  text: "A few details about your sites or systems are enough to begin, even if the scope is still being defined.",
  steps: [
    "Submit the form with your contact details and requirements.",
    "A specialist for the relevant area reviews your inquiry.",
    "We contact you to suggest next steps, such as a call or an assessment.",
  ],
  image: "/assets/images/home/cta.jpg",
  form: {
    title: "Book a Consultation",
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
      'If you are unsure which service applies, choose "Not sure yet" and we will direct your request to the relevant team.',
    placeholders: { name: "Your name", company: "Company name", email: "Your email address" },
    messageLabel: "Message",
    messagePlaceholder: "Sites, systems, timeline or the problem you want to solve",
    submitText: "Submit request",
    note: "We only use your details to reply to this inquiry.",
    doneText: "Thank you. A GS IT specialist will review your inquiry and contact you shortly.",
    errorText: `Sorry, your inquiry did not send. Please try again, or call us on ${contactData.phone}.`,
  },
};
