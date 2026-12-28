import { portfolioData } from "@/app/components/common/data";
import { biometricAttendanceLogos, logoList } from "@/app/components/common/logos";

// Biometric attendance page (/biometric-attendance-solutions-dubai), moved from the CMS as static content.
// Images: the page folder is public/assets/images/biometric-attendance/ (see the file names below).

export const bannerData = {
  tag: "Biometric Attendance Solutions · Dubai & UAE",
  heading: "Biometric Attendance \nSolutions in Dubai",
  highlightLast: 3,
  description:
    "Reduce buddy punching and manage attendance for all your locations in one system. GS IT provides biometric attendance solutions across the UAE, with fingerprint, facial, iris and voice recognition.",
  bannercta: "",
  backgroundImage: "/assets/images/biometric-attendance/bio-metric-hero.jpg",
  mobbanner: "/assets/images/biometric-attendance/biometric-hero-mobile.jpg", // phones: crop of the desktop photo (340px tall); JPEG as it is also the share image
  backgroundImageAlt: "Employee scanning a fingerprint on a biometric attendance terminal",
  buttons: [
    {
      text: "Explore the solutions",
      href: "#biometric-methods",
      hideUrl: true,
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
    },
    {
      text: "Talk to an expert",
      href: "/contact-it-services-dubai",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
    },
  ],
  points: [
    {
      value: `${portfolioData.years}+ years`,
      desc: "UAE industry experience",
    },
    {
      value: "Multi-biometric",
      desc: "Verification methods",
    },
    {
      value: "All branches",
      desc: "Attendance management",
    },
    {
      value: "HR & payroll",
      desc: "System integration",
    },
  ],
};

export const methodsData = {
  tag: "Recognition Types",
  heading: "One Solution, \nMultiple Biometric Methods",
  highlightLast: 3,
  subhead: "The right biometric method depends on where it is used, how many people pass through and the level of security required.",
  items: [
    {
      image: "/assets/images/biometric-attendance/method-facial.jpeg",
      imageAlt: "Employee using a wall-mounted facial recognition reader",
      title: "Facial Recognition",
      description: "Busy shared entrances benefit from quick, touch-free verification.",
    },
    {
      image: "/assets/images/biometric-attendance/method-fingerprint.jpeg",
      imageAlt: "Finger placed on a biometric attendance terminal",
      title: "Fingerprint Recognition",
      description: "Fast and cost-effective, it suits everyday staff attendance.",
    },
    {
      image: "/assets/images/biometric-attendance/method-iris.jpeg",
      imageAlt: "Man looking into an iris scanner with a red light",
      title: "Iris Recognition",
      description: "Unique iris patterns give high-security sites accurate checks.",
    },
    {
      image: "/assets/images/biometric-attendance/method-hand-geometry.jpeg",
      imageAlt: "Hand placed on a digital palm scanning surface",
      title: "Hand Geometry Recognition",
      description: "Readers confirm identity by palm size, finger length and hand shape.",
    },
    {
      image: "/assets/images/biometric-attendance/method-voice.jpeg",
      imageAlt: "Man pressing a button on a wall-mounted entry panel",
      title: "Voice Recognition",
      description: "Employees working remotely can clock in using their voice.",
    },
    {
      image: "/assets/images/biometric-attendance/method-retina.jpeg",
      imageAlt: "",
      title: "Retina Recognition",
      description: "Restricted areas can use close-range scans of the retina.",
    },
  ],
};

export const solutionsData = {
  tag: "Solution Capabilities",
  heading: "Everything You \nNeed to Manage Attendance",
  highlightLast: 4,
  subhead: "Attendance features give managers accurate records and reduce manual tracking across teams and locations.",
  servicesData: [
    {
      icon: "Fingerprint",
      title: "Flexible Verification Options",
      description: "Use one verification method or combine several to suit different teams, entrances and working conditions.",
      featured: false,
      href: "#",
    },
    {
      icon: "Radar",
      title: "Liveness Detection",
      description: "Detects spoofing attempts that use photos, videos or artificial fingerprints before a clock-in is accepted.",
      featured: false,
      href: "#",
    },
    {
      icon: "Rocket",
      title: "Fast Employee Recognition",
      description: "Quickly verifies employees at clock-in, which helps reduce queues at entrances during busy shift changes.",
      featured: false,
      href: "#",
    },
    {
      icon: "ListChecks",
      title: "Real-Time Attendance Tracking",
      description: "Gives managers quick access to attendance records, late arrivals, absences and working hours for each team.",
      featured: false,
      href: "#",
    },
    {
      icon: "CircleDollarSign",
      title: "HR & Payroll Integration",
      description: "Connects attendance data with HR and payroll systems to reduce manual work and improve accuracy.",
      featured: false,
      href: "#",
    },
    {
      icon: "UserCheck",
      title: "Offline Attendance Recording",
      description: "Supported devices record attendance locally when the internet is unavailable and synchronize records when connectivity returns.",
      featured: false,
      href: "#",
    },
  ],
};

