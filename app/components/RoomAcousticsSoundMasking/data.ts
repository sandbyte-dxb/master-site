// Room acoustics and sound masking page (/room-acoustics-sound-masking-solutions).
// Visible page content only: the head tags and JSON-LD are in ./seo.ts.
// {years} and similar placeholders are filled in by fillPortfolio (Index.tsx and seo.ts).
const data = {
  bannerData: {
    tag: "Acoustic Treatment & Speech Privacy · Dubai & UAE",
    heading: "Room Acoustics & Sound Masking \n Solutions in Dubai",
    highlightLast: 3,
    description: "GS IT designs acoustically balanced offices, meeting rooms and open workspaces across the UAE, with room acoustic treatment and sound masking planned around how your teams work and communicate.",
    backgroundImage: "/assets/images/room-acoustics-solutions/banner.jpeg",
    mobbanner: "/assets/images/room-acoustics-solutions/mob-banner.jpeg",
    backgroundImageAlt: "Two colleagues reviewing building plans beneath a perforated ceiling",
    buttons: [
      {
        text: "Explore our solutions",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#solutions",
        hideUrl: true,
      },
      {
        text: "Book a consultation",
        icon: "ArrowRight",
        hoverScroll: false,
        bgButton: "bg-white",
        dark: false,
        href: "/contact-it-services-dubai",
      },
    ],
    points: [
      {
        value: "{years}+ years",
        desc: "Delivering AV & IT in \nthe UAE",
      },
      {
        value: "Multi-zone",
        desc: "Masking levels set \nby area",
      },
      {
        value: "Private",
        desc: "Fewer conversations \noverheard",
      },
      {
        value: "Custom",
        desc: "Acoustics planned for \nyour space",
      },
    ],
  },
  solutionsData: {
    tag: "Our Solutions",
    heading: "One Acoustic Environment \n for Every Space in Your Business",
    highlightLast: 6,
    subhead: "Open offices, glass-walled meeting rooms and busy floor plans can make speech hard to control, whether that means too much noise or not enough privacy. GS IT combines room acoustic treatment with sound masking technology to help you manage both, with minimal effect on your interior and daily work.",
    items: [
      {
        image: "/assets/images/room-acoustics-solutions/masking-solutions1.jpeg",
        imageAlt: "Acoustic wall panel being fitted in an office",
        title: "Room Acoustic Treatment",
        description: "Acoustic wall panels, ceiling treatments, baffles and other sound-absorbing solutions.",
      },
      {
        image: "/assets/images/room-acoustics-solutions/masking-solutions2.jpeg",
        imageAlt: "Office corridor with a sound masking system installed",
        title: "Sound Masking Systems",
        description: "Background sound systems designed to reduce speech intelligibility and improve privacy.",
      },
      {
        image: "/assets/images/room-acoustics-solutions/masking-solutions3.jpeg",
        imageAlt: "Hexagonal acoustic panels on a lounge wall",
        title: "Soundproofing & Noise Isolation",
        description: "Solutions for reducing sound transmission through walls, ceilings, floors, doors and partitions.",
      },
      {
        image: "/assets/images/room-acoustics-solutions/masking-solutions4.jpeg",
        imageAlt: "Woman standing in a glass-walled office room with frosted glass panels",
        title: "Acoustic Glass & Doors",
        description: "Acoustic glazing and doors where external noise control or room-to-room privacy is required.",
      },
      {
        image: "/assets/images/room-acoustics-solutions/masking-solutions5.jpeg",
        imageAlt: "Two enclosed acoustic booths with upholstered seating",
        title: "Acoustic Pods & Privacy Spaces",
        description: "Enclosed or semi-enclosed acoustic spaces for calls, focused work and private conversations.",
      },
      {
        image: "/assets/images/room-acoustics-solutions/masking-solutions6.jpeg",
        imageAlt: "Man holding a dark textured panel sample in a showroom with oval wall panels",
        title: "Acoustic Consultation & Assessment",
        description: "We review noise, echo and speech privacy on site before recommending a solution.",
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "How Good Acoustics Support \n Day-to-Day Business",
    highlightLast: 2,
    subhead: "A good acoustic environment is more than quiet walls. It should support how people work, meet and communicate.",
    image: "/assets/images/room-acoustics-solutions/main.jpeg",
    imageAlt: "Open hall with suspended round acoustic ceiling panels, pleated acoustic curtains and lounge seating",
    leftItems: [
      {
        title: "Adaptive\nSound Masking",
        description: "On supported systems, background sound adjusts automatically to help maintain speech privacy as workplace noise changes.",
      },
      {
        title: "Speech\nPrivacy",
        description: "Make conversations harder to follow from a distance, helping protect sensitive discussions in shared workspaces.",
      },
      {
        title: "Aesthetic\nAcoustic Integration",
        description: "Integrate acoustic panels, ceiling baffles and masking speakers into your interiors without compromising the workspace design.",
      },
    ],
    rightItems: [
      {
        title: "Zone-Based\nSound Control",
        description: "Set different masking levels for open offices, corridors, private offices and the areas outside meeting rooms.",
      },
      {
        title: "Advanced\nReverberation Control",
        description: "Manage sound reflections and reverberation to improve speech clarity, meeting quality and overall acoustic comfort.",
      },
      {
        title: "Centralized\nNetwork Management",
        description: "Monitor and adjust connected sound masking systems centrally, making it easier to manage acoustic settings as spaces change.",
      },
    ],
  },
  deliverData: {
    tag: "How We Deliver It",
    heading: "From Noisy Space to \n Controlled Sound Environment",
    highlightLast: 3,
    subhead: "Improving room acoustics does not always mean redesigning your office. We start with your existing space, identify what affects the sound and plan the right combination of treatment and masking.",
    data: [
      {
        number: "01",
        title: "Assess",
        description: "We survey your space, review layout, materials, glass surfaces, ceiling height and current noise or privacy concerns.",
      },
      {
        number: "02",
        title: "Plan",
        description: "We recommend the right mix of acoustic treatment, soundproofing and sound masking based on how each room is used.",
      },
      {
        number: "03",
        title: "Install",
        description: "Our team installs acoustic panels, ceiling baffles, isolation measures and sound masking speakers with minimal disruption to your operations.",
      },
      {
        number: "04",
        title: "Test",
        description: "Before handover, we measure reverberation, speech privacy and masking sound levels to confirm the space performs as planned.",
      },
      {
        number: "05",
        title: "Support",
        description: "GS IT stays reachable for adjustments after installation, and an AMC can cover ongoing tuning and support.",
      },
    ],
  },
  benefitsData: {
    tag: "Benefits",
    heading: "Why Businesses Invest in \n Room Acoustics & Sound Masking",
    highlightLast: 5,
    subhead: "Noise, echo and overheard conversations make it harder to focus, hold clear calls and protect private discussions. Room acoustic treatment and sound masking help businesses address these problems in their existing spaces.",
    servicesData: [
      {
        icon: "AudioLines",
        title: "Reduce Noise Distractions",
        description: "Control echo and unwanted noise to help employees stay focused on their work.",
        featured: false,
        href: "",
      },
      {
        icon: "Ear",
        title: "Protect Confidential Conversations",
        description: "Help keep HR and client discussions from being overheard in nearby spaces.",
        featured: false,
        href: "",
      },
      {
        icon: "Phone",
        title: "Improve Meeting & Call Quality",
        description: "Lower echo and reflections for clearer meetings, calls and video conferences.",
        featured: false,
        href: "",
      },
      {
        icon: "LayoutGrid",
        title: "Support Open Office Layouts",
        description: "Keep open-plan workspaces collaborative while giving teams more privacy.",
        featured: false,
        href: "",
      },
      {
        icon: "Headset",
        title: "Support Compliance Requirements",
        description: "Address speech privacy needs in healthcare, finance and other regulated settings.",
        featured: false,
        href: "",
      },
      {
        icon: "HeartHandshake",
        title: "Improve Workplace Comfort",
        description: "Create a more comfortable workspace with less noise, echo and reverberation.",
        featured: false,
        href: "",
      },
    ],
  },
  useCasesData: {
    tag: "Use Cases",
    heading: "Acoustic Solutions for \n Different Business Environments",
    highlightLast: 3,
    subhead: "Room acoustic treatment and sound masking can support businesses with quite different sound and privacy requirements.",
    data: [
      {
        icon: "Users",
        title: "Open-Plan Offices",
        description: "Reduce how far speech travels between open desks.",
        href: "",
      },
      {
        icon: "Presentation",
        title: "Meeting Rooms & Boardrooms",
        description: "Improve speech clarity and help keep discussions private.",
        href: "",
      },
      {
        icon: "BriefcaseBusiness",
        title: "HR, Legal & Executive Offices",
        description: "Masking and acoustic doors add privacy to confidential talks.",
        href: "",
      },
      {
        icon: "Stethoscope",
        title: "Healthcare & Clinics",
        description: "Improve speech privacy in consultation and reception areas.",
        href: "",
      },
      {
        icon: "Landmark",
        title: "Banks & Financial Services",
        description: "Support client privacy in advisory rooms and work areas.",
        href: "",
      },
      {
        icon: "Headset",
        title: "Call Centers & Support Teams",
        description: "Reduce background chatter so callers are easier to hear.",
        href: "",
      },
      {
        icon: "GraduationCap",
        title: "Training Rooms & Learning Spaces",
        description: "Control echo so presenters and participants hear clearly.",
        href: "",
      },
    ],
    industryCTA: {
      title: "Your Environment",
      description: "Tell us about your space and acoustic requirements.",
      href: "#contact",
      hideUrl: true,
    },
  },
  whyData: {
    tag: "Why GS IT",
    heading: "Careful Acoustic Planning, \n Clean Installation",
    highlightLast: 2,
    subhead: "With {years}+ years of UAE experience, GS IT studies how sound behaves in your space and delivers the acoustic treatment and sound masking it needs, covering assessment, design, installation and testing.",
    points: [
      {
        title: "Built Around Your Space",
        description: "We assess your layout, materials and the purpose of each room before recommending a suitable acoustic solution.",
      },
      {
        title: "Works With Your Existing Interior",
        description: "Acoustic panels, baffles and masking speakers are selected and finished to suit your existing design, colors and materials.",
      },
      {
        title: "Help From Design to Installation",
        description: "From acoustic assessment to panel installation and masking system configuration, GS IT manages the technical details from start to finish.",
      },
      {
        title: "Consistent Sound, Room to Room",
        description: "We plan masking and treatment zone by zone, helping each area of your office reach the right level of comfort and privacy.",
      },
      {
        title: "Easy to Scale as You Grow",
        description: "Add treatment or masking coverage to new rooms, floors or branches, with settings matched to the spaces already covered.",
      },
      {
        title: "Wider AV & IT Support",
        description: "GS IT's specialist teams also handle the AV, network, voice and IT requirements connected to your acoustic environment.",
      },
    ],
  },
  reviewsHeader: {
    tag: "Client Reviews",
    heading: "Trusted by \n {clients_formatted}+ UAE Businesses",
    highlightLast: 3,
  },
  relatedServicesData: {
    tag: "Related Services",
    heading: "Complete Your Rooms \n with the Right Technology",
    highlightLast: 4,
    subhead: "A room with good acoustics deserves equipment of the same standard, and GS IT's AV specialists can help you plan both together.",
    data: [
      {
        title: "Meeting Room Solutions",
        description: "Displays, cameras and audio for clearer calls.",
        href: "/meeting-room-solutions",
      },
      {
        title: "Boardroom AV",
        description: "Table audio and displays for private discussions.",
        href: "/boardroom-av-solutions",
      },
      {
        title: "Room Booking & Scheduling",
        description: "Live room availability shown at the door.",
        href: "/room-booking-scheduling-solutions-dubai",
      },
      {
        title: "Podcast Room AV",
        description: "Recording spaces with controlled sound.",
        href: "/podcast-room-av-solutions",
      },
    ],
  },
  partnersHeader: {
    tag: "Our Partners",
    heading: "Brands We Integrate",
    highlightLast: 1,
  },
  partnersLogos: [
    {
      src: "/assets/images/partners/barco.svg",
      alt: "Barco",
    },
    {
      src: "/assets/images/video-conf/tech-partner/samsung.svg",
      alt: "Samsung",
    },
    {
      src: "/assets/images/video-conf/tech-partner/sharp-nec.svg",
      alt: "Sharp NEC",
    },
    {
      src: "/assets/images/video-conf/tech-partner/lg.svg",
      alt: "LG",
    },
  ],
  ctaData: {
    backgroundImage: "/assets/images/room-acoustics-solutions/cta-banner.jpeg",
    mobbanner: "/assets/images/room-acoustics-solutions/cta-mob.jpeg",
    tag: "Get Started",
    heading: "Ready to Improve the \n Acoustics in Your Workspace?",
    highlightLast: 4,
    description: "Get the right room acoustic and sound masking solution for your business with GS IT.",
    cta: "Book a consultation",
    ctaHref: "/contact-it-services-dubai",
    secondaryCta: "{email}",
    secondaryCtaHref: "{email_href}",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Frequently Asked Questions",
    highlightLast: 3,
    faqData: [
      {
        question: "What is the difference between room acoustic treatment and sound masking?",
        answer: "Room acoustic treatment controls how sound behaves inside a room, reducing echo and reverberation using panels, baffles and absorptive materials. Sound masking adds a subtle background sound that improves speech privacy, making it harder for people outside the conversation to follow what is said. GS IT can plan and combine both depending on your space.",
      },
      {
        question: "What is the difference between soundproofing and acoustic treatment?",
        answer: "Soundproofing reduces the sound that passes in or out of a room, while acoustic treatment improves sound quality and clarity inside it. GS IT provides both, depending on whether the concern is outside noise, internal echo or both.",
      },
      {
        question: "Do sound masking systems work in open-plan offices?",
        answer: "Yes. Sound masking is commonly used in open-plan offices to reduce speech intelligibility between desks and improve concentration and privacy. GS IT can design a masking layout suited to your floor plan and seating arrangement.",
      },
      {
        question: "Will acoustic panels change how our office looks?",
        answer: "They can blend in or stand out, depending on the look you want. Acoustic panels, baffles and masking speakers come in a range of finishes, colors and mounting styles, and GS IT selects options to match your interior.",
      },
      {
        question: "Can acoustic treatment help with glass-walled meeting rooms?",
        answer: "Yes. Glass surfaces reflect sound and can cause excessive reverberation. GS IT can recommend targeted acoustic panel placement and treatment to improve speech clarity without removing the glass design.",
      },
      {
        question: "How is a sound masking system installed?",
        answer: "Sound masking speakers are typically installed above the ceiling or within ceiling tiles and connected through a wired or wireless network, allowing sound levels to be tuned and adjusted by zone. GS IT handles installation, configuration and tuning.",
      },
      {
        question: "Can these solutions support compliance or confidentiality requirements?",
        answer: "Room acoustic treatment and sound masking can support speech privacy needs in environments such as healthcare, financial services and HR offices. GS IT can plan a solution around your specific privacy or compliance considerations.",
      },
      {
        question: "Is room acoustic treatment suitable for small offices as well as large buildings?",
        answer: "Yes. Acoustic solutions can be scaled from a single meeting room to multiple floors or branches. GS IT can start with the areas that need it most and expand coverage as requirements grow.",
      },
      {
        question: "How long does installation typically take?",
        answer: "Duration depends on the scope. Fitting panels in a single room may take a day or two, while soundproofing, acoustic doors or multi-floor projects take longer. GS IT provides a timeline during assessment and planning.",
      },
      {
        question: "How can GS IT help with room acoustics and sound masking?",
        answer: "GS IT handles acoustic assessment, solution planning, installation and testing for both treatment and masking systems. The solution can be planned around your existing layout, interior design and business requirements.",
      },
    ],
  },
};

export default data;
