import { portfolioData } from "../common/data";
import {
  logoList,
  videoRoomLogos,
  audioDspLogos,
  displayLogos,
  controlSwitchingLogos,
} from "../common/logos";

export const bannerData = {
  tag: "Studio-Grade AV for Engaging Podcasts · Dubai & UAE",
  heading: "Professional Podcast Room \n Solutions in Dubai",
  highlightLast: 3,
  description: "Create a professional podcast room with integrated AV systems that bring audio, video, lighting and control together around your recording workflow in the UAE.",
  backgroundImage: "/assets/images/podcast-room-solutions/banner.jpeg",
  mobbanner: "/assets/images/podcast-room-solutions/mob-banner-full.jpg",
  backgroundImageAlt: "Podcast desk with microphones on boom arms, headphones and a laptop",
  points: [
    { value: `${portfolioData.years}+ years`, desc: "Delivering AV across the UAE" },
    { value: "One panel", desc: "Camera, audio & lighting control" },
    { value: "Multi-cam", desc: "Video podcast setups" },
    { value: "End-to-end", desc: "Design, installation & support" },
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
      href: "/contact-it-services-dubai",
    },
  ],
};

 
export const servicesData = {
  tag: "Benefits",
  heading: "Better Episodes \n with Less Production Effort",
  highlightLast: 4,
  subhead: "See how the right podcast room helps you sound more professional, work faster and grow your show with confidence.",
  servicesData: [
  {
    icon: "PictureInPicture2",
    title: "Professional-Quality Content",
    description: "Clear audio, sharp video and balanced lighting give each episode a polished finish.",
    href: "#",
    featured: true,
  },
  {
    icon: "Radar",
    title: "Better Guest & Viewer Experience",
    description: "Comfortable guests talk more naturally, giving viewers a more engaging episode.",
    href: "#",
    featured: true,
  },
  {
    icon: "MonitorSmartphone",
    title: "Faster, Easier Production",
    description: "Connected audio, video and lighting controls shorten setup and simplify recording.",
    href: "#",
    featured: true,
  },
  {
    icon: "BrainCircuit",
    title: "Consistent Results Every Time",
    description: "Saved settings help keep the same sound and picture standard across your episodes.",
    href: "#",
    featured: true,
  },
  {
    icon: "CalendarCheck",
    title: "More Than Just Podcasts",
    description: "Use the same setup for interviews, livestreams, webinars and corporate videos.",
    href: "#",
    featured: true,
  },
  {
    icon: "/assets/images/icons/pointfinger.svg",
    title: "Ready for Future Growth",
    description: "Start with what you need today and add cameras, microphones or displays later.",
    href: "#",
    featured: true,
  },
],
};
export const postdevelopmentData = {
  tag: "How We Deliver It ",
  heading: "From Consultation to First Recording",
  highlightLast: 2,
  subhead:
    "We understand your recording requirements, assess the room, recommend the right AV systems and manage installation and configuration for a ready-to-use podcast environment.",
 data: [
  {
    number: "01",
    title: "Consult",
    description: "We discuss your podcast format, recording needs, room, budget and expected workflow.",
  },
  {
    number: "02",
    title: "Design",
    description: "Our engineers plan the equipment, room layout, acoustic treatment and system integration.",
  },
  {
    number: "03",
    title: "Install",
    description: "Technicians install and integrate the audio, video, lighting, streaming and control systems.",
  },
  {
    number: "04",
    title: "Test",
    description: "Trial recordings confirm that audio, video, lighting and streaming perform reliably.",
  },
  {
    number: "05",
    title: "Support",
    description: "An AMC keeps your studio equipment maintained and supported as your setup evolves.",
  },
],
};
export const partnersHeaderData = {
  tag: "Our Partners",
  heading: "Brands We Integrate ",
  highlightLast: 1,
}
// Our Partners: each logo picked one by one from common/logos.ts, in this order
export const partnerslogoData = logoList([
  controlSwitchingLogos.qsys,
  controlSwitchingLogos.extron,
  controlSwitchingLogos.crestron,
  audioDspLogos.biamp,
  audioDspLogos.shure,
  audioDspLogos.sennheiser,
  displayLogos.sony,
  videoRoomLogos.aver,
]);
export const whyChooseUsData = {
  tag: "WHY GS IT",
  heading: "Built Around \n Your Recording Needs",
  highlightLast: 3,
  subhead: `With ${portfolioData.years}+ years of AV projects across the UAE, GS IT's certified engineers deliver podcast rooms with clear sound, strong visuals and controls that your team can manage easily.`,
 points: [
  {
    title: "Unified AV Integration",
    description: "Cameras, microphones, lighting, displays and streaming systems are integrated into one coordinated podcast room setup.",
  },
  {
    title: "Audio & Video Expertise",
    description: "From audio systems and acoustic treatment to video and control, GS IT brings the key AV requirements together under one solution.",
  },
  {
    title: "Local Expertise",
    description: "Our Dubai-based team understands the requirements of local businesses and helps select AV systems suited to your space and recording goals.",
  },
  {
    title: "Right-Fit System Selection",
    description: "We recommend AV equipment based on your room, podcast format, number of participants, content requirements and budget.",
  },
  {
    title: "Engineered Around Your Workflow",
    description: "Every setup is planned around how you record, monitor, produce and stream, with equipment chosen to support each step.",
  },
  {
    title: "Dedicated Technical Support",
    description: "Optional AMC plans cover scheduled maintenance, troubleshooting and technical help to keep your podcast setup performing reliably.",
  },
],
}
export const recomData = {
  backgroundImage: "/assets/images/podcast-room-solutions/ctabanner.jpeg",
  mobbanner: "/assets/images/podcast-room-solutions/mob-cta-full.jpg",
  tag: "Get Started",
  heading: "Ready to Build Your \n Podcast Room in Dubai?",
  highlightLast: 8,
  description: "Partner with GS IT for integrated podcast room AV solutions that fit your format, budget and timeline.",

  cta: "Get a consultation ",
  ctaHref: "/contact-it-services-dubai",
};


 

 

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions",
  highlightLast: 3,
  faqData: [
    {
      question: "What is a podcast room solution?",
      answer: "A podcast room solution combines professional audio, video, lighting, acoustic treatment, recording, streaming and AV control systems to create a complete recording environment.",
    },
    {
      question: "What AV equipment is needed for a podcast room?",
      answer: "A podcast room may require microphones, mixers, audio interfaces, cameras, lighting, monitoring systems, acoustic treatment, displays and recording or streaming equipment based on the setup.",
    },
    {
      question: "Can GS IT design AV systems for an existing room?",
      answer: "Yes. GS IT can assess an existing room and recommend suitable audio, video, lighting, acoustic, recording and control systems based on the available space.",
    },
    {
      question: "Can podcast rooms support video recording?",
      answer: "Yes. GS IT can integrate professional cameras, PTZ systems, lighting, audio and other AV equipment for video podcast production.",
    },
    {
      question: "Can podcast room solutions support live streaming?",
      answer: "Yes. Recording, switching, audio, video and streaming systems can be integrated to support live podcast broadcasts and online events.",
    },
    {
      question: "What acoustic solutions are suitable for podcast rooms?",
      answer: "Acoustic panels help control echo and reflections inside the room. Where outside noise is a concern, sound-control treatment for walls, doors or ceilings can be added for clearer recordings.",
    },
    {
      question: "Can podcast room AV systems be expanded later?",
      answer: "Yes. A scalable AV setup can accommodate additional microphones, cameras, displays, lighting or other systems as your production requirements increase.",
    },
    {
      question: "Are podcast room solutions suitable for corporate use?",
      answer: "Yes. Businesses can use professional podcast rooms for leadership interviews, internal communications, branded content, training and corporate video production.",
    },
    {
      question: "Does GS IT provide podcast room installation?",
      answer: "Yes. GS IT provides AV planning, equipment installation, system integration, configuration and testing for podcast rooms. Ongoing technical support is available through an AMC.",
      links: [{ text: "AV planning", href: "/audio-video-solutions" }],
    },
    {
      question: "How can I get a podcast room solution from GS IT?",
      answer: "Contact GS IT to discuss your room, podcast format, recording requirements and budget. Our AV team can recommend the right systems and integration approach for your setup.",
    },
  ],
}; 
 
 
 
