// Generated word for word from the design handoff (gsit-retractable-monitor-pages-handoff/pages/retractable-monitor.html).
// Visible page content only: meta, OG/Twitter and schema are in ./seo.ts.
import type { CyberSolutionContent } from "../types";
import type { PlanningFactorsData } from "./PlanningFactors";
import type { RelatedServicesData } from "@/app/components/common/AvSections/RelatedServicesSection";
import { portfolioData } from "@/app/components/common/data";
import { CONTACTS } from "../shared/network-security-shared";

const IMG = "/assets/images/retractable-monitor";
const QUOTE = "#rm-quote";

// Icons from the design's sprite (24×24 outline)
const I = {
  gov: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 13.6c2.8.2 5 2.2 5 5.4"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 00-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  apps: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  sliders: '<path d="M5 4v6M5 14v6M12 4v3M12 11v9M19 4v9M19 17v3"/><path d="M3 10h4M10 7h4M17 13h4"/>',
  table: '<path d="M2 12h20M5 12v7M19 12v7"/><rect x="8" y="4" width="8" height="6" rx="1"/>',
  route: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 6c5 0 5 6 10 6M7 18c5 0 5-6 10-6"/>',
  refresh: '<path d="M20 11a8 8 0 00-14.6-4.5M4 13a8 8 0 0014.6 4.5"/><path d="M4 4v4h4M20 20v-4h-4"/>',
  tilt: '<path d="M3 20h18"/><path d="M8 20l3-14 6 1.2-3 12.8"/>',
  touch: '<path d="M9 11V5.5a1.5 1.5 0 013 0V11"/><path d="M12 10.5a1.5 1.5 0 013 0V12M15 11.5a1.5 1.5 0 013 0V15a6 6 0 01-6 6h-.5a6 6 0 01-4.8-2.4L4.5 15.6a1.5 1.5 0 012.3-1.9L9 16"/>',
  layers: '<path d="M12 4l9 5-9 5-9-5z"/><path d="M3 14l9 5 9-5"/>',
  power: '<path d="M12 3v8"/><path d="M6.4 6.6a8 8 0 1011.2 0"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
};

const MOST = { tone: "blue" as const };
const DEPENDS = { tone: "neutral" as const };

