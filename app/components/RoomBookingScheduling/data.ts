import { portfolioData } from "@/app/components/common/data";

// Room booking & scheduling page (/room-booking-scheduling-solutions-dubai), moved from the CMS as static content.
// Images: the page folder is public/assets/images/room-booking/ (see the file names below).

export const bannerData = {
  tag: "Room Booking & Scheduling Solutions · Dubai & UAE",
  heading: "Meeting Room Booking \nSystem in Dubai",
  highlightLast: 3,
  description: "GS IT designs and installs meeting room schedulers that connect your meeting spaces to the calendar platform your organization already runs in the UAE. ",
  bannercta: "",
  backgroundImage: "/assets/images/room-booking/banner.jpeg",
  mobbanner: "/assets/images/room-booking/mob-banner.jpeg",
  backgroundImageAlt: "Room scheduling panel showing an available meeting room beside a glass-walled conference room",
  buttons: [
    {
      text: "Explore the solutions",
      href: "#solutions",
      hideUrl: true,
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
    },
    {
      text: "Book a site survey",
      href: "/contact-it-services-dubai",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
    },
  ],
  points: [
    {
      value: `${portfolioData.years}+ years`,
      desc: "Equipping meeting spaces across the UAE",
    },
    {
      value: "Multi-brand",
      desc: "Panels matched to your calendar platform",
    },
    {
      value: "In-house",
      desc: "Cabling by our own technicians",
    },
    {
      value: "Central",
      desc: "Management for your room panels",
    },
  ],
};

export const overviewData = {
  tag: "Overview",
  heading: "Clearer Control over \nYour Rooms & Schedules",
  highlightLast: 4,
  subhead: "A meeting room booking system turns each room into a bookable calendar resource and shows live availability on a panel at the door. It suits offices with shared meeting rooms, hot desks or hybrid teams that need fewer double bookings and clearer space-use data.",
  items: [
    {
      type: "card",
      icon: "CalendarCheck2",
      title: "Ghost Booking\nAuto-Release ",
      description: "Rooms with no check-in are released after a set grace period, which makes them available for other teams to book.",
    },
    {
      type: "card",
      icon: "Users",
      title: "Multi-Vendor \nPanel Choices ",
      description: "Choose from several panel brands, with each model matched to the room's size, wall type and calendar platform.",
    },
    {
      type: "image",
      image: "/assets/images/room-booking/overview1.jpeg",
      title: "",
      alt: "Glass-walled office with a room scheduling panel at the entrance of a collaboration pod and staff working at desks",
    },
    {
      type: "image",
      image: "/assets/images/room-booking/overview2.jpeg",
      title: "",
      alt: "Wall-mounted room scheduling panel with green status lights beside a meeting room door",
    },
    {
      type: "card",
      icon: "CalendarCog",
      title: "Calendar-\nLed Configuration ",
      description: "Rooms connect as bookable resources inside your existing central calendar, keeping all scheduling in one place. ",
    },
    {
      type: "card",
      icon: "ChartPie",
      title: "Actionable \nSpace Analytics",
      description: "Usage reports show your facilities team which rooms are busy, underused or often booked but left empty.",
    },
  ],
};

export const solutionsData = {
  tag: "OUR SOLUTIONS",
  heading: "Smarter Meeting Space \nManagement in the UAE ",
  highlightLast: 4,
  subhead: "Each conference room booking system we deliver is scoped to the spaces and platforms already in place. ",
  image: "/assets/images/room-booking/solutions.jpeg",
  imageAlt: "Room scheduling display on a glass wall showing a conference room name and meeting time",
  leftItems: [
    {
      title: "Room Scheduling  Panel Deployment ",
      description: "Touch panels fitted outside each meeting space showing live room status.",
    },
    {
      title: "Calendar \nPlatform Integration",
      description: "Room resources configured inside the calendar tenant your staff use daily.",
    },
    {
      title: "Wayfinding \n& Status Displays",
      description: "Lobby and corridor screens that direct staff to free rooms on each floor.",
    },
  ],
  rightItems: [
    {
      title: "Desk & \nHot Desk Booking",
      description: "Workstation reservation through compact desk displays or the mobile app.",
    },
    {
      title: "Occupancy \nSensing & Release",
      description: "Sensors return no-show rooms to the available pool without manual input.",
    },
    {
      title: "Utilization \nReporting Setup",
      description: "Dashboards configured to show booking volume and space demand by floor.",
    },
  ],
};