export const sixFeaturesGridData = {
  tag: "In the Studio",
  heading: "Record. Produce. \n Publish.",
  highlightLast:1,
  subhead:
    "Bring recording space, acoustic treatment and AV equipment together with integrated solutions designed by GS IT to support professional podcasts, wherever you record in Dubai.",

  image: "/assets/images/podcast-room-solutions/main.jpeg",
  imageAlt: "Podcast studio room with armchairs, microphone stands and a wall display",
leftItems: [
  {
    title: "Professional \n Audio Systems",
    description: "Separate tracks for each speaker make editing easier and keep voices clear in group conversations and interviews.",
  },
  {
    title: "Acoustic \n Solutions",
    description: "Treatment is planned around how sound reflects in your room, giving each recording a cleaner and more natural tone.",
  },
  {
    title: "Recording & \n Streaming Solutions",
    description: "Record a full episode and stream it live from the same setup, with files ready for editing as soon as the show ends.",
  },
],
rightItems: [
  {
    title: "Podcast \n Video Systems",
    description: "Multiple camera angles keep interviews and panels engaging, with presets that make it simple to change the shot.",
  },
  {
    title: "Studio \n Lighting Solutions",
    description: "Soft, even light keeps faces clear during long sessions and gives your episodes a consistent look on each camera angle.",
  },
  {
    title: "AV Control & \n Integration",
    description: "Hosts start recording, change scenes and adjust lighting from one panel, which helps keep the session on schedule.",
  },
],
};
export const OurSolutionData = {
  tag: "OUR SOLUTIONS",  
  heading: "Complete AV Systems \n for Every Podcast Room",
  highlightLast: 4 ,
  subhead:
    "GS IT designs and integrates the audio, video, acoustic, lighting, recording and control systems your podcast room needs to record, produce and publish with confidence.",
 items: [
  {
    image: "/assets/images/podcast-room-solutions/solutions1.jpeg",
    title: "Professional Audio Systems",
    description: "Microphones, audio mixers, interfaces, headphones and monitoring systems for clear, studio-quality podcast audio.",
  },
  {
    image: "/assets/images/podcast-room-solutions/solutions2.jpeg",
    title: "Podcast Video Systems",
    description: "Professional cameras, PTZ cameras, camera controllers and multi-camera setups for high-quality video podcasts.",
  },
  {
    image: "/assets/images/podcast-room-solutions/solutions3.jpeg",
    title: "Acoustic Solutions",
    description: "Acoustic panels reduce echo, while sound-control treatment helps limit outside noise for cleaner recordings.",
  },
  {
    image: "/assets/images/podcast-room-solutions/solutions4.jpeg",
    title: "Studio Lighting Solutions",
    description: "Professional lighting systems that provide balanced illumination for hosts, guests, interviews and video podcast production.",
  },
  {
    image: "/assets/images/podcast-room-solutions/solutions5.jpeg",
    title: "Recording & Streaming Solutions",
    description: "Integrated systems for audio and video recording, live streaming, content capture, switching and online broadcasting.",
  },
  {
    image: "/assets/images/podcast-room-solutions/solutions6.jpeg",
    title: "AV Control & Integration",
    description: "Centralized control of cameras, audio, displays, lighting and other AV systems for a more efficient recording workflow.",
  },
],
};
export const featuresData = {
      
  tag: "Use Cases",
  heading: "Podcast Rooms \n Across Every Format", 
  highlightLast: 3,
  subhead:
    "GS IT podcast room AV solutions support a wide range of recording and content-production requirements across the UAE.",
items:[ 
  {
    id: "ptz-cameras",
    title: "Solo Podcasts",
    description:"Compact AV setups with professional microphones, cameras and lighting for individual creators.",
    image: "/assets/images/podcast-room-solutions/usecase1.jpeg",
  }, 
  {
    id: "ptz-cameras",
    title: "Interview & Talk Shows",
    description:"Separate microphones and camera angles that follow each speaker naturally through the conversation.",
    image: "/assets/images/podcast-room-solutions/usecase2.jpeg",
  }, 
  {
    id: "ptz-cameras",
    title: "Video Podcasts",
    description:"Camera, lighting, audio and display systems for YouTube, social media and other video platforms.",
    image: "/assets/images/podcast-room-solutions/usecase3.jpeg",
  }, 
  {
    id: "ptz-cameras",
    title: "Corporate Podcasts",
    description:"Professional AV for leadership interviews, branded podcasts and employee communications.",
    image: "/assets/images/podcast-room-solutions/usecase4.jpeg",
  },  
  {
    id: "ptz-cameras",
    title: "Agency & Production Spaces",
    description:"Flexible AV systems for production teams creating podcasts and video content for multiple clients.",
    image: "/assets/images/podcast-room-solutions/usecase5.jpeg",
  },  
  {
    id: "ptz-cameras",
    title: "Educational Content",
    description:"Professional recording environments for lectures, training sessions and expert discussions.",
    image: "/assets/images/podcast-room-solutions/usecase6.jpeg",
  },  
  {
    id: "ptz-cameras",
    title: "Live Podcasts & Streaming",
    description:"Integrated audio, video and streaming systems for podcasts that need to reach audiences in real time.",
    image: "/assets/images/podcast-room-solutions/usecase7.jpeg",
  }, 
  {
    id: "ptz-cameras",
    title: "Panel & Multi-Host Shows",
    description:"Expanded audio and video setups for group discussions, panels and roundtable conversations.",
    image: "/assets/images/podcast-room-solutions/usecase8.jpeg",
  }, 
]
  };

export const relatedServicesData = {
  tag: "Related Services",
  heading: "Services That Complement \n Your Podcast Room",
  highlightLast: 3,
  subhead: "",
  data: [
    {
      title: "Room Acoustics & Sound Masking",
      description: "Echo control and speech privacy for nearby rooms.",
      href: "/room-acoustics-sound-masking-solutions",
    },
    {
      title: "AV Control & Room Automation",
      description: "One panel for cameras, lighting and displays.",
      href: "/av-control-room-automation",
    },
    {
      title: "Video Conferencing",
      description: "Rooms equipped for remote guests and team calls.",
      href: "/video-conferencing-solutions",
    },
    {
      title: "AV AMC",
      description: "Planned maintenance for your studio equipment.",
      href: "/av-annual-maintenance-contract",
    },
  ],
};