export const retractableMonitor: CyberSolutionContent = {
  slug: "retractable-monitor",
  pageName: "Retractable Monitor Systems", // the enquiry form's product_page (was read from the breadcrumb schema)
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "Audio Visual Solutions", href: "/audio-video-solutions" }, { label: "Retractable Monitor Systems" }],
    tag: "Retractable Monitor Installation · Dubai & UAE",
    heading: "Retractable Monitor\nSystems in Dubai",
    highlightLast: 3,
    description:
      "A retractable monitor rises from the table when the meeting starts and sinks back flush when it ends. GS IT designs and installs them for boardrooms and council chambers in Dubai and across the UAE.",
    buttons: [
      { text: "Explore Monitor Types", href: "#monitor-types", outline: false, hideUrl: true },
      { text: "Talk to experts", href: QUOTE, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "Delivering IT and AV in the UAE" },
      { value: "500+", desc: "AV projects delivered" },
      { value: "Motorized", desc: "Quiet lift & tilt" },
      { value: "One-touch", desc: "Control from seat, remote or panel" },
    ],
    image: {
      src: `${IMG}/retractable-monitor-hero.jpg`,
      alt: "Boardroom table with retractable monitors at each seat",
      width: 1774,
      height: 887,
    },
  },
  sections: [
    // 0
    {
      id: "monitor-types",
      type: "choices",
      head: {
        tag: "Monitor Options",
        heading: "Retractable Monitor Types\nfor Every Table",
        highlightLast: 3,
        subhead: "GS IT supplies retractable computer monitors that leave the table clear between meetings, which is useful where space is limited. The right type depends on your table and how people will use the screen.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              image: { src: `${IMG}/retractable-monitor.jpg`, alt: "Motorized pop-up monitor rising vertically out of a slot in a conference table", width: 649, height: 403 },
              title: "Vertical Pop-Up Monitor",
              text: { text: "The screen rises through a narrow slot and tilts to a comfortable viewing angle." },
              rows: [{ label: "Suits", checks: ["Narrow boardroom tables", "Long rows of seats", "Tables with room underneath"] }],
            },
            {
              image: { src: `${IMG}/foldable.jpg`, alt: "Flip-up retractable monitor hinging up from a flush lid in a desk", width: 695, height: 384 },
              title: "Flip-Up (Foldable) Monitor",
              text: { text: "Lies flat under the tabletop and hinges up to the angle you choose." },
              rows: [{ label: "Suits", checks: ["Thick tabletops, or tables with frames and drawers below", "Reception and executive desks"] }],
            },
            {
              image: { src: `${IMG}/retractable-monitor-rotatable.jpg`, alt: "Rotatable retractable monitor turning on its lift to face the other side of a conference table", width: 1152, height: 648 },
              title: "Rotatable Monitor",
              text: { text: "Once raised, the screen turns on its lift to change the viewing direction." },
              rows: [{ label: "Suits", checks: ["Tables with seats on both sides", "Training rooms that change layout", "Seats that face a presenter"] }],
            },
            {
              image: { src: `${IMG}/retractable-monitor-all-in-one.jpg`, alt: "All-in-one retractable monitor with a conference microphone and connectivity at a delegate seat", width: 630, height: 354 },
              title: "All-in-One Monitor",
              text: { text: "View, speak and connect from a single retractable unit at each seat." },
              rows: [{ label: "Suits", checks: ["Council chambers, parliaments and assembly halls", "Boardrooms with conference microphones"] }],
            },
          ],
        },
      ],
    },
    // 1
    {
      id: "applications",
      type: "grid",
      head: {
        tag: "Use Cases",
        heading: "Built for Rooms Where\nEvery Seat Needs a Screen",
        highlightLast: 5,
        subhead: "A wall display works for presenting. Retractable monitor systems for boardrooms and chambers work when people read, review and decide together.",
      },
      columns: 3,
      items: [
        { icon: I.gov, title: "Boardrooms", description: "Directors read board packs on screen and keep eye contact across the table." },
        { icon: I.users, title: "Council & Committee Chambers", description: "Delegates follow the agenda and shared content at their seats during sessions." },
        { icon: I.target, title: "Training & Operations Rooms", description: "Screens rise for hands-on sessions and lower when briefings begin." },
        { icon: I.monitor, title: "Executive Offices", description: "A working screen when you need it and a clear desk when guests arrive." },
        { icon: I.pin, title: "Reception & Service Desks", description: "Staff see their system while the counter stays clear for visitors." },
        { icon: I.apps, title: "Multi-Purpose Meeting Rooms", description: "One table suits meetings, dining and events, with the technology out of sight." },
      ],
    },
    // 2
    {
      id: "services",
      type: "overview",
      head: {
        tag: "Retractable monitor installation",
        heading: "From Table Cut-Out\nto Final Handover",
        highlightLast: 3,
        subhead: "A retractable monitor is part furniture, part AV system. We manage both sides, from the table cut-out to the maintenance visits.",
      },
      layout: "five",
      tiles: [
        { variant: "photo", image: `${IMG}/retractable-monitor-lowered-tall.jpg`, alt: "Retractable monitor lowered into a conference table, with only a slim strip showing", title: "", dim: "", text: [], noHeading: true }, // photo only: no empty <h3>
        {
          variant: "light",
          icon: I.sliders,
          title: "Monitor Selection & Layout",
          dim: "",
          text: ["We choose the movement, screen size and position for each seat around your table and sightlines."],
          list: ["Monitor type matched to each seat", "Lift depth and clearance checked", "Screen height checked against sightlines"],
        },
        {
          variant: "light",
          icon: I.table,
          title: "Furniture Coordination",
          dim: "",
          text: ["We give your carpenter or furniture supplier the cut-out sizes, clearances and cable paths before the table is built or modified."],
          list: ["Cut-out and depth details", "Power and data routes", "Finish matched to the tabletop"],
        },
        {
          variant: "light",
          icon: I.route,
          title: "Installation & Integration",
          dim: "",
          text: ["We mount the lifts, run the cabling and connect each screen to your sources, switching and room control."],
          list: ["Mounting and cable management", "Video distribution to each seat", "Control system programming", "Testing of each lift and source"],
        },
        {
          variant: "light",
          icon: I.refresh,
          title: "Support & AV AMC",
          dim: "",
          text: ["Moving parts need care. Our AV maintenance contract keeps lifts, screens and controls checked and working."],
          links: [{ text: "AV maintenance contract", href: "/av-annual-maintenance-contract" }],
          list: ["Preventive visits with mechanism and control checks", "Inspection for wear on moving parts", "Fault response for AMC clients"],
        },
      ],
    },
    // 3
    {
      id: "process",
      type: "stepTabs",
      head: {
        tag: "How it works",
        heading: "How We Deliver\nYour Retractable Monitors",
        highlightLast: 3,
        subhead: "You approve the layout and the table details before anything is ordered or cut.",
      },
      items: [
        { title: "Site Visit & Brief", text: "We check the table or its design, the seating plan and the AV you already have, and agree on how the screens will be used.", receive: { label: "You receive", text: "A short brief covering seats, sources, control and finish" } },
        { title: "Layout & Quotation", text: "We select the monitor type and size for each position and check sightlines between seats and to the wall display and camera.", receive: { label: "You receive", text: "Monitor layout, product list and quotation" } },
        { title: "Furniture Coordination & Supply", text: "We share cut-out, clearance and cable details with your furniture maker, then supply the monitors and lifts.", receive: { label: "You receive", text: "Table details your furniture maker can build to, and the equipment on site" } },
        { title: "Installation & Programming", text: "Our installation team mounts and cables the lifts. Our programming team then links them to switching, video conferencing and room control.", receive: { label: "You receive", text: "Screens that rise, show the right source and respond to the room controls" } },
        { title: "Testing & Handover", text: "We test every lift, screen and control path, show your team how to operate the monitors, and hand over the documentation.", receive: { label: "You receive", text: "Tested monitors, a user walkthrough and as-built documents" } },
      ],
    },
    // 4
    {
      id: "features",
      type: "grid",
      head: {
        tag: "Features",
        heading: "What a Motorized\nPop-Up Monitor Can Do",
        highlightLast: 4,
        subhead: "Motorized pop-up monitors share a few basics. Other features depend on the product and on how the room is designed.",
      },
      columns: 3,
      items: [
        { icon: I.tilt, title: "Quiet Motorized Lift & Tilt", description: "The screen rises and angles itself toward the user as one quiet movement.", badge: { text: "Most motorized models", ...MOST } },
        { icon: I.table, title: "Level with the Table When Closed", description: "The screen closes level with the table, leaving a slim strip on vertical models.", badge: { text: "Most motorized models", ...MOST } },
        { icon: I.touch, title: "One-Touch, Remote or Room Control", description: "Raise one screen from its sensor, or all screens from a remote or control panel.", badge: { text: "Depends on model", ...DEPENDS } },
        { icon: I.layers, title: "Shared or Individual Content", description: "Show the same presentation at every seat, or let each seat view its own source.", badge: { text: "Depends on room design", ...DEPENDS } },
        { icon: I.power, title: "Power Saving When Lowered", description: "Many models switch the screen off or to standby when it retracts.", badge: { text: "Depends on model", ...DEPENDS } },
        { icon: I.shield, title: "Touch Screens & Safety Stops", description: "Selected ranges offer touch displays, built-in speakers and obstacle detection.", badge: { text: "Depends on model", ...DEPENDS } },
      ],
    },
    // 5
    {
      id: "why-gs-it",
      type: "overview",
      head: {
        tag: "Why GS IT",
        heading: "Screens, Lifts & Controls\nPlanned as One System",
        highlightLast: 4,
        subhead: "Retractable monitors share the table with microphones, cabling and controls, and often connect to cameras and wall displays. GS IT plans these connections before the table is cut.",
      },
      layout: "row",
      tiles: [
        { variant: "dark", icon: I.shield, title: `${portfolioData.av_engineers}+ Certified Engineers`, dim: "AVIXA, Crestron & AMX", dimAsText: true, text: ["Engineers plan the lifts and screens, and programmers connect the controls."] },
        {
          variant: "light",
          icon: I.route,
          title: "Connected Room Systems",
          dim: "",
          text: ["We also deliver video conferencing, audio solutions and boardroom AV that run from the same control panel."],
          links: [
            { text: "video conferencing", href: "/video-conferencing-solutions" },
            { text: "audio solutions", href: "/audio-video-solutions" },
            { text: "boardroom AV", href: "/boardroom-av-solutions" },
          ],
        },
        { variant: "light", icon: I.users, title: "Tested Seat by Seat", dim: "", text: ["Before handover, we test the lift movement, picture and controls at each seat and correct any faults we find."] },
        { variant: "light", icon: I.pin, title: "Easier On-Site Support", dim: "", text: ["Our Dubai-based engineers handle site visits, installation and later maintenance visits for clients across the UAE."] },
      ],
    },
    // 6
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Frequently Asked Questions\non Retractable Monitors",
        highlightLast: 3,
        subhead: "",
      },
      left: 4,
      items: [
        { question: "What is a retractable monitor?", answer: "A retractable monitor is a screen built into a table or desk that rises for use and lowers out of sight when it is not needed. Most are motorized and controlled by a button, a remote or the room control system. GS IT supplies and installs retractable monitor systems for boardrooms and meeting rooms in Dubai.", links: [{ text: "meeting rooms", href: "/meeting-room-solutions" }] },
        { question: "How does a motorized pop-up monitor work?", answer: "An electric lift under the table raises the screen through a slot, then tilts it to a viewing angle. A second press lowers it until it sits flush with the tabletop. Control can come from a sensor on the unit, a remote or the room control system, and many models switch the screen off when lowered." },
        { question: "Should I choose a pop-up or a flip-up retractable monitor?", answer: "Choose a vertical pop-up when the table has enough depth underneath and you want the slimmest visible strip. Choose a flip-up when the tabletop is thick, or when frames and drawers limit the space below. We confirm which type fits after checking your table on site." },
        { question: "Can retractable monitors be fitted into an existing conference table?", answer: "Often, yes. It depends on the tabletop thickness, the space and frame underneath, and whether power and cables can reach each seat. We check the table first. If it cannot take a lift safely, we recommend a different model or work with your furniture maker on a modified top." },
        { question: "What does a retractable monitor need under the table?", answer: "Each lift needs clear depth for its mechanism, a power supply and a cable path for video and control. Vertical models need the most depth because the whole screen and its lift are stored below the tabletop. We plan these routes with your furniture maker before the table is built or cut." },
        { question: "Can retractable monitors work with video conferencing and room control?", answer: "Yes. Each screen can show a laptop, the meeting room PC or the video call, and the lifts can be raised and lowered from a control panel together with lighting and the camera. How far this goes depends on the monitor models and the control system in the room.", links: [{ text: "control system", href: "/av-programming" }] },
        { question: "How long does a retractable monitor installation take?", answer: "It depends on the number of seats, whether the table is new or existing, and how much integration the room needs. Table work usually sets the pace. We agree on the schedule in the quotation and plan on-site work around your office hours where needed." },
        { question: "Does GS IT maintain retractable monitors after installation?", answer: "Yes. Our AV annual maintenance contract covers preventive visits, checks on lifts, screens and controls, and fault response. Regular inspection catches wear on lifts and hinges early, so we recommend starting the contract at handover, on the day the room goes live." },
      ],
    },
  ],
  contact: {
    tag: "Get in Touch",
    heading: "Planning to Install\nRetractable Monitors?",
    highlightLast: 2,
    text: "Send us the table size, the number of seats and a photo or drawing of the room. An AV engineer will review the details and arrange a site visit before preparing your quotation. The price depends on the number of seats, the monitor type, the table work and the level of room control.",
    steps: [
      { title: "Share your table details", text: "Use the form, or send a drawing of the table." },
      { title: "We visit and advise", text: "We check the table, seats and existing AV." },
      { title: "You receive options", text: "Monitor types, layout and an itemized quote." },
    ],
    image: `${IMG}/retractable-monitor.jpg`,
    contacts: CONTACTS,
    formId: QUOTE.slice(1),
    formTitle: "Book a Consultation",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: [
        { label: "Monitors for a new table", value: "Retractable monitors for a new table" },
        { label: "Monitors for an existing table", value: "Retractable monitors for an existing table" },
        { label: "Council or committee chamber", value: "Retractable monitors for a council or committee chamber" },
        { label: "Replace or upgrade existing monitors", value: "Replace or upgrade retractable monitors" },
        { label: "Maintenance or repair", value: "Retractable monitor maintenance or repair" },
        "Other",
      ],
    },
    engineer: "AV engineer",
    messageLabel: "Tell us about your table and seats",
    submit: "Submit request",
  },
};