export const platformsData = {
  tag: "INTEGRATION ",
  heading: "Platforms Your Room \nScheduling System Connects To",
  highlightLast: 4,
  subhead: "Conference room management systems draw availability from your existing calendar platform, and room setup happens inside it.",
  tablecolumn: [
    {
      key: "key1",
      label: "Platform ",
    },
    {
      key: "key2",
      label: "How Rooms Are Set Up ",
    },
    {
      key: "key3",
      label: "What Users Get ",
    },
  ],
  items: [
    {
      key1: "Microsoft 365 with Exchange Online",
      key2: "Each space is created as a resource mailbox in the tenant",
      key3: "Booking directly from the Outlook desktop calendar, Microsoft Teams or the physical panel",
    },
    {
      key1: "Exchange Server on premises ",
      key2: "Room mailboxes reside on your local mail server ",
      key3: "Room status and booking on panels that support on-premises Exchange",
    },
    {
      key1: "Google Workspace ",
      key2: "Spaces are added as calendar resources in the admin directory ",
      key3: "Scheduling via web calendar or ad-hoc walk-ups at the display ",
    },
    {
      key1: "Zoom Rooms ",
      key2: "Rooms link to designated room accounts in the admin portal ",
      key3: "A scheduling display paired directly with the meeting space system ",
    },
    {
      key1: "Third-party workspace platforms ",
      key2: "Spaces sync to the panel fleet through dedicated platform connectors ",
      key3: "Desk booking and interactive wayfinding managed alongside room reservations ",
    },
  ],
  cta: {
    title: "Want to see how these panel integrations fit your current setup? ",
    description: "We review your existing setup and recommend scheduling panels that suit your rooms and calendar platform.",
    button: "Book a consultation",
    href: "/contact-it-services-dubai",
    background: "bg-[#F5F9FC]",
  },
};

export const mountingData = {
  tag: "SITE READINESS ",
  heading: "Mounting Options & \nCabling Points to Confirm Early ",
  highlightLast: 5,
  subhead: "Wall construction and cable routing decide what can be fitted. Both are checked during the site survey.",
  servicesData: [
    {
      icon: "MirrorRectangular",
      title: "Glass Wall Mounting",
      description: "Adhesive mounts secure panels onto glass partitions without any drilling.",
      href: "#",
      featured: false,
    },
    {
      icon: "/assets/images/icons/gaphorizontal.svg",
      title: "Mullion & Frame Fixing",
      description: "Slim brackets fit narrow metal frames beside glass rooms to conceal cables.",
      href: "#",
      featured: false,
    },
    {
      icon: "BrickWall",
      title: "Drywall Back Boxes",
      description: "Standard in-wall brackets recess into drywall for a flush finish by doors.",
      href: "#",
      featured: false,
    },
    {
      icon: "/assets/images/icons/angle.svg",
      title: "Angled Viewing Position",
      description: "Angled mounts tilt displays outward for clear status visibility down halls.",
      href: "#",
      featured: false,
    },
    {
      icon: "Cable",
      title: "PoE Cable Runs",
      description: "One network cable carries power and data, eliminating local power outlets.",
      href: "#",
      featured: false,
    },
    {
      icon: "SwitchCamera",
      title: "Switch Port Capacity",
      description: "Switches need available PoE ports and power capacity for added panels.",
      href: "#",
      featured: false,
    },
  ],
};

