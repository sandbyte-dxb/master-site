// Page content for /ballroom-av-solutions (visible text, images, alt text and FAQs).
// Meta, OG/Twitter and schema are in ./seo.ts. {years}, {phone} and similar placeholders are filled by fillPortfolio.
const data = {
  bannerData: {
    tag: "Ballroom Audio Visual Solutions · Dubai & UAE",
    heading: "Ballroom AV \n Solutions in Dubai",
    highlightLast: 3,
    description:
      "GS IT transforms ballroom spaces through integrated AV infrastructure, helping your venue teams run formal events, high-stakes galas, and banquets with total confidence.",
    backgroundImage: "/assets/images/ballroom/ballroom-hero.jpg",
    mobbanner: "/assets/images/ballroom/ballroom-banner-mobile.jpg",
    backgroundImageAlt:
      "Ballroom set for a banquet with round tables, white rose centerpieces, gold chairs and a projection screen on a truss frame",
    buttons: [
      {
        text: "Plan your room layouts",
        icon: "ArrowRight",
        hoverScroll: true,
        bgButton: "bg-primary",
        dark: true,
        href: "#walkthrough",
        hideUrl: true,
      },
      {
        text: "Contact us",
        icon: "ArrowRight",
        bgButton: "bg-white",
        dark: false,
        href: "/contact-it-services-dubai",
        hideUrl: true,
      },
    ],
    points: [
      {
        value: "{years}+ years",
        desc: "Delivering AV & IT solutions in the UAE",
      },
      {
        value: "Divisible",
        desc: "Audio & video that follow air walls",
      },
      {
        value: "Even sound",
        desc: "Matched levels at front & rear tables",
      },
      {
        value: "End-to-end",
        desc: "Survey to installation & staff handover",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Host Impactful \n Gatherings in Your Ballroom",
    highlightLast: 4,
    subhead:
      "GS IT designs complete ballroom AV setups that give every table clear speech and sharp visuals.",
    items: [
      {
        type: "image",
        image: "/assets/images/ballroom/ballroom-overview.jpg",
        title: "",
        alt: "Ballroom with blue lighting, round banquet tables and two projection screens flanking a draped stage",
      },
      {
        type: "card",
        icon: "DoorClosed",
        title: "High-Resolution Visuals",
        description:
          "Direct-view LED screens keep content bright and sharp, while projection covers large or irregular walls.",
      },
      {
        type: "card",
        icon: "Volume2",
        title: "Speech-First Audio Tuning",
        description:
          "Digital processors tune each speaker zone, and feedback control reduces microphone ringing.",
      },
      {
        type: "card",
        icon: "UserStar",
        title: "Same-Day Event Turnovers",
        description:
          "Reconfigure lighting, audio, and displays in seconds using single-touch global presets on the touch panels.",
      },
      {
        type: "card",
        icon: "Users",
        title: "Hybrid Event Readiness",
        description:
          "PTZ cameras and streaming encoders connect remote speakers and online guests with the live ballroom event.",
      },
      {
        type: "image",
        image: "/assets/images/ballroom/ballroom-overview-2.jpg",
        title: "",
        alt: "Ballroom set for a gala dinner with blue table linens, two large screens, speakers on stands and a stage with blue and purple drapes",
      },
    ],
  },
  runOfShowData: {
    tag: "Room Combining",
    heading: "Divide the Hall \n or Open It as One Room",
    highlightLast: 4,
    subhead:
      "Our ballroom AV solutions let one hall run as several rooms or as one open space. Sound and screens change as air walls move.",
    planLabel: "Ballroom plan · top view",
    legend: [
      {
        label: "Audio zone",
        color: "#114A9F",
      },
      {
        label: "Screen",
        color: "#132250",
      },
      {
        label: "Air wall",
        color: "#8A8A8A",
      },
    ],
    specs: [
      {
        key: "disp",
        icon: "AudioLines",
        title: "Audio Zones",
      },
      {
        key: "proj",
        icon: "Mic",
        title: "Microphones",
      },
      {
        key: "sens",
        icon: "Cctv",
        title: "Screens",
      },
      {
        key: "aud",
        icon: "User",
        title: "Control Panels",
      },
    ],
    fitLabel: "Typical Use",
    segments: [
      {
        label: "Three Separate Events",
        sub: "1 surface",
        image: "/assets/images/immersive-room/one.jpeg",
        alt: "Single feature wall immersive room: one large projected image in front of the visitor",
        disp: "Three zones each run their own levels and music",
        proj: "Each section keeps its own set of wireless mics",
        sens: "Each screen shows content from its own source",
        aud: "Each panel controls only the section it serves",
        fit: "A wedding and a training day can run next to a product briefing.",
      },
      {
        label: "A & B Combined, C Alone",
        sub: "2 walls + floor",
        image: "/assets/images/immersive-room/two.jpeg",
        alt: "Corner immersive room: two projected walls and a projected floor",
        disp: "A and B join as one zone while C stays on its own",
        proj: "A and B mics share one mix as C keeps its own",
        sens: "A and B screens mirror the stage as C runs apart",
        aud: "The A or B panel runs the joined room for staff",
        fit: "A conference fills A and B while a smaller dinner runs in C.",
      },
      {
        label: "A Alone, B & C Combined",
        sub: "3 walls + floor",
        image: "/assets/images/immersive-room/three.jpeg",
        alt: "Three-wall immersive room: three projected walls and a projected floor",
        disp: "B and C join as one zone while A stays on its own",
        proj: "B and C mics share one mix as A keeps its own",
        sens: "B and C screens mirror the stage as A runs apart",
        aud: "The B or C panel runs the joined room for staff",
        fit: "A gala uses B and C while A hosts the pre-dinner reception.",
      },
      {
        label: "Full Ballroom",
        sub: "4 walls + floor",
        image: "/assets/images/immersive-room/four.jpeg",
        alt: "Full 360° immersive room seen from above: four projected walls, projected floor and a concealed entry",
        disp: "One zone covers the hall with delays to the stage",
        proj: "All wireless channels are available to one mix",
        sens: "All screens follow the main stage feed",
        aud: "Any panel runs the full hall as the others lock",
        fit: "Gala dinners and award nights that need the full ballroom floor.",
      },
    ],
    rules: [
      {
        title: "Ambient Light",
        text: "Daylight and bright spaces reduce projection contrast, favoring LED or blackout control.",
      },
      {
        title: "Throw Distance",
        text: "Image size and room depth guide lens choice. Short-throw lenses reduce presenter shadows.",
      },
      {
        title: "Ceiling Height",
        text: "Rigging points, ceiling speakers and projectors need verified clearance heights prior to design.",
      },
    ],
    cta: {
      title: "Not sure which layout suits your space?",
      description:
        "Share your floor plan and the event formats you host, and we will outline the best layout options.",
      button: "Talk to an AV specialist",
      href: "#contact",
      hideUrl: true,
    },
  },
  equipmentData: {
    tag: "AV Technology Range",
    heading: "Complete Ballroom \n AV Setup for Your Venue",
    highlightLast: 5,
    subhead:
      "Selecting the right hardware components adapts your ballroom setup for clear acoustic coverage and sharp visual presentation.",
    cardData: [
      {
        id: "audio-qa",
        label: "Displays",
        cards: [
          {
            titleLine1: "Fine-Pitch LED Video Wall",
            titleLine2: "",
            description:
              "Bright, bezel-free panels suit galas and high-impact stage backdrops.",
            image: "/assets/images/ballroom/d1.jpeg",
          },
          {
            titleLine1: "Laser Projection & Motorized Screens",
            titleLine2: "",
            description:
              "High-lumen projectors paired with drop-down screens fit large walls.",
            image: "/assets/images/ballroom/d2.jpeg",
          },
          {
            titleLine1: "Confidence & Side Displays",
            titleLine2: "",
            description:
              "Stage monitors prompt presenters while side displays serve rear seats.",
            image: "/assets/images/ballroom/d3.jpeg",
          },
        ],
      },
      {
        id: "cameras-streaming",
        label: "Speakers & Listening",
        cards: [
          {
            titleLine1: "Line Array Systems",
            titleLine2: "",
            description:
              "Rigged speaker clusters project clear audio across deep, tall halls.",
            image: "/assets/images/ballroom/sl1.jpeg",
          },
          {
            titleLine1: "Distributed Ceiling Speakers",
            titleLine2: "",
            description:
              "Low-profile ceiling speakers deliver balanced speech and background music.",
            image: "/assets/images/ballroom/sl2.jpeg",
          },
          {
            titleLine1: "Delay & Fill Speakers",
            titleLine2: "",
            description:
              "Delays keep far tables in sync with the stage as fills cover front rows and corners.",
            image: "/assets/images/ballroom/sl3.jpeg",
          },
          {
            titleLine1: "Assistive Listening Systems",
            titleLine2: "",
            description:
              "IR or RF receivers carry room audio to guests who need hearing support.",
            image: "/assets/images/ballroom/sl4.jpeg",
          },
        ],
      },
      {
        id: "screens-control",
        label: "Microphones & Mixing",
        cards: [
          {
            titleLine1: "Handheld & Headset Wireless",
            titleLine2: "",
            description:
              "Handheld mics fit panel talks, and headsets free walking presenters.",
            image: "/assets/images/ballroom/mm1.jpeg",
          },
          {
            titleLine1: "Gooseneck Lectern Microphones",
            titleLine2: "",
            description:
              "Fixed podium mics pick up stable audio at set speaking distances.",
            image: "/assets/images/ballroom/mm2.jpeg",
          },
          {
            titleLine1: "Ceiling & Audience Microphones",
            titleLine2: "",
            description:
              "Ceiling arrays suit low-ceiling sections while roving mics take audience Q&A.",
            image: "/assets/images/ballroom/mm3.jpeg",
          },
          {
            titleLine1: "Digital Mixing Consoles",
            titleLine2: "",
            description:
              "Compact digital mixers give operators hands-on control at live galas.",
            image: "/assets/images/ballroom/mm4.jpeg",
          },
        ],
      },
      {
        id: "processing-control",
        label: "Processing & Control",
        cards: [
          {
            titleLine1: "Audio DSP Processors",
            titleLine2: "",
            description:
              "Processors manage levels, delays and feedback control for each zone.",
            image: "/assets/images/ballroom/pc1.jpeg",
          },
          {
            titleLine1: "Control Processors & Touch Panels",
            titleLine2: "",
            description:
              "A central processor runs the logic while staff use simple panel pages.",
            image: "/assets/images/ballroom/pc2.jpeg",
          },
          {
            titleLine1: "Matrix Switching & AV over IP",
            titleLine2: "",
            description:
              "Networked matrix switchers route video sources to target displays.",
            image: "/assets/images/ballroom/pc3.jpeg",
          },
          {
            titleLine1: "DMX Lighting Integration",
            titleLine2: "",
            description:
              "DMX gateways let AV presets recall house and stage lighting scenes.",
            image: "/assets/images/ballroom/pc4.jpeg",
          },
        ],
      },
      {
        id: "streaming-infrastructure",
        label: "Streaming & Infrastructure",
        cards: [
          {
            titleLine1: "PTZ Cameras & IMAG",
            titleLine2: "",
            description:
              "PTZ cameras send close-ups of presenters to the main and side screens.",
            image: "/assets/images/ballroom/si1.jpeg",
          },
          {
            titleLine1: "Video Production Switchers",
            titleLine2: "",
            description:
              "Switchers cut between cameras and slides for the screens and stream.",
            image: "/assets/images/ballroom/si2.jpeg",
          },
          {
            titleLine1: "Streaming Encoders & Recording",
            titleLine2: "",
            description:
              "Encoders send the live feed online while recording it for later use.",
            image: "/assets/images/ballroom/si3.jpeg",
          },
          {
            titleLine1: "Stage Floor Boxes & Inputs",
            titleLine2: "",
            description:
              "Recessed floor connectivity offers reliable, wired backup points.",
            image: "/assets/images/ballroom/si4.jpeg",
          },
          {
            titleLine1: "Cabling & AV Network",
            titleLine2: "",
            description:
              "Certified cabling and a dedicated AV network link racks and rooms.",
            image: "/assets/images/ballroom/si5.jpeg",
          },
          {
            titleLine1: "Racks & Power Distribution",
            titleLine2: "",
            description:
              "Ventilated racks with sequenced power protect the core AV equipment.",
            image: "/assets/images/ballroom/si6.jpeg",
          },
        ],
      },
    ],
    cta: {
      title: "Unsure which screen or speaker suits your hall?",
      description:
        "Share your hall size and event mix with our team and get a customized layout for your ballroom AV setup in Dubai.",
      button: "Talk to an engineer",
      href: "/contact-it-services-dubai",
      background: "bg-[#F5F9FC]",
    },
  },
  formatsData: {
    tag: "Event Presets",
    heading: "One Touch. \n Any Event Format.",
    highlightLast: 3,
    subhead:
      "Streamline room setup using custom presets configured to match the exact demands of any occasion.",
    servicesData: [
      {
        icon: "SquareUser",
        title: "Gala Dinner",
        description: "Dinner music and speech mics load with a dance scene.",
        featured: false,
        href: "",
      },
      {
        icon: "Combine",
        title: "Wedding",
        description: "Entrance music, couple's mics and a DJ input go live.",
        featured: false,
        href: "",
      },
      {
        icon: "ScanFace",
        title: "Conference",
        description: "The lectern mic and slides load with a stage monitor.",
        featured: false,
        href: "",
      },
      {
        icon: "Hourglass",
        title: "Hybrid Summit",
        description: "Cameras go live and the stream reaches remote guests.",
        featured: false,
        href: "",
      },
      {
        icon: "FileVideo",
        title: "Product Launch",
        description: "LED content plays with show audio and a reveal cue.",
        featured: false,
        href: "",
      },
      {
        icon: "Award",
        title: "Award Night",
        description: "Dynamic walk-up music and side-screen close-ups.",
        featured: false,
        href: "",
      },
      {
        icon: "Monitor",
        title: "Training Day",
        description:
          "Lectern audio and slides load together across the screens.",
        featured: false,
        href: "",
      },
      {
        icon: "Coffee",
        title: "Setup & Cleaning",
        description: "Work lights turn on as AV gear powers down.",
        featured: false,
        href: "",
      },
    ],
    footerdata:
      "*Presets are set up with your banquet team during commissioning. New event formats can be added later without rewiring.",
  },
  challengesData: {
    tag: "The Problem & Our Solution",
    heading: "Tackling Everyday \n Ballroom AV Challenges",
    highlightLast: 3,
    subhead:
      "Most ballroom AV issues are easier to prevent when they are addressed at the design stage.",
    problemLabel: "The Problem",
    solutionLabel: "Our Solution",
    rows: [
      {
        problem: {
          title: "Rear tables hear blurred speech",
          text: "High ceilings and long rooms blur speech. Turning up the front speakers only makes it worse.",
          tagline: "",
        },
        solution: {
          title: "Distributed & time-aligned sound",
          text: "Zoned ceiling speakers reach far tables with delays that keep each voice in time with the stage.",
          tagline: "",
        },
      },
      {
        problem: {
          title: "Microphones drop out mid-speech",
          text: "Hotel radio traffic is dense. Mics on random channels can clash with it and drop out mid-speech.",
          tagline: "",
        },
        solution: {
          title: "A frequency plan for your venue",
          text: "We scan the RF spectrum on site and assign clear channels before any microphone goes live.",
          tagline: "",
        },
      },
      {
        problem: {
          title: "Each event brings its own rig",
          text: "When the house system falls short, clients hire outside AV and that revenue leaves the venue.",
          tagline: "",
        },
        solution: {
          title: "A house system sized for your events",
          text: "A ballroom setup sized for your largest event format covers most bookings without hired gear.",
          tagline: "",
        },
      },
    ],
  },
  supportData: {
    tag: "Support After Handover",
    heading: "Ongoing Care & \n Long-Term Reliability",
    highlightLast: 2,
    subhead:
      "Routine maintenance addresses daily wear across your ballroom AV setup and keeps performance consistent over time.",
    plan: {
      title: "Ballroom AV AMC",
      description:
        "Keep your ballroom event-ready with planned maintenance visits and remote health checks under one SLA-backed contract.",
      rows: [
        {
          label: "Critical response",
          value: "As agreed in your SLA",
        },
        {
          label: "Preventive visits",
          value: "Scheduled per contract",
        },
        {
          label: "Reporting",
          value: "Monthly ticket summary",
        },
        {
          label: "Spares",
          value: "Critical spares plan agreed",
        },
      ],
      cta: {
        text: "Ask about AV AMC",
        href: "/av-annual-maintenance-contract",
      },
    },
    items: [
      {
        icon: "/assets/images/icons/margin-vertical.svg",
        title: "Blend & Color Checks",
        description:
          "Screen alignment, color and brightness are rechecked on each visit so every display stays consistent.",
      },
      {
        icon: "Spotlight",
        title: "Light-Source Tracking",
        description:
          "Projector hours are logged to plan replacements in advance.",
      },
      {
        icon: "Database",
        title: "Preset & Settings Backups",
        description:
          "Event presets and DSP settings are saved for quick recovery after a fault.",
      },
      {
        icon: "FileText",
        title: "Content Support",
        description:
          "Our team helps load new content and checks that it plays as intended.",
      },
      {
        icon: "GraduationCap",
        title: "Refresher Training",
        description:
          "New operators receive hands-on training whenever your staff changes.",
      },
      {
        icon: "Scaling",
        title: "Room Expansion",
        description:
          "Extra audio zones, screens or a second hall can be added on the same platform.",
      },
    ],
  },
  reviewsHeader: {
    tag: "Client Reviews",
    heading: "Trusted by \n {clients_formatted}+ UAE Businesses",
    highlightLast: 3,
  },
  whyData: {
    tag: "Why Choose Us",
    heading: "Uncompromised Quality \n in Ballroom AV Integration",
    highlightLast: 4,
    subhead:
      "GS IT delivers scalable ballroom AV setups that adapt as venue demands and event formats change over time.",
    feature: {
      title: "One Partner for the AV & IT Behind Your Ballroom",
      text: "Ballroom projects often involve an AV vendor and a cabling contractor with a network team on top. GS IT handles all three under one contract with one point of contact.",
      layers: [
        {
          label: "Sound, screens & control",
          tag: "AV",
        },
        {
          label: "Certified structured cabling",
          tag: "ICT",
        },
        {
          label: "Switching & AV over IP",
          tag: "Network",
        },
        {
          label: "Lighting & room control links",
          tag: "Integration",
        },
      ],
    },
    items: [
      {
        title: "Control Code Written In-House",
        description:
          "Our engineers write and update your touch panel programs.",
      },
      {
        title: "Visiting Crew Tie-In Points",
        description:
          "Guest crews patch into stage boxes with no venue rewiring.",
      },
      {
        title: "Local Authority Compliance",
        description: "Designs follow UAE safety codes and TDRA radio rules.",
      },
      {
        title: "Existing Kit Kept in Use",
        description:
          "Working displays and speakers stay to protect your budget.",
      },
      {
        title: "Scales as Halls Expand",
        description: "Spare rack space and inputs leave room for future zones.",
      },
      {
        title: "AMC for Year-Round Events",
        description: "AMC clients get planned visits and SLA-based response.",
      },
    ],
  },
  partnersHeader: {
    tag: "Our Partners",
    heading: "The Platforms \n Behind Our Ballroom Systems",
    highlightLast: 4,
    imageSrc: "/assets/images/video-conf/GS.AV.svg",
    imageAlt: "GS AV",
    rightDescription:
      "We specify ballroom audio visual solutions from proven audio and display makers with control platforms suited to each hall.",
  },
  partnersCategories: [
    {
      id: "audio-dsp",
      title: "Audio & DSP",
    },
    {
      id: "displays-led",
      title: "Displays & LED",
    },
    {
      id: "control",
      title: "Control & Distribution",
    },
    {
      id: "cameras-streaming",
      title: "Cameras & Streaming",
    },
  ],
  deploymentData: {
    tag: "Deployment",
    heading: "How a Ballroom Project \n Moves from Survey to Handover",
    highlightLast: 5,
    subhead:
      "Our structured deployment workflow aligns site engineering and rack staging with venue operating schedules.",
    labels: {
      list: "What happens",
      you: "Your involvement",
      out: "Output of this stage",
      time: "Why it matters",
    },
    stages: [
      {
        title: "Venue Survey & Event Brief",
        summary: "Hall, event types & capacity",
        lead: "Engineers inspect the hall structure and document event types with target capacity.",
        list: [
          "Room dimensions and ceiling heights measured on site",
          "Air wall positions and sections mapped",
          "Acoustic readings taken in each section",
          "RF scan run to find clear wireless microphone channels",
          "Power, rigging points and AV rooms checked",
          "Existing AV equipment reviewed for reuse",
        ],
        you: "A walkthrough with your events and engineering leads",
        out: "Survey report with a scoped recommendation",
        time: "The design starts from measured room conditions",
      },
      {
        title: "System Design & Drawings",
        summary: "Speaker plots & signal flow",
        lead: "Speaker plots and screen sizes are sent for your review with signal flow schematics.",
        list: [
          "Speaker and screen positions drawn to scale",
          "Audio zones and delays planned for each stage position",
          "Room-combine logic documented per layout",
          "Tie-in points placed for visiting crews",
          "Power and containment set out for your fit-out team",
          "Rigging loads confirmed with your structural engineer",
        ],
        you: "Review the drawings and share your comments",
        out: "Design pack and a draft equipment list",
        time: "Speaker coverage and sightlines are approved in advance",
        gate: "Your review",
      },
      {
        title: "Product Demo",
        summary: "See & hear it before ordering",
        lead: "Your team sees and hears the shortlisted equipment before anything is ordered.",
        list: [
          "Shortlisted displays shown with your content",
          "Microphones tested by your own presenters",
          "Touch panel layouts walked through with banquet staff",
          "Options compared against budget and design",
          "Final equipment list confirmed after your feedback",
          "Lead times and delivery dates confirmed",
        ],
        you: "Attend the demo and approve the final equipment list",
        out: "Signed equipment list and purchase order",
        time: "Equipment choices are confirmed before purchase",
        gate: "Your approval",
      },
      {
        title: "Staging & Pre-Configuration",
        summary: "Racks built & tested off site",
        lead: "Racks are assembled and tested in our workshop to minimize working time on site.",
        list: [
          "Equipment ordered against the signed equipment list",
          "Racks wired and labeled in our workshop",
          "Firmware updated and all devices tested as one system",
          "Control code written by our own engineers",
          "Faults fixed before equipment reaches site",
          "Touch panel pages loaded and checked",
        ],
        you: "Review progress updates and confirm delivery dates",
        out: "Tested racks ready for installation",
        time: "Less time on site and fewer surprises during install",
      },
      {
        title: "Installation & Cabling",
        summary: "Mounted & cabled to drawings",
        lead: "Mounting and cabling follow the approved drawings with containment hidden from view.",
        list: [
          "Works scheduled around your booking calendar",
          "Speakers and screens mounted to the approved positions",
          "Cabling run through concealed containment",
          "Floor boxes and tie-in panels fitted near the stage",
          "Cable runs tested and certified",
          "Main rack installed and powered in the AV room",
        ],
        you: "Site access and a coordination contact for our team",
        out: "All hardware installed and connected",
        time: "Clean finishes that match the approved drawings",
      },
      {
        title: "Tuning, Programming & Testing",
        summary: "DSP, presets & layouts checked",
        lead: "Engineers calibrate DSP settings and validate touch panel presets across each layout.",
        list: [
          "Speaker zones tuned and aligned to the stage",
          "Each air wall combination programmed and tested",
          "Wireless channels set to the frequency plan",
          "Event presets built and saved for your regular bookings",
          "All AV devices placed on a dedicated network segment",
          "Lighting scenes linked to each event preset",
        ],
        you: "Input on presets from your banquet and IT teams",
        out: "A tuned ballroom with working presets",
        time: "Each layout is tested and verified before handover",
      },
      {
        title: "Training & Documented Handover",
        summary: "Staff trained & drawings issued",
        lead: "We train venue teams on touch panel operation and deliver full as-built drawings.",
        list: [
          "Rehearsal run with your most used preset",
          "Each layout checked against a test list",
          "Banquet and engineering staff trained in the ballroom",
          "Open punch-list items closed before sign-off",
          "As-built drawings and manuals handed over",
          "Control file backups handed to your team",
        ],
        you: "Join the training and sign off the ballroom",
        out: "Signed handover with full documentation",
        time: "Your team can run events from the first booking",
        gate: "Your sign-off",
      },
    ],
    after: {
      title: "Need support after handover?",
      text: "Our AV AMC covers scheduled maintenance and agreed response targets to keep your ballroom audio visual solutions running.",
      button: "Explore AV AMC",
      href: "/av-annual-maintenance-contract",
    },
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common Questions on \n Ballroom AV Solutions",
    highlightLast: 3,
    faqData: [
      {
        question: "How long does a ballroom AV setup take?",
        answer:
          "The timeline depends on hall size, partition layout and equipment lead times. Projects involving custom ceiling rigging or large LED display walls need more time to complete. GS IT structures the overall ballroom AV setup schedule to align with venue availability and pre-site preparation.",
      },
      {
        question:
          "Can the installation go ahead while our hotel keeps hosting events?",
        answer:
          "Yes. We plan the work around your booking calendar to keep disruption low. Drilling, ceiling work and main cable pulls can be scheduled after hours or between events. In divisible halls, our team can often work in one section while the others host events.",
      },
      {
        question: "What do you need from us to prepare a ballroom AV proposal?",
        answer:
          "An architectural floor plan with ceiling heights, reflected ceiling plans (RCP), and existing electrical layouts provides the baseline for initial design. Target seating capacities across your regular room configurations help us calculate screen sizes and audio coverage. These details allow GS IT to build precise ballroom AV design solutions with minimal revision cycles.",
      },
      {
        question: "Do we need acoustic treatment in our ballroom?",
        answer:
          "Acoustic treatment becomes necessary when reflective surfaces like marble or glass degrade speech intelligibility. GS IT conducts site measurements when designing a ballroom AV solution to identify flutter echoes. Where DSP tuning alone cannot resolve sound reflection issues, we recommend targeted acoustic drapes or wall panels.",
      },
      {
        question: "How many wireless microphones does our ballroom need?",
        answer:
          "Microphone quantities depend directly on the peak presentation demands of your venue. Simple banquets need two handheld channels for speeches, whereas corporate galas require additional mics and wireless options for panel speakers. We configure ballroom audio visual solutions around your busiest event formats with extra receiver slots available.",
      },
      {
        question: "Can our ballroom ceiling carry LED screens and line arrays?",
        answer:
          "Overhead structural capacity depends on dedicated rigging points and ceiling framework ratings. GS IT confirms load ratings with the venue and its structural engineer before specifying heavy display arrays for a ballroom AV solution in Dubai. If overhead rigging points prove insufficient, ground-supported or wall-mounted options provide reliable alternatives.",
      },
      {
        question: "Should our ballroom use an LED wall or projection?",
        answer:
          "LED walls stay bright under full house lighting and suit launches and galas. Projection costs less for very large images and the screens can retract when not in use. Many venues pair an LED wall at the main stage with projection in the divided sections.",
      },
      {
        question: "Do wireless microphones need approval in the UAE?",
        answer:
          "Yes. Wireless microphones must use equipment and frequency bands approved by the UAE telecom regulator, TDRA, and some bands also need an individual TDRA authorization. GS IT recommends compliant systems, tells you if an authorization is needed, and scans your venue for clear channels to reduce the risk of interference during events.",
      },
      {
        question: "Will we need an AV technician on site for each event?",
        answer:
          "Routine events run without dedicated technical staff because automated touch screen controls manage basic audio and display presets. In most of our ballroom AV setups, one preset loads the microphones and screens along with the lighting scene. Large galas with live bands or complex show cues still benefit from a dedicated operator at the mixing console.",
      },
      {
        question:
          "Can visiting DJs and bands connect to our ballroom sound system?",
        answer:
          "Yes. We install stage boxes and audio tie-in panels near the stage for this purpose. Visiting crews can plug their mixer into the ballroom's sound system, and built-in limits help protect the speakers from overload. Your own microphone settings and room presets stay saved, so your team can return to them after the event.",
      },
      {
        question: "Can our ballroom host hybrid events?",
        answer:
          "Yes. PTZ cameras and a streaming encoder can send the stage feed to your preferred online meeting platform. Remote speakers can appear on the main screens and be heard through the room system. A dedicated network segment helps keep the stream stable during the event.",
        links: [
          {
            text: "A dedicated network segment helps keep the stream stable during the event",
            href: "/network-solutions",
          },
        ],
      },
      {
        question: "Do you provide maintenance and support after handover?",
        answer:
          "Preventive maintenance and technical support are available after handover through an annual maintenance contract (AMC) with GS IT. AMC subscribers receive routine system checks and scheduled site visits under defined response windows. Outside an active AMC, project scope ends at handover sign-off, and future service calls are quoted individually.",
        links: [
          {
            text: "through an annual maintenance contract (AMC) with GS IT",
            href: "/av-annual-maintenance-contract",
          },
        ],
      },
    ],
  },
  ctaData: {
    backgroundImage: "/assets/images/ballroom/balroom-cta.jpg",
    // Phones: the photo part of the desktop CTA (no white part), shown 340px tall above the text
    mobbanner: "/assets/images/ballroom/ballroom-cta-mbl.png",
    tag: "Planning a Ballroom AV Project?",
    heading: "Elevate Every Gathering \n with Customized Ballroom AV",
    highlightLast: 10,
    description:
      "Partner with GS IT to deliver clear visuals and balanced acoustics across your ballroom venues in the UAE.",
    points: [
      "Ballroom site survey",
      "Coverage and sightline plans",
      "Itemized equipment scope",
      "Preset training for staff",
    ],
    cta: "Book a consultation",
    ctaHref: "/contact-it-services-dubai",
    secondaryCta: "{phone}",
    secondaryCtaHref: "{phone_href}",
  },
  relatedServicesData: {
    tag: "Related Services",
    heading: "Explore Related \n AV & IT Services",
    highlightLast: 4,
    subhead:
      "Venues often need more than one system. These GS IT services connect closely with ballroom projects and other event spaces.",
    data: [
      {
        title: "Auditorium AV",
        description:
          "Fixed-seat halls planned for clear speech and good sightlines.",
        href: "/auditorium-solutions",
      },
      {
        title: "Townhall AV",
        description:
          "Company-wide meetings with hybrid audio and audience Q&A.",
        href: "/townhall-av-solutions",
      },
      {
        title: "Structured Cabling",
        description:
          "Certified copper and fiber routes that feed your AV racks.",
        href: "/structured-cabling-company",
      },
      {
        title: "Network Infrastructure",
        description:
          "Switching and Wi-Fi sized for event guests and AV traffic.",
        href: "/network-solutions",
      },
    ],
  },
  workData: {
    tag: "Design Factors",
    heading: "Conditions We Assess \n Before Specifying Equipment",
    highlightLast: 3,
    subhead:
      "Our ballroom AV design solutions start with your room layout and surface acoustics to set speaker placement and display sizes.",
    data: [
      {
        number: "01",
        title: "Ceiling Height & Rigging Points",
        description:
          "Ceiling height guides display and speaker choices, and rigging loads are verified.",
      },
      {
        number: "02",
        title: "Acoustics & Reverberation",
        description:
          "Hard surfaces reflect sound and call for directional speakers with DSP tuning.",
      },
      {
        number: "03",
        title: "Sightlines & Viewing Distance",
        description:
          "Farthest seating depth dictates the screen scale and presentation legibility.",
      },
      {
        number: "04",
        title: "Air Walls & Divisible Zones",
        description:
          "Divider sensors trigger DSP matrix changes as room boundaries split or join.",
      },
      {
        number: "05",
        title: "Power & Network Readiness",
        description:
          "Dedicated circuits and network ports supply the rack rooms and FOH stations.",
      },
      {
        number: "06",
        title: "Decor & Ambient Light",
        description:
          "Chandeliers and daylight influence projector lumens and speaker placement.",
      },
    ],
  },
};

export default data;
