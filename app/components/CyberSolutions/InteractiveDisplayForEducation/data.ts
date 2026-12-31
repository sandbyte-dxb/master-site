// Generated word for word from the design handoff (interactive-display-for-education.html, 22 Dec 2026), on the shared solution-page sections.
// Text updated from interactive-display-for-education-edited.html (29 Dec 2026).
// Visible content only: the head tags and JSON-LD are in ./seo.ts (AGENTS.md "SEO files: one per page").
import type { CyberSolutionContent } from "../types";
import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { CONTACTS } from "../shared/it-infrastructure-shared";

const SLUG = "interactive-display-for-education";
const FORM = "#display-enquiry";
const IMG = "/assets/images/interactive-display-for-education";
const LOGOS = "/assets/images/intractivedisplay"; // display brand logos, shared with /interactive-display-solutions
const HERO = `${IMG}/interactive-display-education-hero.webp`;
const MOB_HERO = `${IMG}/interactive-display-education-mob-banner.jpg`; // crop of HERO for phones, 900×703

// Handoff links → routes on this site
export const ROUTES = {
  displays: "/interactive-display-solutions",
  smartClassroom: "/smart-classroom-av-solutions", // handoff /smart-classroom-solutions (redirects here)
  avAmc: "/av-annual-maintenance-contract",
  enterpriseWifi: "/enterprise-wifi-solutions",
} as const;

// Icons from the design (inner markup of 24×24 outline SVGs)
const I = {
  classroom: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/><path d="m7 12 3-3 2 2 4-4"/>',
  child: '<circle cx="12" cy="6" r="2.5"/><path d="M8 21v-6l-2-3 3-2h6l3 2-2 3v6"/>',
  flask: '<path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3"/><path d="M7.5 14h9"/>',
  hall: '<path d="M3 20h18M5 20v-6l7-4 7 4v6"/><path d="M9 20v-3h6v3"/><rect x="8" y="3" width="8" height="5" rx="1"/>',
  staff: '<circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="8" r="2.5"/><path d="M3 19c0-3 2.2-5 5-5s5 2 5 5M11 19c0-3 2.2-5 5-5s5 2 5 5"/>',
  library: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
  screen4k: '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M7 9v4h3M9 9v6M13 9v6M13 12l3-3M14 12l2 3"/>',
  touch: '<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10M12 10V8.5a1.5 1.5 0 0 1 3 0V11M15 11v-1a1.5 1.5 0 0 1 3 0v4a7 7 0 0 1-7 7h-.5a6 6 0 0 1-5-2.7L4 15.5a1.5 1.5 0 0 1 2.5-1.7L9 16"/>',
  pen: '<path d="m15 4 5 5L9 20H4v-5z"/><path d="m13 6 5 5"/>',
  cast: '<path d="M3 8V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><path d="M3 12a8 8 0 0 1 8 8M3 16a4 4 0 0 1 4 4"/><circle cx="3.5" cy="19.5" r=".5"/>',
  apps: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  record: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
  manage: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4M8 10l2 2 4-4"/>',
  camera: '<rect x="3" y="7" width="13" height="10" rx="2"/><path d="m16 11 5-3v8l-5-3"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16h.01"/>',
};

// Screen size tabs: one photo per size (1200×719, lazy-loaded)
const size = (inch: number, hint: string, rooms: string, mounting: string, alt: string, resolution = "4K UHD") => ({
  name: `${inch}-inch`,
  hint,
  kicker: hint,
  title: `${inch}-Inch Interactive Display`,
  text: `Typical rooms: ${rooms}. ${resolution} resolution.`,
  rule: { label: "Mounting", text: mounting },
  image: { src: `${IMG}/interactive-display-education-${inch}-inch.webp`, alt, width: 1200, height: 719 },
});