export const processData = {
  tag: "How We Deliver Your Solution",
  heading: "From Consultation \nto First Payroll Run",
  highlightLast: 4,
  subhead: "We size the system to your workforce and locations, connect it to your payroll, and support it under an annual maintenance contract.",
  data: [
    {
      number: "01",
      title: "Consult",
      description: "Review headcount, branches, shift patterns and the HR or payroll system that will receive attendance data.",
    },
    {
      number: "02",
      title: "Design",
      description: "Select verification methods for each site, plan device placement and configure your attendance and leave policies.",
    },
    {
      number: "03",
      title: "Install",
      description: "Mount and network the devices, connect them to the cloud or an on-premises server, and enroll every employee.",
    },
    {
      number: "04",
      title: "Test",
      description: "Run a live pilot across a full pay cycle to confirm match accuracy and payroll integration before go-live.",
    },
    {
      number: "05",
      title: "Support",
      description: "Calibration, firmware updates and fault response under an annual maintenance contract (AMC).",
    },
  ],
};

export const benefitsData = {
  tag: "Benefits",
  heading: "Accurate Attendance, \nSimpler Payroll",
  highlightLast: 2,
  subhead: "Biometric attendance solutions make timekeeping simple and accurate, reducing disputes while giving organizations clearer records and less administrative work.",
  servicesData: [
    {
      icon: "ShieldPlus",
      title: "Reduced Attendance Fraud",
      description: "Biometric traits are difficult to share with a colleague, which helps link each clock-in to the right employee.",
      href: "#",
      featured: false,
    },
    {
      icon: "Rocket",
      title: "Faster Payroll Processing",
      description: "Hours, overtime and leave can flow directly into payroll, reducing the need for manual timesheet checks.",
      href: "#",
      featured: false,
    },
    {
      icon: "BookCheck",
      title: "One Policy, Every Branch",
      description: "Set common rules for shifts, breaks and grace periods and apply them consistently across all locations.",
      href: "#",
      featured: false,
    },
    {
      icon: "HandCoins",
      title: "Cost Flexibility",
      description: "Choose cloud, on-premises or hybrid hosting based on your budget, IT setup and business needs.",
      href: "#",
      featured: false,
    },
    {
      icon: "ShieldCheck",
      title: "Better Data Security",
      description: "Protect biometric data with encryption, restricted access and retention periods in line with UAE data protection rules.",
      href: "#",
      featured: false,
    },
    {
      icon: "Scaling",
      title: "Scalable Investment",
      description: "Add more devices, locations or employees as your organization grows without having to replace the entire system.",
      href: "#",
      featured: false,
    },
  ],
};

export const industriesData = {
  tag: "Use Cases",
  heading: "Supporting Attendance \nin Different Environments",
  highlightLast: 3,
  subhead: "Shifts and site conditions vary by industry, and biometric attendance solutions can be configured to match each one.",
  data: [
    {
      icon: "GraduationCap", // Schools
      title: "Schools",
      description: "Manage staff attendance and, where permitted by law, student attendance with parent alerts.",
      href: "",
    },
    {
      icon: "Hospital", // Hospitals & Clinics
      title: "Hospitals & Clinics",
      description: "Facial verification lets clinical staff clock in without touching a shared device.",
      href: "",
    },
    {
      icon: "Landmark", // Government & Banks
      title: "Government & Banks",
      description: "Secure verification and audit trails support regulated environments.",
      href: "",
    },
    {
      icon: "Hotel", // Hotels & Hospitality
      title: "Hotels & Hospitality",
      description: "Flexible shift management for round-the-clock, rotating-roster operations.",
      href: "",
    },
    {
      icon: "Factory", // Manufacturing & Construction
      title: "Manufacturing & Construction",
      description: "Rugged, contactless devices suit gloved workers and dusty sites.",
      href: "",
    },
    {
      icon: "Store", // Multi-Branch Retail
      title: "Multi-Branch Retail",
      description: "One dashboard gives head office a current view of attendance across the chain.",
      href: "",
    },
    {
      icon: "Building2", // Corporate Offices
      title: "Corporate Offices",
      description: "Attendance data links with HRMS and ERP tools for a single employee record.",
      href: "",
    },
  ],
  industryCTA: {
    title: "Your Environment",
    description: "Share your workforce details to plan the right attendance solution.",
    href: "/contact-it-services-dubai",
  },
};