export const rolloutData = {
  tag: "Deployment Procedure",
  heading: "Structured Meeting \nRoom Scheduler Rollout",
  highlightLast: 3,
  subhead: "GS IT plans the rollout around your working hours, and your team approves the design before installation begins.",
  data: [
    {
      number: "01",
      title: "Site Survey",
      description: "Engineers inspect room walls on site while mapping nearby active network drops.",
    },
    {
      number: "02",
      title: "Requirement Review",
      description: "Booking rules and approval levels are agreed with the teams who manage those spaces.",
    },
    {
      number: "03",
      title: "System Design",
      description: "We select panel sizes and mounts and share a costed proposal for your approval.",
    },
    {
      number: "04",
      title: "Calendar Configuration",
      description: "Rooms and desks are set up as bookable resources inside your existing calendar tenant.",
    },
    {
      number: "05",
      title: "Installation",
      description: "Technicians fit the panels and connect each one to your network switch.",
    },
    {
      number: "06",
      title: "Testing & Handover",
      description: "Bookings are tested room by room, and your administrators are trained on the console.",
    },
  ],
};

export const whyChooseUsData = {
  tag: "Why Choose Us",
  heading: "Reliable Meeting Room \nManagement Solutions",
  highlightLast: 2,
  subhead: "Experienced technicians coordinate hardware choices, cabling, and calendar integration with minimal operational disruption.",
  points: [
    {
      title: "Panels Matched to Platform",
      description: "Panels are chosen to work with Microsoft 365, Google Workspace or Zoom Rooms.",
    },
    {
      title: "Cabling Handled In-House",
      description: "Dedicated internal teams run new data connections to every room display location.",
    },
    {
      title: "Clean Surface Finishing",
      description: "Slim panels and concealed cabling keep each doorway neat, whichever mount is used.",
    },
    {
      title: "Custom Display Interfaces",
      description: "Panels can show your logo and preferred colors where the platform allows it.",
    },
    {
      title: "Emirates-Wide Rollouts",
      description: "Multi-site projects across the UAE follow one coordinated project timetable.",
    },
    {
      title: "IT Policy Compliance",
      description: "Account and access settings follow the policies set by your IT team.",
    },
  ],
};

export const partnersHeaderData = {
  tag: "Our Partners",
  heading: "Brands We Integrate",
  highlightLast: 1,
  subhead: "",
};

// Partner logos match the approved list in FAQ 9 (Crestron, Logitech and Yealink).
export const partnerslogoData = [
  {
    src: "/assets/images/room-booking/partner-yealink.svg",
    alt: "Yealink",
  },
  {
    src: "/assets/images/room-booking/partner-crestron.svg",
    alt: "Crestron",
  },
  {
    src: "/assets/images/room-booking/partner-logitech.svg",
    alt: "Logitech",
  },
];

export const relatedServicesData = {
  tag: "Related Services",
  heading: "Get More from \nYour Meeting Spaces",
  highlightLast: 3,
  subhead: "Easy booking is where a good meeting begins, and GS IT's specialist teams can help you improve the rest of the experience.",
  data: [
    {
      title: "AV Control & Room Automation",
      description: "Lights and displays that respond to bookings.",
      href: "/av-control-room-automation",
    },
    {
      title: "Digital Signage",
      description: "Lobby screens for schedules and directions.",
      href: "/digital-signage-solutions",
    },
    {
      title: "Structured Cabling",
      description: "Tested copper and fiber cabling for your offices.",
      href: "/structured-cabling-company",
    },
    {
      title: "Room Acoustics & Sound Masking",
      description: "Better speech privacy in shared spaces.",
      href: "/room-acoustics-sound-masking-solutions",
    },
  ],
};