// "What decides the right model" (planning factors): a section of its own, rendered by PlanningFactors
export const planningFactors: PlanningFactorsData = {
  id: "planning",
  head: {
    tag: "Planning your retractable monitors",
    heading: "What Decides\nthe Right Model",
    highlightLast: 3,
    subhead: "We check each of these points on the site visit, so the table and the screens fit the first time.",
  },
  items: [
    { title: "Table Thickness & Depth Below", text: "Vertical models store the full screen and lift under the table, while flip-up models suit tables with less space below." },
    { title: "Screen Size & Viewing Distance", text: "Seat depth and reading distance set the screen size, from compact delegate screens to larger desk displays." },
    { title: "Seats per Screen", text: "One screen per person, one shared between two, or a rotatable screen that turns toward facing seats." },
    { title: "Power & Cable Routes", text: "Each lift needs power and video. Paths through table legs, floor boxes or raised floors are planned early." },
    { title: "Control & Integration", text: "Stand-alone buttons, a remote, or full control from the room system alongside lighting and video conferencing." },
    { title: "Finish & New or Existing Table", text: "New tables can be designed around the lifts. Existing tables can often be adapted once we have checked their structure." },
  ],
};

// Related Services: link cards above the FAQ, rendered by the common RelatedServicesSection
export const relatedServicesData: RelatedServicesData = {
  tag: "Related Services",
  heading: "AV Systems That Work\nwith Your Monitors",
  highlightLast: 3,
  subhead: "GS IT's specialists can also supply the AV systems that your retractable monitors connect to.",
  data: [
    { title: "Boardroom AV", description: "Displays, audio and control for executive rooms.", href: "/boardroom-av-solutions" },
    { title: "Meeting Room Solutions", description: "Equipment for everyday team meetings.", href: "/meeting-room-solutions" },
    { title: "Video Conferencing", description: "Cameras and audio for remote participants.", href: "/video-conferencing-solutions" },
    { title: "AV Control & Room Automation", description: "One panel for screens, lights and sound.", href: "/av-control-room-automation" },
  ],
};