export const whyChooseUsData = {
  tag: "Why GS IT",
  heading: "Attendance Expertise \nThat Supports Your Operations",
  highlightLast: 4,
  subhead: `With ${portfolioData.years}+ years of UAE experience, GS IT provides dependable attendance solutions that fit your workforce, simplify daily administration and support long-term business growth.`,
  points: [
    {
      title: "Multi Credential by Design",
      description: "Choose the right biometric combination for each location, workforce and security needs.",
    },
    {
      title: "Cloud or On-Premises",
      description: "Host the system in the cloud or on a local server, with guidance on the right setup.",
    },
    {
      title: "Local Expertise",
      description: "Solutions planned around UAE buildings, connectivity, workforce needs and local requirements.",
    },
    {
      title: "Transparent Pricing",
      description: "Know what is included and what it costs before the project begins.",
    },
    {
      title: "Direct Payroll Integration",
      description: "Attendance data reaches HR and finance teams through a direct software connection.",
    },
    {
      title: "Dedicated Technical Support",
      description: "Get ongoing help with setup, updates, device checks and everyday technical issues.",
    },
  ],
};

export const partnersHeaderData = {
  tag: "Our Partners",
  heading: "Brands We Integrate",
  highlightLast: 1,
  subhead: "",
};

// The partner logos live in common/logos.ts (biometricAttendanceLogos), in the order the strip shows them
export const partnerslogoData = logoList(biometricAttendanceLogos);

export const recomData = {
  backgroundImage: "/assets/images/biometric-attendance/cta-banner.jpeg",
  mobbanner: "/assets/images/biometric-attendance/biometric-cta-mbl.webp",
  tag: "Get Started",
  heading: "Ready to Upgrade to \nBiometric Attendance?",
  highlightLast: 6,
  description:
    "Speak with GS IT about a biometric attendance solution that suits your workforce, branches, budget and timeline.",
  cta: "Get a consultation",
  ctaHref: "/contact-it-services-dubai",
  points: [],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions ",
  highlightLast: 3,
  faqData: [
    {
      question: "What are biometric attendance solutions?",
      answer: "Biometric attendance solutions verify employees through unique physical or behavioral traits, such as fingerprints, facial features, iris patterns or voice, and record their attendance accurately.",
    },
    {
      question: "What are the benefits of biometric attendance solutions?",
      answer: "They improve attendance accuracy, reduce buddy punching, simplify administration and provide reliable working-hour records for payroll, workforce planning and employee management.",
    },
    {
      question: "How do biometric attendance solutions work?",
      answer: "Employees register their biometric details, which are securely stored as digital templates. At each clock-in, the device compares the new scan with the stored template and records attendance when the two match.",
    },
    {
      question: "Which industries can use biometric attendance solutions?",
      answer: "Biometric attendance solutions support offices, schools, hospitals, banks, hotels, manufacturing, construction, government organizations and retail businesses with different workforce and attendance requirements.",
    },
    {
      question: "Can biometric attendance solutions support remote employees?",
      answer: "Yes, cloud-based solutions let remote and hybrid employees clock in through an approved mobile app, using a method such as facial or voice verification. Their records are kept in the same system as on-site attendance.",
    },
    {
      question: "How can I implement biometric attendance solutions in Dubai?",
      answer: "GS IT reviews your workforce, locations, shifts and existing systems before recommending, configuring, installing and integrating a biometric attendance solution suited to your requirements.",
    },
    {
      question: "Can biometric attendance solutions integrate with HR and payroll software?",
      answer: "Yes, biometric attendance solutions can connect with HRMS, ERP and payroll platforms, allowing attendance data to synchronize automatically and reducing manual processing and errors.",
    },
    {
      question: "Can biometric attendance solutions support multiple locations?",
      answer: "Yes, scalable solutions can manage employees and devices across multiple branches through centralized administration, giving businesses consistent attendance policies and visibility across different locations.",
    },
    {
      question: "Which biometric method is best for my business?",
      answer: "The right method depends on your workforce, location, security requirements and operating conditions. Fingerprint suits many offices, facial recognition works well at busy or hygiene-sensitive entrances, and iris recognition fits high-security sites. GS IT can recommend an option after reviewing your environment.",
    },
    {
      question: "How does GS IT support biometric attendance solutions?",
      answer: "GS IT provides installation, configuration, device checks, updates and ongoing technical support to help businesses maintain accurate attendance tracking as their workforce and locations grow.",
      links: [{ text: "ongoing technical support", href: "/it-amc-dubai" }],
    },
  ],
};