export const interactiveDisplayForEducation: CyberSolutionContent = {
  slug: SLUG,
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "Interactive Displays", href: ROUTES.displays }, { label: "Education" }],
    tag: "Interactive Displays for Schools · Dubai & UAE",
    heading: "Interactive Display\nfor Education in Dubai",
    highlightLast: 4,
    description:
      "Make lessons more visual and engaging with interactive displays from GS IT, chosen for the subjects and age groups taught at schools, colleges and universities across the UAE.",
    buttons: [
      { text: "Screen sizes", href: "#sizes", outline: false, hideUrl: true },
      { text: "Book a classroom survey", href: FORM, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "Delivering IT and AV in the UAE" },
      { value: "500+", desc: "AV projects delivered" },
      { value: '55" to 105"', desc: "Interactive flat panels" },
      { value: "12-month", desc: "Optional AV AMC support" },
    ],
    image: {
      src: HERO,
      alt: "Student playing a learning game on a classroom interactive display while the teacher and classmates watch",
      width: 1926,
      height: 817,
    },
    mobileImage: MOB_HERO,
  },
  sections: [
    {
      type: "logos",
      label: "Trusted By",
      logoClass: "h-[34px] w-[110px] lg:h-[44px] lg:w-[140px] 3xl:h-[50px] 3xl:w-[160px] object-contain mx-auto",
      logos: [
        { src: "/assets/images/itamc/client2.svg", alt: "American School" },
        { src: `${IMG}/raha-international-school.svg`, alt: "Raha International Schools" },
        { src: `${IMG}/beam-education.svg`, alt: "BEAM, Bukhatir Education Advancement and Management International" },
        { src: `${IMG}/alef-education.svg`, alt: "Alef Education" },
        { src: `${IMG}/khalifa-bin-zayed-al-awal-school.png`, alt: "Khalifa Bin Zayed Al Awal School" },
        { src: `${IMG}/al-diyafah-high-school.svg`, alt: "Al Diyafah High School" },
        { src: `${IMG}/curtin-university-dubai.png`, alt: "Curtin University Dubai" },
        { src: `${IMG}/transnational-academic-group.png`, alt: "Transnational Academic Group" },
      ],
    },
    {
      id: "overview",
      type: "what",
      head: {
        tag: "Overview",
        heading: "One Screen for Teaching,\nSharing & Saving",
        highlightLast: 3,
        subhead: "Interactive displays give schools a practical alternative to separate projectors and whiteboards.",
      },
      paragraphs: [
        "In many classrooms, teachers move between a projector, a laptop and a whiteboard throughout the lesson. Projected content can be hard to read unless the lights are dimmed, and notes on the whiteboard are lost once it is cleaned. An interactive display brings these tools together on one touch screen, where teachers can open lesson material, write over it and show work from students' devices. The finished board can also be saved for the class to review later.",
        "GS AV specialists survey each room, install the displays and connect them to your school's network, Wi-Fi and learning platforms. GS IT remains your single point of contact throughout the project.",
      ],
    },
    {
      id: "use-cases",
      type: "sideCards",
      compact: true,
      head: {
        tag: "Use Cases",
        heading: "Suited to Classrooms\n& Shared Campus Spaces",
        highlightLast: 4,
        subhead: "Schools and universities use interactive displays for lessons, group projects, staff training and lectures.",
      },
      items: [
        { icon: I.classroom, title: "Classrooms", text: "Lessons, annotation and student work on one screen." },
        { icon: I.child, title: "KG & Early-Years Rooms", text: "Height-adjustable stands bring the screen down to child height." },
        { icon: I.flask, title: "Science & STEM Labs", text: "Show simulations, then annotate results with the class." },
        { icon: I.hall, title: "Lecture Halls", text: "Large panels keep slides and notes readable in small and mid-size halls." },
        { icon: I.staff, title: "Staff Rooms & Training", text: "Brief and train staff on the tools used in class." },
        { icon: I.library, title: "Libraries & Group Spaces", text: "Small groups research, present and save work together." },
      ],
    },
    {
      id: "how-it-works",
      type: "steps",
      plain: true,
      columns: 4,
      head: {
        tag: "How It Works",
        heading: "From Survey\nto First Lesson",
        highlightLast: 3,
        subhead: "Survey findings guide the design, and teachers receive training once their displays are installed.",
      },
      items: [
        { number: "01", title: "Classroom Survey", description: "We check room size, viewing distance, walls, power and network points in each room." },
        { number: "02", title: "Design & Sizing", description: "You receive a clear plan for each room, covering the screen size, mounting method and connectivity." },
        { number: "03", title: "Installation", description: "Panels are mounted, cabled and connected to your network, on a schedule agreed with your facilities team." },
        { number: "04", title: "Training & Support", description: "Teachers receive hands-on training, and optional AV AMC plans are available after handover." },
      ],
    },
    {
      id: "capabilities",
      type: "outcomes",
      head: {
        tag: "Classroom Capabilities",
        heading: "What Teachers Get\nat the Front of the Room",
        highlightLast: 5,
        subhead: "Features vary by model. We match them to how your teachers already work.",
      },
      items: [
        { icon: I.screen4k, title: "4K Touch Screen", text: "Text and diagrams stay sharp when the screen is sized for the room.", outcome: "Students at the back can follow the lesson." },
        { icon: I.touch, title: "Multi-Touch Writing", text: "Several students can write or draw on the same screen during group activities.", outcome: "Groups can solve problems at the board." },
        { icon: I.pen, title: "Digital Whiteboard", text: "Write over slides, images or web pages, then save or share the board.", outcome: "Lesson notes remain available after class." },
        { icon: I.cast, title: "Wireless Screen Sharing", text: "Show laptop, Chromebook, iPad and phone content on the classroom screen.", outcome: "Lessons can begin without connecting cables." },
        { icon: I.apps, title: "Learning Platforms", text: "Access Google Classroom, Microsoft 365 or your LMS on supported models.", outcome: "Lessons start from tools teachers already use." },
        { icon: I.record, title: "Lesson Recording", text: "Record the screen and your voice to create lessons for absent students.", outcome: "Recordings support revision and catch-up." },
        { icon: I.manage, title: "Central Management", text: "Your IT team can update and manage supported panels from one dashboard.", outcome: "Routine updates need fewer classroom visits." },
        { icon: I.camera, title: "Hybrid Lessons", text: "Add a camera and microphone to include remote students in live lessons.", outcome: "Students at home join the same lesson." },
        { icon: I.timer, title: "Built-In Teaching Tools", text: "Use timers, spotlights and rulers from the display's own teaching software.", outcome: "Teachers can guide activities from the screen." },
      ],
    },
    {
      id: "sizes",
      type: "typeTabs",
      plain: true,
      initial: 2, // 75-inch open on load, as in the handoff
      head: {
        tag: "Screen Sizes",
        heading: "Matched to Your Room\n& Viewing Distance",
        highlightLast: 3,
        subhead: "Room size and seating layout guide the choice of display for each teaching space.",
      },
      label: "Screen sizes",
      items: [
        size(
          55,
          "Small groups and early-years corners",
          "KG rooms, learning support, breakout spaces",
          "Height-adjustable mobile stand",
          "Young students on a reading rug watching a classmate match butterflies on a 55-inch interactive display",
        ),
        size(65, "Small classrooms", "Tutorial rooms, language labs", "Wall mount or mobile stand", "Students around a table while a pupil labels plant growth on a 65-inch interactive display"),
        size(
          75,
          "Standard classrooms",
          "Primary and secondary classrooms",
          "Wall mount or height-adjustable wall lift",
          "Teacher annotating a globe on a 75-inch interactive display in a standard classroom",
        ),
        size(
          86,
          "Large classrooms and labs",
          "Secondary classrooms, science labs, art rooms",
          "Wall mount or height-adjustable wall lift",
          "Science teacher pointing to a cell diagram on an 86-inch interactive display in a lab",
        ),
        size(98, "Lecture rooms", "Lecture rooms, seminar rooms, multipurpose halls", "Wall mount", "Lecturer presenting charts on a 98-inch interactive display in a seminar room"),
        size(
          105,
          "Lecture halls",
          "University lecture halls, auditoriums",
          "Wall mount",
          "Lecturer marking the solar system on a 105-inch interactive display in a tiered lecture hall",
          "5K",
        ),
      ],
      after: [{ kind: "note", icon: I.info, text: { text: "We confirm each size after measuring the distance from the screen to the back row of seats." } }],
    },
    {
      id: "partners",
      type: "partners",
      boxedLogos: true,
      head: {
        tag: "Technology Partners",
        heading: "Interactive Display Brands\nfor Schools & Universities",
        highlightLast: 4,
        subhead: "GS IT recommends displays from established manufacturers, based on the teaching tools, room sizes and budget of each school.",
      },
      logos: [
        { src: `${LOGOS}/partner1.svg`, alt: "Clevertouch", width: 302, height: 73 },
        { src: `${LOGOS}/partner2.svg`, alt: "Huawei", width: 190, height: 73 },
        { src: `${LOGOS}/partner3.svg`, alt: "SMART Technologies", width: 190, height: 73 },
        { src: `${LOGOS}/partner4.svg`, alt: "Samsung", width: 254, height: 57 },
        { src: `${LOGOS}/partner5.svg`, alt: "MAXHUB", width: 190, height: 73 },
        { src: `${LOGOS}/partner6.svg`, alt: "ViewSonic", width: 232, height: 73 },
        { src: `${LOGOS}/partner7.svg`, alt: "OneScreen", width: 190, height: 73 },
      ],
    },
    {
      id: "why-gs-it",
      type: "overview",
      layout: "side", // two columns of cards, the navy card down the third column
      head: {
        tag: "Why GS IT",
        heading: "One Company Accountable\nfor Every Classroom",
        highlightLast: 3,
        subhead: "GS IT brings AV and network specialists together, giving your school one point of contact for classroom displays and the connections behind them.",
      },
      tiles: [
        { variant: "light", title: `${portfolioData.years}+ Years`, dim: "in the UAE", text: ["Delivering IT and AV projects in the UAE since 2013."] },
        { variant: "light", title: "AVIXA-Certified", dim: "AV Engineers", text: ["AV designs led by engineers holding AVIXA CTS and ANP."] },
        {
          variant: "dark",
          tall: true,
          title: "Upgrading more rooms",
          dim: "or planning an AV AMC?",
          text: ["Our smart classroom solutions add audio, cameras and room control to your displays. An AV AMC keeps the installed equipment maintained after handover."],
          links: [{ text: "smart classroom solutions", href: ROUTES.smartClassroom }],
          list: ["Phased upgrades across classrooms", "Scheduled AV maintenance visits"],
          button: { text: "See AV AMC plans", href: ROUTES.avAmc },
        },
        { variant: "light", title: "Network", dim: "In-House", text: ["The same company plans the Wi-Fi and switching your displays rely on."] },
        { variant: "light", title: "0–10 Min", dim: "Remote Response", text: ["For AV AMC clients in agreed support hours, with on-site visits when needed."] },
      ],
    },
    {
      id: "client-reviews",
      type: "reviews",
      head: {
        tag: "Client Reviews",
        heading: `Trusted by\n${portfolioFormatted.clients}+ UAE Businesses`,
        highlightLast: 3,
        subhead: "",
      },
    },
    {
      id: "faqs",
      type: "faq",
      head: { tag: "FAQs", heading: "Frequently Asked Questions", highlightLast: 3, subhead: "" },
      left: 5,
      items: [
        {
          question: "What is an interactive display for education?",
          answer: "An interactive display for education is a large touch screen that replaces the whiteboard and projector in a classroom. Teachers and students write, draw and annotate on lesson content, share screens from their own devices and save the board as a file. Many models have a built-in computer and can run lessons without a laptop.",
        },
        {
          question: "Interactive display or projector: which is better for a classroom?",
          answer: "An interactive display is the better choice for most classrooms. It stays bright with the lights on, has no lamps or filters to replace and rarely needs recalibrating. Projectors still suit very large halls that need an image bigger than 105 inches. We can compare both options for your rooms.",
        },
        {
          question: "What size interactive display does a classroom need?",
          answer: "A 75- or 86-inch display suits many standard classrooms. Smaller rooms and early-years spaces often need 55 or 65 inches, while lecture rooms may need 98 or 105 inches.",
        },
        {
          question: "Do interactive displays work with Google Classroom and Microsoft 365?",
          answer: "Yes. Teachers can use Google Classroom, Microsoft 365, Teams and most web-based learning platforms on supported displays, or share them from a laptop. We confirm which platforms your school uses before recommending a model, and help set up access before handover.",
        },
        {
          question: "Can students share their screens from Chromebooks or iPads?",
          answer: "Yes. Most education displays support wireless sharing from Windows, Mac, Chromebook, iPad and Android devices over the school network. We configure the network to keep screen sharing within your school Wi-Fi and separate from guest access.",
          links: [{ text: "school Wi-Fi", href: ROUTES.enterpriseWifi }],
        },
        {
          question: "Can you install displays without disrupting lessons?",
          answer: "Yes. Installation dates are agreed with your school before work starts, and rooms are completed in stages. Each one is tested before it returns to use, which allows lessons to continue in other classrooms.",
        },
        {
          question: "Do you train teachers to use the displays?",
          answer: "Yes. After installation, we run hands-on sessions for teachers covering the whiteboard, screen sharing, recording and saving lessons. Teachers finish the session ready to run a lesson on the display, and training for new staff can be arranged later.",
        },
        {
          question: "How long do classroom displays last, and what support do you offer?",
          answer: "With regular care, an interactive display typically lasts 7 to 10 years, depending on daily use. Support is available through an optional AV maintenance contract (AMC), which covers preventive maintenance, helpdesk support and on-site fixes. AMC clients receive a remote response within 0–10 minutes during agreed support hours.",
          links: [{ text: "AV maintenance contract", href: ROUTES.avAmc }],
        },
        {
          question: "Can interactive displays work with the equipment our school already has?",
          answer: "Yes. Interactive displays connect to most existing teacher laptops, classroom PCs and speakers. We check your equipment, cabling and network points, and advise which items can be reused and which need replacing.",
        },
      ],
    },
  ],
  contact: {
    tag: "Next Step",
    heading: "Plan Your\nClassroom Displays",
    highlightLast: 2,
    noImage: true, // plain white section, no background photo
    narrowForm: true, // form card at most 542px wide
    text: "Tell us how many rooms you are equipping, and we will arrange a site survey and a room-by-room recommendation.",
    stepsTitle: "Helpful Details to Include:",
    // Shown as numbered lines under the text: what to have ready
    steps: [
      { title: "Number of classrooms and room sizes", text: "" },
      { title: "Grades or age groups you teach", text: "" },
      { title: "Learning platforms in use", text: "" },
      { title: "Preferred installation window", text: "" },
    ],
    contacts: CONTACTS,
    formId: "display-enquiry",
    formTitle: "Request a classroom survey",
    formSub: "Share your details to schedule a visit.",
    select: { name: "rooms", label: "Number of rooms", empty: "Select", options: ["1 to 10", "11 to 30", "31 to 60", "More than 60"] },
    fields: [
      { name: "stage", label: "Project stage", type: "select", show: ["consultation"], empty: "Select", options: ["New campus or building", "Upgrading existing rooms", "Not sure yet"] },
    ],
    engineer: "AV engineer",
    companyLabel: "School or organization",
    submit: "Submit request",
    smallText: "A GS AV engineer will review your request and reply with next steps.",
  },
};