export const recomData = {
  backgroundImage: "/assets/images/room-booking/cta-banner.jpeg",
  mobbanner: "/assets/images/room-booking/cta-mob.jpeg",
  tag: "Get Started",
  heading: "Looking for a Simpler Way to \nManage Room Bookings?",
  highlightLast: 3,
  description: "Our team aligns physical touchscreens and calendar platforms to deliver clear availability across your entire office. ",
  cta: "Book a consultation",
  ctaHref: "/contact-it-services-dubai",
  points: [
    "No-obligation site survey",
    "Room-by-room panel sizing",
    "Calendar integration handled",
    "Admin training at handover",
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions",
  highlightLast: 3,
  faqData: [
    {
      question: "Can we keep our existing meeting room calendars when panels are installed?",
      answer: "Yes, installing a conference room scheduling display keeps your existing calendar platform as the primary record. Rooms map as bookable resources inside your current tenant without rebuilding schedules. Staff continue reserving spaces using their familiar calendar client, and the panels update automatically.",
    },
    {
      question: "How long does a rollout across twenty meeting rooms usually take?",
      answer: "Deploying a meeting room booking system across twenty rooms typically takes two to three weeks after hardware arrives. The site survey is completed before ordering, and panels are then installed floor by floor to minimize disruption. A meeting room scheduling solution in Dubai may need extra time where new network cabling is required.",
      links: [{ text: "network cabling", href: "/structured-cabling-company" }],
    },
    {
      question: "Do the panels still work if the internet connection drops?",
      answer: "In most cases, yes. Many panels of a digital meeting room booking system keep showing the last synced schedule, and new bookings sync once the connection returns. Offline behavior depends on the panel model, which we confirm during the design phase. Local calendar deployments maintain sync paths internally, helping an office meeting room booking system run smoothly during internet outages.",
    },
    {
      question: "Can we restrict who is allowed to book certain rooms?",
      answer: "Yes, access controls are configured individually for every conference room reservation system. Executive boardrooms can require named access or approval steps, while standard spaces remain open to all staff. Permission rules are set in your calendar service, and walk-up booking on the meeting room scheduler at the door can be limited or turned off where the panel supports it.",
    },
    {
      question: "Do the room panels support Arabic display?",
      answer: "Arabic is available on some setups, depending on the panel and the scheduling app it runs. We confirm language options for the chosen panel model during the design phase. Room names appear in the script used in your calendar entries.",
    },
    {
      question: "What happens when someone books a room and does not turn up?",
      answer: "Unused spaces automatically release after a set grace period. Requiring check-in on the meeting room booking management system frees unconfirmed reservations back into the availability pool. Occupancy sensors can add another check by detecting whether anyone is in the room, and the grace period is set during initial setup.",
    },
    {
      question: "Do we need a power socket at each meeting room door?",
      answer: "No power outlet is required at the door for a conference room management system. Displays run on Power over Ethernet (PoE), using a single network cable to deliver data and power. Our pre-installation survey checks switch capacity and PoE budgets to confirm network readiness before finalizing the hardware quote.",
    },
    {
      question: "Can desks be booked through the same platform as meeting rooms?",
      answer: "Yes, multi-resource software allows desk booking alongside a meeting room scheduling system. Staff view desk availability and room schedules through an online meeting room booking system interface or mobile app. Some platforms also cover parking spots or shared amenities, which we confirm during the design phase.",
    },
    {
      question: "Which manufacturers does GS IT supply for room scheduling hardware?",
      answer: "We supply hardware from Crestron, Logitech and Yealink. Hardware selection matches your calendar platform and room dimensions, as panel features and mounting formats vary. Working with several vendors helps us match your meeting room management system to your space with certified devices.",
    },
    {
      question: "What happens once the installation is complete?",
      answer: "Project completion includes full room testing and admin console training. Manufacturer warranties cover panel hardware, while trained internal admins can push future firmware updates directly from the portal. Ongoing maintenance for meeting room management solutions can be managed through our team via separate support agreements.",
      links: [{ text: "separate support agreements", href: "/av-annual-maintenance-contract" }],
    },
  ],
};
